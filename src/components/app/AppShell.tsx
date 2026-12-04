'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Check, Flame, LogOut, MessageSquareText, UserRound, UsersRound } from 'lucide-react'
import type { ReactNode } from 'react'

import { Avatar } from '../Avatar'
import { Logo } from '../Logo'
import { ThemeToggle } from '../ThemeToggle'
import { cx } from '../../lib/cx'
import { memberStreak, recentDays } from '../../lib/selectors'
import { shortDay } from '../../lib/streak'
import { useStore } from '../../lib/store'

const links = [
  { href: '/app', label: 'Check in', icon: MessageSquareText },
  { href: '/app/team', label: 'Club', icon: UsersRound },
  { href: '/app/profile', label: 'Profile', icon: UserRound },
]

export function AppShellSkeleton() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-10">
        <div className="h-8 w-40 rounded-control bg-surface-2" />
        <div className="h-32 rounded-card bg-surface" />
        <div className="h-56 rounded-card bg-surface" />
      </div>
    </div>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const { data, currentUser, teams, activeTeamId, setActiveTeam, signOut, ready } = useStore()
  const pathname = usePathname()
  const router = useRouter()

  if (!ready || !currentUser) return <AppShellSkeleton />

  const streak = memberStreak(data, currentUser.id)
  const days = recentDays(data, currentUser.id, 7)

  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto flex w-full max-w-[1320px]">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 flex-col border-r border-line bg-surface/60 px-4 py-5 lg:flex">
          <Logo href="/app" />

          <div className="mt-6">
            <p className="px-2 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Your clubs</p>
            <ul className="mt-2 space-y-1">
              {teams.map((team) => (
                <li key={team.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTeam(team.id)
                      router.push('/app')
                    }}
                    className={cx(
                      'flex w-full items-center gap-2 rounded-[11px] px-2.5 py-2 text-left text-[13.5px] transition-colors',
                      team.id === activeTeamId
                        ? 'bg-surface-2 font-medium text-fg'
                        : 'text-muted hover:bg-surface-2/60 hover:text-fg',
                    )}
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-[8px] bg-accent/12 text-[11px] font-semibold text-accent">
                      {team.name.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="truncate">{team.name}</span>
                    {team.id === activeTeamId && <Check className="ml-auto size-3.5 text-accent" />}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  href="/app/team"
                  className="flex w-full items-center gap-2 rounded-[11px] px-2.5 py-2 text-[13.5px] text-muted transition-colors hover:bg-surface-2/60 hover:text-fg"
                >
                  <span className="grid size-6 place-items-center rounded-[8px] border border-dashed border-line-strong text-[13px] leading-none">
                    +
                  </span>
                  New or join a club
                </Link>
              </li>
            </ul>
          </div>

          <nav className="mt-6 space-y-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = href === '/app' ? pathname === '/app' : pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={cx(
                    'flex items-center gap-2.5 rounded-[11px] px-2.5 py-2 text-[14px] transition-colors',
                    active ? 'bg-surface-2 font-medium text-fg' : 'text-muted hover:bg-surface-2/60 hover:text-fg',
                  )}
                >
                  <Icon className={cx('size-4', active && 'text-accent')} />
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-6 rounded-card-sm bg-surface-2 p-3.5">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-accent" />
              <p className="text-[13px] font-medium">
                {streak} day{streak === 1 ? '' : 's'} in a row
              </p>
            </div>
            <div className="mt-3 flex items-end justify-between gap-1">
              {days.map(({ day, done }) => (
                <div key={day} className="flex flex-1 flex-col items-center gap-1">
                  <span
                    title={day}
                    className={cx(
                      'block h-6 w-full rounded-[5px]',
                      done ? 'bg-accent' : 'bg-raised',
                    )}
                  />
                  <span className="text-[9.5px] text-faint">{shortDay(day).slice(0, 2)}</span>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[11.5px] leading-snug text-muted">
              {days[6]?.done ? 'Today is in. Keep it going.' : 'Check in today to keep the streak.'}
            </p>
          </div>

          <div className="mt-auto flex items-center gap-2 border-t border-line pt-4">
            <Link href="/app/profile" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[11px] p-1 transition-colors hover:bg-surface-2/60">
              <Avatar avatar={currentUser.avatar} size="md" />
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium">{currentUser.nickname}</span>
                <span className="block truncate text-[11.5px] text-faint">{currentUser.email}</span>
              </span>
            </Link>
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => {
                signOut()
                router.push('/')
              }}
              aria-label="Sign out"
              className="grid size-9 shrink-0 place-items-center rounded-[11px] text-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-bg/85 px-4 py-3 backdrop-blur-xl lg:hidden">
            <Logo href="/app" />
            <div className="flex items-center gap-1.5">
              <ThemeToggle compact />
              <Link href="/app/profile" aria-label="Profile">
                <Avatar avatar={currentUser.avatar} size="md" />
              </Link>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[760px] px-4 pb-16 pt-6 sm:px-6 lg:pt-10">{children}</main>

          <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-surface/95 px-2 py-1.5 backdrop-blur-xl lg:hidden">
            {links.map(({ href, label, icon: Icon }) => {
              const active = href === '/app' ? pathname === '/app' : pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={cx(
                    'flex flex-1 flex-col items-center gap-0.5 rounded-[11px] py-1.5 text-[11px]',
                    active ? 'text-accent' : 'text-muted',
                  )}
                >
                  <Icon className="size-5" />
                  {label}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}
