-- One beta tester per test step (owner 2026-12-13): the database refuses to give a step somebody else has.
-- Run once in Supabase (SQL Editor). Safe to run again. Unassign a step on the website to give it to another tester.
create unique index if not exists beta_assignments_one_per_step
  on public.beta_assignments (test_id) where test_id <> 'reward-account';
