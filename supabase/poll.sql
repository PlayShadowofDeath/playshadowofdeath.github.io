-- =====================================================================
--  Vote page (#/vote), the weekly vote in Discord, the Hall of Fame page (#/halloffame) and
--  Spotify music and backgrounds on profiles.
--  Run this ONCE in Supabase: SQL Editor > New query > paste > Run.
--
--  Everyone can see the ideas and the totals. Only the owner adds or closes
--  ideas. Each website account has one vote and can change it.
-- =====================================================================

create table if not exists public.poll_options (
  id            bigint generated always as identity primary key,
  title         text not null check (length(title) between 3 and 100),
  open          boolean not null default true,
  discord_votes int not null default 0,   -- filled by the game server from the Discord post
  created_at    timestamptz not null default now()
);

create table if not exists public.poll_votes (
  profile_id uuid primary key default auth.uid(),
  option_id  bigint not null references public.poll_options(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.poll_options enable row level security;
alter table public.poll_votes   enable row level security;

revoke all on public.poll_options, public.poll_votes from anon, authenticated;
grant select on public.poll_options to anon, authenticated;
grant insert, update, delete on public.poll_options to authenticated;
grant select, insert, update, delete on public.poll_votes to authenticated;

drop policy if exists "poll options read" on public.poll_options;
create policy "poll options read" on public.poll_options for select using (true);
drop policy if exists "poll options owner" on public.poll_options;
create policy "poll options owner" on public.poll_options for all using (public.is_owner()) with check (public.is_owner());

drop policy if exists "poll votes self" on public.poll_votes;
create policy "poll votes self" on public.poll_votes for all using (profile_id = auth.uid()) with check (profile_id = auth.uid());

-- the open ideas with their totals (website votes + Discord taps), without showing who voted
create or replace function public.poll_results() returns table(id bigint, title text, votes int)
language sql stable security definer set search_path = public as $$
  select o.id, o.title, (o.discord_votes + (select count(*) from poll_votes v where v.option_id = o.id))::int
  from poll_options o where o.open order by o.id;
$$;
grant execute on function public.poll_results() to anon, authenticated;

-- the first four ideas (change them on the Vote page)
insert into public.poll_options (title)
select t from (values ('A playable pool table'), ('An Adventurers'' Guild with its own dungeon'),
  ('Portable forge and range'), ('A character screen when you sign up')) as s(t)
where not exists (select 1 from public.poll_options);

-- Hall of Fame: one row per month, filled by the game server. Everyone can read it.
create table if not exists public.hall_of_fame (
  month      text primary key,                  -- like 2026-12
  top        jsonb not null default '[]'::jsonb, -- [{name, xp}]
  drops      jsonb not null default '[]'::jsonb, -- newest first
  drop_count int not null default 0
);
alter table public.hall_of_fame enable row level security;
revoke all on public.hall_of_fame from anon, authenticated;
grant select on public.hall_of_fame to anon, authenticated;
drop policy if exists "anyone reads hall of fame" on public.hall_of_fame;
create policy "anyone reads hall of fame" on public.hall_of_fame for select using (true);

-- Spotify on profiles: up to 20 playlists, albums and songs, [{id, title, img}]. Only Spotify ids are accepted.
create or replace function public.music_ok(list jsonb) returns boolean language sql immutable as $$
  select jsonb_typeof(list) = 'array' and jsonb_array_length(list) <= 20 and not exists (
    select 1 from jsonb_array_elements(list) x
    where coalesce(x->>'id', '') !~ '^(playlist|album|track)/[A-Za-z0-9]{22}$'
       or length(coalesce(x->>'title', '')) > 120
       or coalesce(x->>'img', '') !~ '^(|https://[a-z0-9.-]+\.(scdn\.co|spotifycdn\.com)/[A-Za-z0-9/_.-]+)$');
$$;
alter table public.profiles add column if not exists music jsonb not null default '[]'::jsonb;
alter table public.profiles drop constraint if exists profiles_music_ok;
alter table public.profiles add constraint profiles_music_ok check (public.music_ok(music));

-- A member's own profile page background: '' , one of the site's pictures, or a small uploaded JPEG.
alter table public.profiles add column if not exists background text not null default '';
alter table public.profiles drop constraint if exists profiles_background_ok;
alter table public.profiles add constraint profiles_background_ok check (
  background = '' or background ~ '^preset:[a-z-]{1,30}$'
  or (length(background) <= 280000 and background ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$'));
