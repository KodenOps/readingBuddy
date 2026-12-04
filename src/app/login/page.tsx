'use client'

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useRouter } from 'next/navigation'

import { AuthShell } from '../../components/AuthShell'
import { Button } from '../../components/Button'
import { FormError, TextField } from '../../components/Field'
import { useStore } from '../../lib/store'

export default function LoginPage() {
  const { signIn, ready, currentUser } = useStore()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [next, setNext] = useState('/app')

  useEffect(() => {
    const target = new URLSearchParams(window.location.search).get('next')
    if (target?.startsWith('/')) setNext(target)
  }, [])

  useEffect(() => {
    if (ready && currentUser) router.replace(next)
  }, [ready, currentUser, next, router])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    const result = await signIn({ email, password })
    if (!result.ok) {
      setError(result.error)
      setBusy(false)
      return
    }
    router.push(next)
  }

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to your clubs, your streak, and today's check-in."
      footer={
        <p>
          New here?{' '}
          <a href="/signup" className="font-medium text-accent hover:underline">
            Create an account
          </a>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-3.5">
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Your password"
          required
        />
        <FormError>{error}</FormError>
        <Button type="submit" size="lg" className="w-full" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </AuthShell>
  )
}
