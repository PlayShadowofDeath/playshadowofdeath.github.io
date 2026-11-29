// Log in with a forum USERNAME instead of an email.
// The browser sends { login, password }. This function finds the account's email on the server,
// signs in there, and hands back only the session tokens. The email never reaches the browser.
// Deploy: Supabase dashboard > Edge Functions > Deploy a new function > name it login-by-username > paste this file.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
// One message for "no such name" and "wrong password", so nobody can use this to probe accounts.
const WRONG = { error: 'Wrong username or password.' }

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  try {
    const { login, password } = await req.json()
    const name = String(login ?? '').trim()
    if (!name || !password || name.length > 40) return reply(WRONG, 401)

    const url = Deno.env.get('SUPABASE_URL')!
    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { data: profile } = await admin.from('profiles').select('id').eq('username', name).maybeSingle()
    if (!profile) return reply(WRONG, 401)
    const { data: found } = await admin.auth.admin.getUserById(profile.id)
    const email = found?.user?.email
    if (!email) return reply(WRONG, 401)

    const anon = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!)
    const { data, error } = await anon.auth.signInWithPassword({ email, password })
    if (error || !data.session) return reply(WRONG, 401)
    return reply({ access_token: data.session.access_token, refresh_token: data.session.refresh_token })
  } catch (_e) {
    return reply(WRONG, 401)
  }
})
