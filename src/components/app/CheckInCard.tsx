'use client'

import { Send, ThumbsDown, ThumbsUp } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { Avatar } from '../Avatar'
import { cx } from '../../lib/cx'
import { userById } from '../../lib/selectors'
import { relativeTime, timeLabel } from '../../lib/streak'
import { useStore } from '../../lib/store'
import type { CheckIn } from '../../lib/types'

export function CheckInCard({ checkIn }: { checkIn: CheckIn }) {
  const { data, currentUser, toggleReaction, addReply } = useStore()
  const [body, setBody] = useState('')
  const author = userById(data, checkIn.userId)

  if (!author || !currentUser) return null

  const mine = author.id === currentUser.id
  const up = checkIn.reactions.filter((reaction) => reaction.value === 'up').length
  const down = checkIn.reactions.filter((reaction) => reaction.value === 'down').length
  const myReaction = checkIn.reactions.find((reaction) => reaction.userId === currentUser.id)?.value

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = addReply(checkIn.id, body)
    if (result.ok) setBody('')
  }

  return (
    <article className={cx('flex items-start gap-2.5', mine && 'flex-row-reverse')}>
      <Avatar avatar={author.avatar} size="md" className="mt-0.5" />

      <div className={cx('min-w-0 max-w-[88%]', mine ? 'flex flex-col items-end' : 'flex flex-col items-start')}>
        <div className={cx('mb-1 flex items-baseline gap-2 text-[12px]', mine && 'flex-row-reverse')}>
          <span className="font-medium">{author.nickname}</span>
          <span className="text-faint">
            {relativeTime(checkIn.createdAt)} · {timeLabel(checkIn.createdAt)}
          </span>
        </div>

        <div
          className={cx(
            'max-w-full rounded-[16px] px-3.5 py-3 text-left',
            mine ? 'rounded-tr-[6px] bg-accent text-on-accent' : 'rounded-tl-[6px] bg-surface-2 text-fg',
          )}
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-[13.5px] font-medium leading-snug">{checkIn.book}</span>
            {checkIn.author && (
              <span className={cx('text-[12px]', mine ? 'text-on-accent/70' : 'text-faint')}>· {checkIn.author}</span>
            )}
            <span
              className={cx(
                'rounded-full px-2 py-0.5 text-[11px] font-medium',
                mine ? 'bg-white/20 text-on-accent' : 'bg-accent/12 text-accent',
              )}
            >
              {checkIn.pages} pages
            </span>
          </div>

          <p className={cx('mt-2 text-[13.5px] leading-relaxed', mine ? 'text-on-accent/90' : 'text-muted')}>
            {checkIn.summary}
          </p>

          {checkIn.highlight && (
            <blockquote
              className={cx(
                'mt-2 border-l-2 pl-2.5 text-[12.5px] italic leading-relaxed',
                mine ? 'border-on-accent/40 text-on-accent/85' : 'border-accent/40 text-muted',
              )}
            >
              {checkIn.highlight}
            </blockquote>
          )}
        </div>

        <div className="mt-1.5 flex items-center gap-1.5 text-[12px]">
          <button
            type="button"
            onClick={() => toggleReaction(checkIn.id, 'up')}
            aria-pressed={myReaction === 'up'}
            aria-label="Thumbs up"
            className={cx(
              'inline-flex h-7 items-center gap-1 rounded-full px-2 ring-1 ring-inset transition-colors',
              myReaction === 'up'
                ? 'bg-accent/12 text-accent ring-accent/30'
                : 'text-muted ring-line hover:bg-surface-2 hover:text-fg',
            )}
          >
            <ThumbsUp className="size-3.5" />
            {up > 0 && <span className="tabular-nums">{up}</span>}
          </button>
          <button
            type="button"
            onClick={() => toggleReaction(checkIn.id, 'down')}
            aria-pressed={myReaction === 'down'}
            aria-label="Thumbs down"
            className={cx(
              'inline-flex h-7 items-center gap-1 rounded-full px-2 ring-1 ring-inset transition-colors',
              myReaction === 'down'
                ? 'bg-surface text-fg ring-line-strong'
                : 'text-muted ring-line hover:bg-surface-2 hover:text-fg',
            )}
          >
            <ThumbsDown className="size-3.5" />
            {down > 0 && <span className="tabular-nums">{down}</span>}
          </button>
          <span className="ml-1 text-faint">
            {checkIn.replies.length === 0
              ? 'No replies yet'
              : `${checkIn.replies.length} ${checkIn.replies.length === 1 ? 'reply' : 'replies'}`}
          </span>
        </div>

        <div className="mt-2 w-full space-y-2">
          {checkIn.replies.map((reply) => {
            const replyAuthor = userById(data, reply.userId)
            if (!replyAuthor) return null
            return (
              <div key={reply.id} className="flex items-start gap-2">
                <Avatar avatar={replyAuthor.avatar} size="sm" className="mt-0.5" />
                <div className="min-w-0 rounded-[12px] rounded-tl-[4px] bg-surface px-2.5 py-2 ring-1 ring-inset ring-line">
                  <p className="flex items-baseline gap-1.5 text-[11.5px]">
                    <span className="font-medium">{replyAuthor.nickname}</span>
                    <span className="text-faint">{relativeTime(reply.createdAt)}</span>
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{reply.body}</p>
                </div>
              </div>
            )
          })}

          <form onSubmit={onSubmit} className="flex items-center gap-1.5">
            <input
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Reply to the club…"
              aria-label={`Reply to ${author.nickname}`}
              maxLength={1000}
              className="h-9 min-w-0 flex-1 rounded-full bg-surface px-3 text-[12.5px] outline-none ring-1 ring-inset ring-line placeholder:text-faint focus:ring-accent"
            />
            <button
              type="submit"
              aria-label="Send reply"
              disabled={!body.trim()}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-opacity disabled:opacity-40"
            >
              <Send className="size-3.5" />
            </button>
          </form>
        </div>
      </div>
    </article>
  )
}
