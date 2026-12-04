const MAX_BODY = 16 * 1024

// Newsletter / waitlist capture. Wire this to your email provider or a
// database table; it currently just acknowledges the address.
export async function POST(request: Request) {
  const raw = await request.text().catch(() => '')

  if (raw.length > MAX_BODY) {
    return Response.json({ error: 'Request is too large.' }, { status: 413 })
  }

  let body: unknown = null
  try {
    body = JSON.parse(raw)
  } catch {
    body = null
  }

  const email =
    typeof body === 'object' && body !== null && 'email' in body && typeof body.email === 'string'
      ? body.email.trim()
      : ''

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Enter a valid email address.' }, { status: 400 })
  }

  return Response.json({ ok: true, demo: true })
}
