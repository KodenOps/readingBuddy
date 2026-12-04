'use client'

import { ArrowRight, BookOpen, Check, Flame, ThumbsDown, ThumbsUp } from 'lucide-react'

// A still of the club feed, used as the hero product shot. It is deliberately
// static sample data so the marketing page does not depend on the store.
const sample = [
  {
    name: 'Mara',
    emoji: '🌙',
    color: '#1d63e8',
    when: '8:12 AM',
    book: 'The Left Hand of Darkness',
    pages: 37,
    text: 'The ice crossing is finished and the whole book has quietly changed shape.',
    up: 4,
    down: 0,
    replies: 2,
  },
  {
    name: 'Theo',
    emoji: '🦉',
    color: '#0ea5e9',
    when: '8:40 AM',
    book: 'The Left Hand of Darkness',
    pages: 21,
    text: 'Two people who cannot understand each other, walking anyway. That is the book.',
    up: 2,
    down: 0,
    replies: 1,
  },
]

export function FeedPreview() {
  return (
    <div className="depth relative overflow-hidden rounded-card bg-surface p-2.5 shadow-glow sm:p-4">
      <div className="flex items-center justify-between px-2 pb-3 pt-1">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-[9px] bg-accent text-on-accent">
            <BookOpen className="size-3.5" />
          </span>
          <div className="text-left">
            <p className="text-[13px] font-medium leading-tight">The Blue Shelf</p>
            <p className="text-[11px] leading-tight text-faint">4 readers · 12 day club streak</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-fg">
          <Flame className="size-3 text-accent" />
          9 days
        </span>
      </div>

      <div className="space-y-2.5">
        {sample.map((entry) => (
          <div key={entry.name} className="flex items-start gap-2.5">
            <span
              aria-hidden
              className="round mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-[15px]"
              style={{ backgroundColor: `${entry.color}26` }}
            >
              {entry.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-baseline gap-2">
                <p className="text-[12px] font-medium">{entry.name}</p>
                <p className="text-[11px] text-faint">{entry.when}</p>
              </div>
              <div className="rounded-[14px] rounded-tl-[6px] bg-surface-2 px-3 py-2.5 text-left">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
                  <span className="font-medium">{entry.book}</span>
                  <span className="rounded-full bg-accent/12 px-2 py-0.5 text-[11px] font-medium text-accent">
                    {entry.pages} pages
                  </span>
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{entry.text}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[11px] text-accent ring-1 ring-inset ring-line">
                    <ThumbsUp className="size-3" />
                    {entry.up}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[11px] text-muted ring-1 ring-inset ring-line">
                    <ThumbsDown className="size-3" />
                    {entry.down || '—'}
                  </span>
                  <span className="ml-1 inline-flex items-center gap-1 text-[11px] text-faint">
                    <Check className="size-3" />
                    {entry.replies} replies
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="ml-10 flex items-center gap-2 rounded-[12px] bg-surface-2 px-3 py-2 text-[12px] text-faint">
          Reply to the club…
          <ArrowRight className="ml-auto size-3.5" />
        </div>
      </div>
    </div>
  )
}
