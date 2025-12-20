// Proxy route to forward requests from the browser to a Supabase Edge Function
// This avoids CORS issues by performing the cross-origin request server-side.
// Set `SUPABASE_FUNCTION_URL` and optionally `SUPABASE_SERVICE_KEY` in your
// environment (e.g., in Vercel/Netlify or a local .env) if you want to use
// a service key. Otherwise this will forward Authorization header from the
// incoming client request if present.

const SUPABASE_FUNCTION_URL =
  process.env.SUPABASE_FUNCTION_URL ||
  "https://qqhnbezrwcbdyidfudcs.supabase.co/functions/v1/hybrid-api"
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" }

function buildForwardHeaders(incoming: Headers): Record<string, string> {
  const headers: Record<string, string> = {}
  const contentType = incoming.get("content-type")
  if (contentType) headers["content-type"] = contentType

  const incomingAuth = incoming.get("authorization")
  if (incomingAuth) headers["authorization"] = incomingAuth
  else if (SUPABASE_SERVICE_KEY) headers["authorization"] = `Bearer ${SUPABASE_SERVICE_KEY}`

  return headers
}

async function forwardFetch(target: string, init: RequestInit): Promise<Response> {
  try {
    const res = await fetch(target, init)
    const text = await res.text()
    const headers = new Headers()
    const contentType = res.headers.get("content-type")
    if (contentType) headers.set("content-type", contentType)
    return new Response(text, { status: res.status, headers })
  } catch (err: any) {
    const payload = { error: err?.message ?? String(err) }
    return new Response(JSON.stringify(payload), { status: 502, headers: JSON_HEADERS })
  }
}

export async function POST(request: Request) {
  try {
    // Accept JSON body and allow caller to specify a `supabaseFunctionUrl`
    // or a `supabaseBaseUrl` + `functionName`. If not provided, fall back to
    // SUPABASE_FUNCTION_URL from env.
    const contentType = request.headers.get('content-type') || ''
    const raw = await request.text()
    let jsonBody: any = null
    if (contentType.includes('application/json') && raw) {
      try {
        jsonBody = JSON.parse(raw)
      } catch (e) {
        return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400, headers: JSON_HEADERS })
      }
    }

    // Quick ping handler: if caller sends { action: 'ping' } respond locally
    if (jsonBody?.action === 'ping') {
      return new Response(JSON.stringify({ ok: true, received: jsonBody }), {
        status: 200,
        headers: JSON_HEADERS,
      })
    }

    // Determine target URL
    let targetUrl = SUPABASE_FUNCTION_URL
    if (jsonBody?.supabaseFunctionUrl) {
      targetUrl = String(jsonBody.supabaseFunctionUrl)
    } else if (jsonBody?.supabaseBaseUrl && jsonBody?.functionName) {
      const base = String(jsonBody.supabaseBaseUrl).replace(/\/+$/g, '')
      const fn = String(jsonBody.functionName)
      targetUrl = `${base}/functions/v1/${fn}`
    }

    if (!targetUrl) {
      return new Response(JSON.stringify({ error: 'No target function URL provided' }), { status: 400, headers: JSON_HEADERS })
    }

    const headers = buildForwardHeaders(request.headers)
    // If caller passed a JSON body, forward the parsed JSON string
    const forwardBody = jsonBody && contentType.includes('application/json') ? JSON.stringify(jsonBody) : raw

    const response = await forwardFetch(targetUrl, {
      method: 'POST',
      headers,
      body: forwardBody,
    })

    return response
  } catch (err: any) {
    const payload = { error: err?.message ?? String(err) }
    return new Response(JSON.stringify(payload), { status: 500, headers: JSON_HEADERS })
  }
}

export async function GET(request: Request) {
  try {
    console.log("Supabase proxy received request")
    const incomingUrl = new URL(request.url)
    // Quick health check: ?ping=1 returns OK without contacting Supabase
    if (incomingUrl.searchParams.get('ping')) {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: JSON_HEADERS })
    }
    const target = new URL(SUPABASE_FUNCTION_URL)
    target.search = incomingUrl.search

    const headers = buildForwardHeaders(request.headers)

    const response = await forwardFetch(target.toString(), { method: "GET", headers })
    return response
  } catch (err: any) {
    const payload = { error: err?.message ?? String(err) }
    return new Response(JSON.stringify(payload), { status: 500, headers: JSON_HEADERS })
  }
}

export async function OPTIONS() {
  // Respond OK for any preflight, Next.js route is same-origin but be safe.
  return new Response(null, { status: 204 })
}
