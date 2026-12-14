-- YouTube songs on profiles: run ONCE in Supabase (SQL Editor). Lets profile music hold YouTube ids as well as Spotify ones.
create or replace function public.music_ok(list jsonb) returns boolean language sql immutable as $$
  select jsonb_typeof(list) = 'array' and jsonb_array_length(list) <= 20 and not exists (
    select 1 from jsonb_array_elements(list) x
    where coalesce(x->>'id', '') !~ '^((playlist|album|track)/[A-Za-z0-9]{22}|youtube/[A-Za-z0-9_-]{11})$'
       or length(coalesce(x->>'title', '')) > 120
       or coalesce(x->>'img', '') !~ '^(|https://([a-z0-9.-]+\.(scdn\.co|spotifycdn\.com)|i\.ytimg\.com)/[A-Za-z0-9/_.-]+)$');
$$;
