'use client'

import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { cta } from '../content'

export function Cta() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState('busy')
    setMessage('')
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const payload = (await response.json().catch(() => ({}))) as { error?: string }
      if (!response.ok) {
        setState('error')
        setMessage(payload.error ?? 'That did not go through. Try again.')
        return
      }
      setState('done')
      setEmail('')
    } catch {
      setState('error')
      setMessage('Network error. Try again in a moment.')
    }
  }

  return (
    <section id="cta" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="depth relative overflow-hidden rounded-card bg-surface px-6 py-14 text-center sm:px-10">
          <Aurora intensity={0.4} />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              {cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted">
              {cta.description}
            </p>

            {state === 'done' ? (
              <p className="mt-7 inline-flex items-center gap-2 rounded-control bg-surface-2 px-4 py-3 text-[14px] text-fg">
                <Check className="size-4 text-accent" />
                {cta.success}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={cta.placeholder}
                  aria-label="Email address"
                  className="h-12 w-full rounded-control bg-surface-2 px-4 text-[15px] outline-none ring-1 ring-inset ring-transparent placeholder:text-faint focus:ring-accent"
                />
                <Button type="submit" size="lg" disabled={state === 'busy'} className="shrink-0">
                  {state === 'busy' ? 'Sending…' : cta.button}
                  <ArrowRight />
                </Button>
              </form>
            )}
            {state === 'error' && <p className="mt-3 text-[13px] text-muted">{message}</p>}
          </div>
        </div>
      </Container>
    </section>
  )
}
