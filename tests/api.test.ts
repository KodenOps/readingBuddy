import { expect, test } from 'bun:test'

import { POST as subscribe } from '../src/app/api/subscribe/route'

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const body of ['null', '[]', '{}', '{', '{"email": {}}']) {
    const response = await subscribe(
      new Request('https://example.test/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      }),
    )
    expect(response.status).toBeGreaterThanOrEqual(400)
    expect(response.status).toBeLessThan(500)
    expect((await response.json()).error).toBeString()
  }
})

test('oversized requests are rejected before parsing', async () => {
  const oversized = await subscribe(
    new Request('https://example.test/api/subscribe', {
      method: 'POST',
      body: 'x'.repeat(20_000),
    }),
  )
  expect(oversized.status).toBe(413)
})
