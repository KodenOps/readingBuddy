'use client'

import { BookOpen, Flame, UsersRound } from 'lucide-react'

import { CheckInCard } from '../../components/app/CheckInCard'
import { CheckInComposer } from '../../components/app/CheckInComposer'
import { Avatar } from '../../components/Avatar'
import { cx } from '../../lib/cx'
import {
  checkInsOf,
  checkedInTodayCount,
  memberStreak,
  membersOf,
  pagesInLastWeek,
} from '../../lib/selectors'
import { longDay, todayKey } from '../../lib/streak'
import { useStore } from '../../lib/store'

export default function CheckInPage() {
  const { data, currentUser, teams, activeTeamId, ready } = useStore()

  if (!ready || !currentUser || !activeTeamId) return null

  const team = teams.find((candidate) => candidate.id === activeTeamId)
  if (!team) return null

  const feed = checkInsOf(data, activeTeamId)
  const streak = memberStreak(data, currentUser.id)
  const pages = pagesInLastWeek(data, currentUser.id)
  const members = membersOf(data, activeTeamId)
  const readToday = checkedInTodayCount(data, activeTeamId)
  const today = todayKey()

  return (
    <div className="space-y-5">
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[24px] font-semibold tracking-[-0.02em]">{team.name}</h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[11.5px] text-muted ring-1 ring-inset ring-line">
            <Flame className="size-3 text-accent" />
            {streak} day streak
          </span>
        </div>
        <p className="mt-1 text-[13.5px] text-muted">
          {readToday} of {members.length} readers checked in today. Say what you read.
        </p>
        <div className="mt-3 flex items-center gap-1.5">
          <div className="flex -space-x-1.5">
            {members.slice(0, 6).map((member) => (
              <Avatar key={member.id} avatar={member.avatar} size="sm" className="ring-2 ring-bg" />
            ))}
          </div>
          <span className="text-[12px] text-faint">
            {members.length} {members.length === 1 ? 'reader' : 'readers'}
          </span>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-2.5">
        <StatCard icon={Flame} label="Your streak" value={`${streak}d`} />
        <StatCard icon={BookOpen} label="Pages this week" value={String(pages)} />
        <StatCard icon={UsersRound} label="Read today" value={`${readToday}/${members.length}`} />
      </div>

      <CheckInComposer teamId={activeTeamId} />

      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-[15px] font-medium">Club check-ins</h2>
          <span className="text-[12px] text-faint">Newest first</span>
        </div>

        {feed.length === 0 ? (
          <div className="depth relative rounded-card bg-surface p-8 text-center">
            <p className="text-[14px] text-muted">No check-ins yet. Yours would be the first.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {feed.map((checkIn, index) => {
              const previous = feed[index - 1]
              const showDay = previous?.day !== checkIn.day
              const label =
                checkIn.day === today
                  ? 'Today'
                  : checkIn.day === todayKey(new Date(Date.now() - 86_400_000))
                    ? 'Yesterday'
                    : longDay(checkIn.day)
              return (
                <div key={checkIn.id} className="space-y-4">
                  {showDay && (
                    <div className="flex items-center gap-3">
                      <span className={cx('h-px flex-1 bg-line')} />
                      <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-faint">{label}</span>
                      <span className={cx('h-px flex-1 bg-line')} />
                    </div>
                  )}
                  <CheckInCard checkIn={checkIn} />
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Flame
  label: string
  value: string
}) {
  return (
    <div className="depth relative rounded-card-sm bg-surface p-3.5">
      <Icon className="size-4 text-accent" />
      <p className="mt-2 text-[20px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{value}</p>
      <p className="mt-1 text-[11.5px] text-faint">{label}</p>
    </div>
  )
}
