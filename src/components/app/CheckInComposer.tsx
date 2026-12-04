'use client'

import { Check, Flame, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '../Button'
import { FormError, TextArea, TextField } from '../Field'
import { cx } from '../../lib/cx'
import { memberStreak, todaysCheckIn } from '../../lib/selectors'
import { dayKey } from '../../lib/streak'
import { useStore } from '../../lib/store'

export function CheckInComposer({ teamId }: { teamId: string }) {
  const { data, currentUser, addCheckIn } = useStore()
  const [book, setBook] = useState('')
  const [author, setAuthor] = useState('')
  const [pages, setPages] = useState('')
  const [summary, setSummary] = useState('')
  const [highlight, setHighlight] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [posted, setPosted] = useState(false)

  if (!currentUser) return null

  const streak = memberStreak(data, currentUser.id)
  const doneToday = posted || todaysCheckIn(data, teamId, currentUser.id) !== null

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const result = addCheckIn({
      teamId,
      book,
      author,
      pages: Number(pages),
      summary,
      highlight,
    })
    if (!result.ok) {
      setError(result.error)
      return
    }
    setPosted(true)
    setBook('')
    setAuthor('')
    setPages('')
    setSummary('')
    setHighlight('')
  }

  if (doneToday) {
    return (
      <section className="depth relative rounded-card bg-surface p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-accent/12 text-accent">
            <Check className="size-5" />
          </span>
          <div>
            <h2 className="text-[15px] font-medium">Today is counted</h2>
            <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
              You checked in with this club today.{' '}
              {streak > 0 && (
                <span className="inline-flex items-center gap-1 text-fg">
                  <Flame className="size-3.5 text-accent" />
                  {streak} day{streak === 1 ? '' : 's'} in a row
                </span>
              )}{' '}
              Come back tomorrow.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="depth relative rounded-card bg-surface p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-medium">Today&apos;s check-in</h2>
        <span className="text-[12.5px] text-faint">
          {new Date(`${dayKey(new Date())}T12:00:00`).toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
          })}
        </span>
      </div>

      <form onSubmit={onSubmit} className="mt-4 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
          <TextField
            label="Book"
            placeholder="What are you reading?"
            value={book}
            onChange={(event) => setBook(event.target.value)}
            maxLength={120}
            required
          />
          <TextField
            label="Pages read today"
            type="number"
            inputMode="numeric"
            min={1}
            max={5000}
            placeholder="24"
            value={pages}
            onChange={(event) => setPages(event.target.value)}
            required
          />
        </div>
        <TextField
          label="Author"
          placeholder="Optional"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          maxLength={80}
        />
        <TextArea
          label="What stood out?"
          placeholder="A scene, an idea, a line you keep turning over…"
          value={summary}
          onChange={(event) => setSummary(event.target.value)}
          maxLength={1200}
          required
        />
        <TextField
          label="A line worth keeping"
          placeholder="Optional quote"
          value={highlight}
          onChange={(event) => setHighlight(event.target.value)}
          maxLength={300}
        />

        <FormError>{error}</FormError>

        <div className="flex items-center justify-between gap-3">
          <p className="text-[12px] text-faint">One check-in per day, per club.</p>
          <Button type="submit" className={cx('h-10')}>
            Post check-in
            <Send />
          </Button>
        </div>
      </form>
    </section>
  )
}
