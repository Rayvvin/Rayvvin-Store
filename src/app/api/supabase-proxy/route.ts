// Hardened Supabase Edge Function proxy:
// - Strict fixed target URL (eliminates SSRF / service-key exfiltration)
// - Requires caller-supplied Authorization header (never attaches SUPABASE_SERVICE_KEY to anonymous calls)

const SUPABASE_FUNCTION_URL =
  process.env.SUPABASE_FUNCTION_URL ||
  "https://qqhnbezrwcbdyidfudcs.supabase.co/functions/v1/hybrid-api"

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" }

function buildForwardHeaders(incoming: Headers): Record<string, string> | null {
  const incomingAuth = incoming.get("authorization")
  if (!incomingAuth || !incomingAuth.startsWith("Bearer ")) {
    return null
  }
  const headers: Record<string, string> = {
    authorization: incomingAuth,
  }
  const contentType = incoming.get("content-type")
  if (contentType) headers["content-type"] = contentType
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
    return new Response(JSON.stringify({ error: err?.message ?? String(err) }), {
      status: 502,
      headers: JSON_HEADERS,
    })
  }
}

export async function POST(request: Request) {
  try {
    const headers = buildForwardHeaders(request.headers)
    if (!headers) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: Bearer token required." }),
        { status: 401, headers: JSON_HEADERS }
      )
    }

    const raw = await request.text()
    return await forwardFetch(SUPABASE_FUNCTION_URL, {
      method: "POST",
      headers,
      body: raw,
    })
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message ?? String(err) }), {
      status: 500,
      headers: JSON_HEADERS,
    })
  }
}

export async function GET(request: Request) {
  const incomingUrl = new URL(request.url)
  if (incomingUrl.searchParams.get("ping")) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: JSON_HEADERS,
    })
  }
  const headers = buildForwardHeaders(request.headers)
  if (!headers) {
    return new Response(
      JSON.stringify({ error: "Unauthorized: Bearer token required." }),
      { status: 401, headers: JSON_HEADERS }
    )
  }
  const target = new URL(SUPABASE_FUNCTION_URL)
  target.search = incomingUrl.search
  return await forwardFetch(target.toString(), { method: "GET", headers })
}

export async function OPTIONS() {
  return new Response(null, { status: 204 })
}
