'use client'

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useRouter } from 'next/navigation'

import { AuthShell } from '../../components/AuthShell'
import { Button } from '../../components/Button'
import { FormError, TextField } from '../../components/Field'
import { useStore } from '../../lib/store'

export default function SignupPage() {
  const { signUp, joinTeam, ready, currentUser } = useStore()
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [invite, setInvite] = useState<string | null>(null)

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('invite')
    if (code) setInvite(code.toUpperCase())
  }, [])

  useEffect(() => {
    if (ready && currentUser) router.replace('/app')
  }, [ready, currentUser, router])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    const result = await signUp({ name, email, password })
    if (!result.ok) {
      setError(result.error)
      setBusy(false)
      return
    }
    if (invite) joinTeam(invite)
    router.push('/app')
  }

  return (
    <AuthShell
      title="Start reading together"
      description="Email, name, password. That is the whole signup — then invite your club."
      footer={
        <p>
          Already reading?{' '}
          <a href="/login" className="font-medium text-accent hover:underline">
            Sign in
          </a>
        </p>
      }
    >
      <form onSubmit={onSubmit} className="space-y-3.5">
        <TextField
          label="Name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Mara Ellis"
          required
        />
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
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 8 characters"
          minLength={8}
          hint="You can change it any time from your profile."
          required
        />
        <FormError>{error}</FormError>
        <Button type="submit" size="lg" className="w-full" disabled={busy}>
          {busy ? 'Creating account…' : 'Create account'}
        </Button>
        <p className="text-[12px] leading-relaxed text-faint">
          {invite
            ? `You will join the club behind invite ${invite}.`
            : 'You will start in The Blue Shelf, our open club, with a club of your own ready to invite into.'}
        </p>
      </form>
    </AuthShell>
  )
}
