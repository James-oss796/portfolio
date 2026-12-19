const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

type FeedbackInput = {
  rating?: unknown
  name?: unknown
  company?: unknown
  role?: unknown
  project?: unknown
  comments?: unknown
  displayPermission?: unknown
  website?: unknown
}

const json = (body: Record<string, unknown>, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
  const expectedKey = Deno.env.get('SUPABASE_ANON_KEY')
  const suppliedKey = request.headers.get('apikey')
  if (!expectedKey || suppliedKey !== expectedKey) return json({ error: 'Request could not be authenticated.' }, 401)

  let input: FeedbackInput
  try { input = await request.json() as FeedbackInput } catch { return json({ error: 'Request body must be valid JSON.' }, 400) }
  if (typeof input.website === 'string' && input.website.trim()) return json({ ok: true }, 202)
  if (!Number.isInteger(input.rating) || Number(input.rating) < 1 || Number(input.rating) > 5) return json({ error: 'Choose a rating from 1 to 5.' }, 422)
  if (typeof input.name !== 'string' || input.name.trim().length < 2 || input.name.trim().length > 80) return json({ error: 'Enter a name between 2 and 80 characters.' }, 422)
  if (typeof input.comments !== 'string' || input.comments.trim().length < 12 || input.comments.trim().length > 1500) return json({ error: 'Feedback must be between 12 and 1,500 characters.' }, 422)
  const allowedProjects = ['order-processing-system', 'gwenbooks', 'koditrack', 'pesachain', 'other']
  if (typeof input.project !== 'string' || !allowedProjects.includes(input.project)) return json({ error: 'Choose a valid project or service.' }, 422)
  if (input.company !== undefined && (typeof input.company !== 'string' || input.company.length > 100)) return json({ error: 'Organisation name is too long.' }, 422)
  if (input.role !== undefined && (typeof input.role !== 'string' || input.role.length > 100)) return json({ error: 'Role is too long.' }, 422)
  if (typeof input.displayPermission !== 'boolean') return json({ error: 'Please choose whether your feedback may be displayed.' }, 422)

  const baseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  const rateSecret = Deno.env.get('FEEDBACK_RATE_LIMIT_SECRET')
  if (!baseUrl || !serviceKey || !rateSecret) return json({ error: 'The feedback service is not fully configured.' }, 503)

  try {
    const forwardedIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const fingerprintBytes = new TextEncoder().encode(`${rateSecret}:${forwardedIp}`)
    const digest = await crypto.subtle.digest('SHA-256', fingerprintBytes)
    const fingerprint = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
    const rpc = await fetch(`${baseUrl}/rest/v1/rpc/consume_feedback_rate_limit`, {
      method: 'POST', headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_fingerprint: fingerprint }),
    })
    if (!rpc.ok) return json({ error: 'Could not verify the submission limit. Please try again later.' }, 503)
    if (await rpc.json() !== true) return json({ error: 'Too many submissions. Please try again in 24 hours.' }, 429)

    const inserted = await fetch(`${baseUrl}/rest/v1/feedback`, {
      method: 'POST', headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ rating: input.rating, reviewer_name: input.name.trim(), organisation: typeof input.company === 'string' && input.company.trim() ? input.company.trim() : null, reviewer_role: typeof input.role === 'string' && input.role.trim() ? input.role.trim() : null, project: input.project, comments: input.comments.trim(), display_permission: input.displayPermission, status: 'pending' }),
    })
    if (!inserted.ok) return json({ error: 'Feedback could not be saved. Please try again later.' }, 503)
    return json({ ok: true, status: 'pending' }, 202)
  } catch { return json({ error: 'Feedback could not be submitted. Please try again later.' }, 503) }
})
