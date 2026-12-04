import assert from 'node:assert/strict'
import { test } from 'node:test'

import { POST as subscribe } from '../src/app/api/subscribe/route.ts'

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const body of ['null', '[]', '{}', '{', '{"email": {}}']) {
    const response = await subscribe(
      new Request('https://example.test/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      }),
    )
    assert.ok(response.status >= 400, `expected 4xx, got ${response.status}`)
    assert.ok(response.status < 500, `expected 4xx, got ${response.status}`)
    const json = (await response.json()) as { error?: unknown }
    assert.equal(typeof json.error, 'string')
  }
})

test('oversized requests are rejected before parsing', async () => {
  const oversized = await subscribe(
    new Request('https://example.test/api/subscribe', {
      method: 'POST',
      body: 'x'.repeat(20_000),
    }),
  )
  assert.equal(oversized.status, 413)
})
