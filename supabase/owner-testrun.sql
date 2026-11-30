-- =====================================================================
--  Owner-only Feature Tests page (#/tests on the website).
--  Run this ONCE in Supabase: SQL Editor > New query > paste > Run.
--  (Run owner-patches.sql first if you have not: it makes the owner_docs table.)
--
--  The checklist itself is pushed from the owner's PC (push-test-checklist.sh).
--  This lets the OWNER ACCOUNT ONLY save the marks and notes from the page, into ONE row
--  (key 'feature-test-marks'). Nothing else in owner_docs can be written from the website.
-- =====================================================================

grant insert, update on public.owner_docs to authenticated;

drop policy if exists "owner saves test marks (insert)" on public.owner_docs;
create policy "owner saves test marks (insert)" on public.owner_docs for insert
  with check (key = 'feature-test-marks'
    and exists (select 1 from public.profiles where id = auth.uid() and role = 'owner'));

drop policy if exists "owner saves test marks (update)" on public.owner_docs;
create policy "owner saves test marks (update)" on public.owner_docs for update
  using (key = 'feature-test-marks'
    and exists (select 1 from public.profiles where id = auth.uid() and role = 'owner'))
  with check (key = 'feature-test-marks'
    and exists (select 1 from public.profiles where id = auth.uid() and role = 'owner'));
