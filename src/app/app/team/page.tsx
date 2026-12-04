'use client'

import { Check, Copy, Flame, Link2, Plus, UserPlus } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Avatar } from '../../../components/Avatar'
import { Button } from '../../../components/Button'
import { FormError, TextField } from '../../../components/Field'
import { memberStreak, membersOf, todaysCheckIn } from '../../../lib/selectors'
import { cx } from '../../../lib/cx'
import { useStore } from '../../../lib/store'

export default function TeamPage() {
  const { data, currentUser, teams, activeTeamId, createTeam, joinTeam, ready } = useStore()
  const [copied, setCopied] = useState(false)
  const [newName, setNewName] = useState('')
  const [code, setCode] = useState('')
  const [clubMessage, setClubMessage] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null)

  if (!ready || !currentUser || !activeTeamId) return null

  const team = teams.find((candidate) => candidate.id === activeTeamId)
  if (!team) return null

  const members = membersOf(data, team.id).sort((a, b) => {
    if (a.id === team.ownerId) return -1
    if (b.id === team.ownerId) return 1
    return memberStreak(data, b.id) - memberStreak(data, a.id)
  })

  const inviteUrl = typeof window === 'undefined' ? '' : `${window.location.origin}/join/${team.inviteCode}`

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(inviteUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function onCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = createTeam(newName)
    if (!result.ok) {
      setClubMessage({ tone: 'error', text: result.error })
      return
    }
    setNewName('')
    setClubMessage({ tone: 'ok', text: 'Club created. Send the invite link to your readers.' })
  }

  function onJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = joinTeam(code)
    if (!result.ok) {
      setClubMessage({ tone: 'error', text: result.error })
      return
    }
    setCode('')
    setClubMessage({ tone: 'ok', text: 'You are in. Open the check-in feed to say what you read.' })
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[24px] font-semibold tracking-[-0.02em]">{team.name}</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          {members.length} {members.length === 1 ? 'reader' : 'readers'} · invite anyone with the link below.
        </p>
      </header>

      <section className="depth relative rounded-card bg-surface p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-accent/12 text-accent">
            <UserPlus className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-[15px] font-medium">Invite your readers</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">
              Anyone with this link can create an account and land straight in this club.
            </p>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-control bg-surface-2 px-3 py-2">
                <Link2 className="size-4 shrink-0 text-faint" />
                <span className="truncate text-[12.5px] text-muted">{inviteUrl || `/join/${team.inviteCode}`}</span>
              </div>
              <Button type="button" onClick={copyInvite} variant={copied ? 'secondary' : 'primary'} className="h-10 shrink-0">
                {copied ? <Check /> : <Copy />}
                {copied ? 'Copied' : 'Copy link'}
              </Button>
            </div>

            <p className="mt-2.5 text-[12px] text-faint">
              Invite code <span className="font-medium tracking-[0.08em] text-fg">{team.inviteCode}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="depth relative overflow-hidden rounded-card bg-surface">
        <div className="border-b border-line px-5 py-3.5">
          <h2 className="text-[15px] font-medium">Members</h2>
        </div>
        <ul className="divide-y divide-line">
          {members.map((member) => {
            const checked = todaysCheckIn(data, team.id, member.id)
            const streak = memberStreak(data, member.id)
            return (
              <li key={member.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                <Avatar avatar={member.avatar} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-[14px] font-medium">
                    <span className="truncate">{member.nickname}</span>
                    {member.id === currentUser.id && (
                      <span className="rounded-full bg-surface-2 px-1.5 py-0.5 text-[10px] font-medium text-muted">you</span>
                    )}
                    {member.id === team.ownerId && (
                      <span className="rounded-full bg-accent/12 px-1.5 py-0.5 text-[10px] font-medium text-accent">owner</span>
                    )}
                  </p>
                  <p className="truncate text-[12px] text-faint">{member.name}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="inline-flex items-center gap-1 text-[12.5px] text-muted">
                    <Flame className={cx('size-3.5', streak > 0 ? 'text-accent' : 'text-faint')} />
                    {streak}d
                  </span>
                  <span
                    className={cx(
                      'hidden rounded-full px-2 py-0.5 text-[11px] sm:inline-block',
                      checked ? 'bg-accent/12 text-accent' : 'bg-surface-2 text-faint',
                    )}
                  >
                    {checked ? 'Read today' : 'Not yet today'}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="depth relative rounded-card bg-surface p-5">
          <h2 className="text-[15px] font-medium">Start another club</h2>
          <p className="mt-1 text-[13px] text-muted">A separate shelf, a separate streak, the same readers if you like.</p>
          <form onSubmit={onCreate} className="mt-3 space-y-2.5">
            <TextField
              label="Club name"
              placeholder="Slow Readers, Tuesday Shelf…"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              maxLength={48}
            />
            <Button type="submit" className="h-10 w-full">
              <Plus />
              Create club
            </Button>
          </form>
        </section>

        <section className="depth relative rounded-card bg-surface p-5">
          <h2 className="text-[15px] font-medium">Join with a code</h2>
          <p className="mt-1 text-[13px] text-muted">Got an invite code instead of a link? Paste it here.</p>
          <form onSubmit={onJoin} className="mt-3 space-y-2.5">
            <TextField
              label="Invite code"
              placeholder="BLUESHELF"
              value={code}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              maxLength={12}
              className="[&_input]:tracking-[0.08em]"
            />
            <Button type="submit" className="h-10 w-full">
              <UserPlus />
              Join club
            </Button>
          </form>
        </section>
      </div>

      <FormError>{clubMessage?.text}</FormError>
    </div>
  )
}
