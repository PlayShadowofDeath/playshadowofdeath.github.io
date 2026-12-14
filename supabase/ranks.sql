-- =====================================================================
--  CUSTOM RANKS, BOARD PERMISSIONS AND THE BOARD MANAGER
--  Run ONCE in Supabase:  SQL Editor > New query > paste ALL > Run.
--  Safe to run again. Run it again if schema.sql or game-link.sql is
--  ever re-run (they put the old rules back).
--
--  Owner: always everything. Every other rank only gets what is ticked
--  for it on a board; ticks from several ranks add up.
-- =====================================================================

create table if not exists public.forum_ranks (
  id       serial primary key,
  name     text not null unique check (char_length(trim(name)) between 1 and 24),
  color    text not null default '#b3131b' check (color ~ '^#[0-9a-fA-F]{6}$'),
  badge    text not null default '' check (char_length(badge) <= 4),
  sort     int  not null default 100,
  builtin  text unique check (builtin in ('guest','member','moderator','admin')),
  can_ban  boolean not null default false
);
insert into public.forum_ranks (name, color, sort, builtin, can_ban) values
  ('Visitors',       '#8a8a8a', 1, 'guest',     false),
  ('Members',        '#b9aeb2', 2, 'member',    false),
  ('Moderators',     '#2fb37a', 3, 'moderator', true),
  ('Administrators', '#e0602a', 4, 'admin',     true)
on conflict (builtin) do nothing;

create table if not exists public.profile_ranks (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  rank_id    int  not null references public.forum_ranks(id) on delete cascade,
  primary key (profile_id, rank_id)
);

create table if not exists public.forum_board_perms (
  category_id int not null references public.forum_categories(id) on delete cascade,
  rank_id     int not null references public.forum_ranks(id) on delete cascade,
  can_see     boolean not null default false,
  can_post    boolean not null default false,
  can_reply   boolean not null default false,
  can_mod     boolean not null default false,
  primary key (category_id, rank_id)
);

-- What the built-in ranks get on a board nobody has set up yet: the same as before this script.
create or replace function public.forum_default_perms(p_cat int) returns void
language sql security definer set search_path = public as $$
  insert into forum_board_perms (category_id, rank_id, can_see, can_post, can_reply, can_mod)
  select c.id, r.id, true,
         case r.builtin when 'guest' then false when 'member' then not c.staff_only else true end,
         r.builtin <> 'guest',
         r.builtin in ('moderator','admin')
  from forum_categories c cross join forum_ranks r
  where c.id = p_cat and r.builtin is not null
  on conflict do nothing;
$$;
select public.forum_default_perms(id) from public.forum_categories;

create or replace function public.forum_category_added() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform forum_default_perms(new.id);
  return null;
end $$;
drop trigger if exists forum_category_added on public.forum_categories;
create trigger forum_category_added after insert on public.forum_categories
  for each row execute function public.forum_category_added();

-- ---------------------------------------------------------------------
--  WHO MAY DO WHAT
-- ---------------------------------------------------------------------
-- the same function beta-testers.sql makes (never add a second one without arguments: calls become ambiguous)
create or replace function public.is_owner(uid uuid default auth.uid()) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = uid and role = 'owner');
$$;

-- p_what: see, post, reply or mod. Banned and unfinished accounts can only ever "see".
create or replace function public.forum_can(p_cat int, p_what text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'owner')
  or exists (
    select 1 from forum_board_perms p join forum_ranks r on r.id = p.rank_id
    where p.category_id = p_cat
      and case p_what when 'see' then p.can_see when 'post' then p.can_post
                      when 'reply' then p.can_reply when 'mod' then p.can_mod else false end
      and (r.builtin = 'guest' or exists (
            select 1 from profiles me where me.id = auth.uid()
              and (p_what = 'see' or me.status = 'active')
              and (r.builtin = 'member' or r.builtin = me.role
                   or exists (select 1 from profile_ranks x where x.profile_id = me.id and x.rank_id = r.id)))));
$$;

create or replace function public.forum_can_thread(p_thread bigint, p_what text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select forum_can(t.category_id, p_what) from forum_threads t where t.id = p_thread), false);
$$;

create or replace function public.forum_can_ban() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles me where me.id = auth.uid() and me.status = 'active' and (
    me.role = 'owner' or exists (
      select 1 from forum_ranks r where r.can_ban and (r.builtin = me.role
        or exists (select 1 from profile_ranks x where x.profile_id = me.id and x.rank_id = r.id)))));
$$;

-- What the logged-in person can do on each board (the website uses it to show the right buttons).
create or replace function public.my_board_perms()
returns table (category_id int, can_see boolean, can_post boolean, can_reply boolean, can_mod boolean)
language sql stable security definer set search_path = public as $$
  select c.id, forum_can(c.id,'see'), forum_can(c.id,'post'), forum_can(c.id,'reply'), forum_can(c.id,'mod')
  from forum_categories c;
$$;

-- ---------------------------------------------------------------------
--  THE RULES
-- ---------------------------------------------------------------------
alter table public.forum_ranks       enable row level security;
alter table public.profile_ranks     enable row level security;
alter table public.forum_board_perms enable row level security;

drop policy if exists "read ranks" on public.forum_ranks;
create policy "read ranks" on public.forum_ranks for select using (true);
drop policy if exists "owner manages ranks" on public.forum_ranks;
create policy "owner manages ranks" on public.forum_ranks for all using (public.is_owner()) with check (public.is_owner());

drop policy if exists "read member ranks" on public.profile_ranks;
create policy "read member ranks" on public.profile_ranks for select using (true);
drop policy if exists "owner hands out ranks" on public.profile_ranks;
create policy "owner hands out ranks" on public.profile_ranks for all using (public.is_owner()) with check (public.is_owner());

drop policy if exists "read board perms" on public.forum_board_perms;
create policy "read board perms" on public.forum_board_perms for select using (true);
drop policy if exists "owner sets board perms" on public.forum_board_perms;
create policy "owner sets board perms" on public.forum_board_perms for all using (public.is_owner()) with check (public.is_owner());

-- boards
drop policy if exists "read categories" on public.forum_categories;
create policy "read categories" on public.forum_categories for select using (public.forum_can(id, 'see') or public.is_owner());
drop policy if exists "owner manages categories" on public.forum_categories;
create policy "owner manages categories" on public.forum_categories for all using (public.is_owner()) with check (public.is_owner());

-- threads
drop policy if exists "read threads" on public.forum_threads;
create policy "read threads" on public.forum_threads for select using (public.forum_can(category_id, 'see'));
drop policy if exists "staff manage threads" on public.forum_threads;
create policy "staff manage threads" on public.forum_threads for update
  using (public.forum_can(category_id, 'mod')) with check (public.forum_can(category_id, 'mod'));
drop policy if exists "delete threads" on public.forum_threads;
create policy "delete threads" on public.forum_threads for delete
  using (public.forum_can(category_id, 'mod') or (author_id = auth.uid() and reply_count = 0));

-- posts
drop policy if exists "read posts" on public.forum_posts;
create policy "read posts" on public.forum_posts for select using (public.forum_can_thread(thread_id, 'see'));
drop policy if exists "reply to threads" on public.forum_posts;
create policy "reply to threads" on public.forum_posts for insert with check (
  author_id = auth.uid() and public.is_active() and public.forum_can_thread(thread_id, 'reply')
  and (public.forum_can_thread(thread_id, 'mod')
       or not exists (select 1 from public.forum_threads t where t.id = thread_id and t.locked)));
drop policy if exists "edit own posts" on public.forum_posts;
create policy "edit own posts" on public.forum_posts for update
  using ((author_id = auth.uid() and public.forum_can_thread(thread_id, 'see')) or public.forum_can_thread(thread_id, 'mod'));
drop policy if exists "delete own posts" on public.forum_posts;
create policy "delete own posts" on public.forum_posts for delete
  using (author_id = auth.uid() or public.forum_can_thread(thread_id, 'mod'));

create or replace function public.create_thread(p_category int, p_title text, p_body text) returns bigint
language plpgsql security definer set search_path = public as $$
declare tid bigint;
begin
  if auth.uid() is null or not is_active() then
    raise exception 'Log in with a finished account to post.';
  end if;
  if not forum_can(p_category, 'post') then
    raise exception 'Your rank can''t start threads in this forum.';
  end if;
  if not is_staff() and (select count(*) from forum_threads where author_id = auth.uid()
                          and created_at > now() - interval '10 minutes') >= 3 then
    raise exception 'You have started a lot of threads. Wait a few minutes.';
  end if;
  insert into forum_threads (category_id, author_id, title, last_post_by)
    values (p_category, auth.uid(), trim(p_title), auth.uid()) returning id into tid;
  insert into forum_posts (thread_id, author_id, body) values (tid, auth.uid(), p_body);
  return tid;
end $$;

-- ---------------------------------------------------------------------
--  BANNING by rank (same rules as game-link.sql otherwise)
-- ---------------------------------------------------------------------
drop policy if exists "edit own profile" on public.profiles;
create policy "edit own profile" on public.profiles for update
  using (auth.uid() = id or public.is_staff() or public.forum_can_ban())
  with check (auth.uid() = id or public.is_staff() or public.forum_can_ban());

create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
declare actor_role text; wanted text;
begin
  if auth.uid() is null or current_setting('sod.trusted', true) = '1' then return new; end if;
  select role into actor_role from profiles where id = auth.uid();
  new.id := old.id;
  new.created_at := old.created_at;
  -- a held game name can only be taken by the account linked to it
  if new.username is distinct from old.username and exists (
       select 1 from game_accounts g where g.game_username = game_name_key(new.username)
       and g.linked_profile is distinct from old.id) then
    raise exception 'That name belongs to a Shadow of Death player. Link your game account to use your own game name.';
  end if;
  if actor_role = 'owner' then return new; end if;
  -- someone with a ban rank who is not staff may change nothing but the ban
  if auth.uid() <> old.id and actor_role not in ('moderator','admin') then
    wanted := new.status;
    new := old;
    if forum_can_ban() and old.role = 'member' and old.status in ('active','banned') and wanted in ('active','banned') then
      new.status := wanted;
    end if;
    return new;
  end if;
  new.role := old.role;
  new.role_from_game := old.role_from_game;
  new.game_username := old.game_username;
  if new.status is distinct from old.status then
    if auth.uid() = old.id and old.status = 'incomplete' and new.status = 'active'
       and (select email from auth.users where id = old.id) not like '%@' || game_email_domain() then
      null;
    elsif auth.uid() <> old.id and forum_can_ban() and old.role = 'member'
       and old.status in ('active','banned') and new.status in ('active','banned') then
      null;
    else
      new.status := old.status;
    end if;
  end if;
  return new;
end $$;

grant select on public.forum_ranks, public.profile_ranks, public.forum_board_perms to anon, authenticated;
grant insert, update, delete on public.forum_ranks, public.profile_ranks, public.forum_board_perms to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.is_owner(uuid), public.forum_can(int, text), public.forum_can_thread(bigint, text),
  public.forum_can_ban(), public.my_board_perms() to anon, authenticated;
notify pgrst, 'reload schema';
