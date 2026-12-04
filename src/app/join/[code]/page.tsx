'use client'

import { ArrowRight, BookOpen, UsersRound } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'

import { AuthShell } from '../../../components/AuthShell'
import { Button } from '../../../components/Button'
import { FormError } from '../../../components/Field'
import { membersOf } from '../../../lib/selectors'
import { useStore } from '../../../lib/store'

export default function JoinPage() {
  const params = useParams<{ code: string }>()
  const router = useRouter()
  const { data, ready, currentUser, joinTeam } = useStore()
  const [error, setError] = useState<string | null>(null)

  const code = String(params?.code ?? '').toUpperCase()
  const team = data.teams.find((candidate) => candidate.inviteCode === code) ?? null
  const isMember = Boolean(
    currentUser && team && data.memberships.some((m) => m.userId === currentUser.id && m.teamId === team.id),
  )

  if (!ready) return null

  if (!team) {
    return (
      <AuthShell
        title="This invite is not valid"
        description="The link may have been mistyped, or the club changed its code."
        footer={
          <a href="/" className="font-medium text-accent hover:underline">
            Back to readingBuddy
          </a>
        }
      >
        <p className="text-[13.5px] text-muted">Ask the person who invited you to send the link again.</p>
      </AuthShell>
    )
  }

  const members = membersOf(data, team.id)

  return (
    <AuthShell
      title={`Join ${team.name}`}
      description="A reading club on readingBuddy. Check in daily, keep the streak, talk about the book."
      footer={
        !currentUser ? (
          <p>
            Already have an account?{' '}
            <a href={`/login?next=/join/${code}`} className="font-medium text-accent hover:underline">
              Sign in
            </a>
          </p>
        ) : undefined
      }
    >
      <div className="rounded-card bg-surface p-4 ring-1 ring-inset ring-line">
        <div className="flex items-center gap-2 text-[13px] text-muted">
          <BookOpen className="size-4 text-accent" />
          {members.length} {members.length === 1 ? 'reader' : 'readers'}
          <span className="text-faint">·</span>
          <span className="inline-flex items-center gap-1">
            <UsersRound className="size-3.5" />
            Daily check-ins
          </span>
        </div>
        <div className="mt-3 flex -space-x-2">
          {members.slice(0, 5).map((member) => (
            <span
              key={member.id}
              aria-hidden
              className="round grid size-8 place-items-center rounded-full text-[14px] ring-2 ring-surface"
              style={{ backgroundColor: `${member.avatar.color}26` }}
            >
              {member.avatar.emoji}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {!currentUser ? (
          <>
            <Button size="lg" href={`/signup?invite=${code}`} className="w-full">
              Create an account to join
              <ArrowRight />
            </Button>
            <Button size="lg" variant="secondary" href={`/login?next=/join/${code}`} className="w-full">
              I already have an account
            </Button>
          </>
        ) : isMember ? (
          <>
            <p className="text-[13.5px] text-muted">You are already in this club.</p>
            <Button size="lg" href="/app" className="w-full">
              Open the club
              <ArrowRight />
            </Button>
          </>
        ) : (
          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              const result = joinTeam(code)
              if (!result.ok) {
                setError(result.error)
                return
              }
              router.push('/app')
            }}
          >
            Join {team.name}
            <ArrowRight />
          </Button>
        )}
        <FormError>{error}</FormError>
      </div>
    </AuthShell>
  )
}
