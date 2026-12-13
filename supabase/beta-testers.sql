-- =====================================================================
--  Beta Testers (Beta Tester Plan.md, 2026-12-12).
--  Run this ONCE in Supabase: SQL Editor > New query > paste > Run.
--  Needs schema.sql, owner-patches.sql and owner-testrun.sql to have been run already.
--  Running it again is safe: nothing is deleted.
-- =====================================================================

create or replace function public.is_owner(uid uuid default auth.uid()) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = uid and role = 'owner');
$$;

-- Who is a tester, and which game character is their test-only one.
create table if not exists public.beta_testers (
  profile_id    uuid primary key references public.profiles(id) on delete cascade,
  game_username text not null unique check (game_username ~ '^[a-z0-9_]{1,12}$'),
  added_at      timestamptz not null default now()
);

-- Tests the owner typed on the website (the rest live in owner_docs 'feature-tests').
create table if not exists public.beta_tests (
  id          text primary key,
  section     text not null,
  do_text     text not null,
  should_text text not null default '',
  kit         text not null default '',
  created_at  timestamptz not null default now()
);

create table if not exists public.beta_assignments (
  profile_id uuid not null references public.beta_testers(profile_id) on delete cascade,
  test_id    text not null,
  created_at timestamptz not null default now(),
  primary key (profile_id, test_id)
);

-- Every mark, never changed afterwards: the newest row for a test + tester is its current state.
-- ok / part / bad / clear = a mark, fixed = ready to retest, retest = sent back to the tester.
create table if not exists public.beta_events (
  id         bigint generated always as identity primary key,
  test_id    text not null,
  profile_id uuid,                       -- the tester it is about (null = the owner's own mark)
  who        text not null default '',
  mark       text not null check (mark in ('ok','part','bad','clear','fixed','retest')),
  note       text not null default '' check (length(note) <= 1000),
  prio       text not null default '' check (length(prio) <= 10),
  section    text not null default '' check (length(section) <= 100),
  label      text not null default '' check (length(label) <= 300),
  source     text not null default 'web' check (source in ('web','game','pc')),
  posted     boolean not null default false, -- sent to Discord
  created_at timestamptz not null default now()
);
create index if not exists beta_events_test on public.beta_events (test_id, profile_id, id);

-- The website can't choose who a mark is from.
create or replace function public.beta_event_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null then
    new.who := coalesce((select username from profiles where id = auth.uid()), '');
    new.source := 'web';
    new.posted := false;
    new.created_at := now();
  end if;
  return new;
end $$;
drop trigger if exists beta_event_stamp on public.beta_events;
create trigger beta_event_stamp before insert on public.beta_events
  for each row execute function public.beta_event_stamp();

alter table public.beta_testers     enable row level security;
alter table public.beta_tests       enable row level security;
alter table public.beta_assignments enable row level security;
alter table public.beta_events      enable row level security;

revoke all on public.beta_testers, public.beta_tests, public.beta_assignments, public.beta_events from anon, authenticated;
grant select, insert, update, delete on public.beta_testers, public.beta_tests, public.beta_assignments to authenticated;
grant select, insert on public.beta_events to authenticated;

drop policy if exists "beta testers owner" on public.beta_testers;
create policy "beta testers owner" on public.beta_testers for all using (public.is_owner()) with check (public.is_owner());
drop policy if exists "beta testers self" on public.beta_testers;
create policy "beta testers self" on public.beta_testers for select using (profile_id = auth.uid());

drop policy if exists "beta tests owner" on public.beta_tests;
create policy "beta tests owner" on public.beta_tests for all using (public.is_owner()) with check (public.is_owner());

drop policy if exists "beta assignments owner" on public.beta_assignments;
create policy "beta assignments owner" on public.beta_assignments for all using (public.is_owner()) with check (public.is_owner());
drop policy if exists "beta assignments self" on public.beta_assignments;
create policy "beta assignments self" on public.beta_assignments for select using (profile_id = auth.uid());

drop policy if exists "beta events owner read" on public.beta_events;
create policy "beta events owner read" on public.beta_events for select using (public.is_owner());
drop policy if exists "beta events owner add" on public.beta_events;
create policy "beta events owner add" on public.beta_events for insert with check (public.is_owner());
drop policy if exists "beta events self read" on public.beta_events;
create policy "beta events self read" on public.beta_events for select using (profile_id = auth.uid());
drop policy if exists "beta events self add" on public.beta_events;
create policy "beta events self add" on public.beta_events for insert with check (
  profile_id = auth.uid()
  and mark in ('ok','part','bad','clear')
  and exists (select 1 from public.beta_assignments a where a.profile_id = auth.uid() and a.test_id = beta_events.test_id));

-- A tester's own list: only the steps assigned to them. They can never read the owner's full list.
create or replace function public.beta_my_tests() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare doc jsonb; secs jsonb := '[]'::jsonb; custom jsonb := '[]'::jsonb;
begin
  if not exists (select 1 from beta_testers where profile_id = auth.uid()) then return '{"sections":[]}'::jsonb; end if;
  select html::jsonb into doc from owner_docs where key = 'feature-tests';
  if doc is not null then
    select coalesce(jsonb_agg(sec order by ord), '[]'::jsonb) into secs from (
      select s.ord, jsonb_build_object('id', s.v->>'id', 'title', s.v->>'title', 'tag', s.v->>'tag', 'intro', s.v->>'intro',
        'tests', (select jsonb_agg(t.v order by t.ord) from jsonb_array_elements(s.v->'tests') with ordinality t(v, ord)
                  where exists (select 1 from beta_assignments a where a.profile_id = auth.uid() and a.test_id = t.v->>'id'))) as sec
      from jsonb_array_elements(doc->'sections') with ordinality s(v, ord)
    ) x where sec->'tests' is not null and sec->'tests' <> 'null'::jsonb;
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'section', c.section, 'do', c.do_text, 'should', c.should_text, 'custom', true) order by c.created_at), '[]'::jsonb)
    into custom from beta_tests c join beta_assignments a on a.test_id = c.id and a.profile_id = auth.uid();
  return jsonb_build_object('sections', secs, 'custom', custom);
end $$;
revoke all on function public.beta_my_tests() from public, anon;
grant execute on function public.beta_my_tests() to authenticated;

-- The "Beta Tester" badge on a profile page: anyone may ask whether one profile is a tester, nothing else.
create or replace function public.beta_is_tester(p_id uuid) returns boolean
language sql stable security definer set search_path = public as $
  select exists (select 1 from beta_testers where profile_id = p_id);
$;
grant execute on function public.beta_is_tester(uuid) to anon, authenticated;
