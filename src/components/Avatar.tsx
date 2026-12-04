'use client'

import { cx } from '../lib/cx'
import type { Avatar as AvatarValue } from '../lib/types'

const sizes = {
  sm: 'size-7 text-[13px]',
  md: 'size-9 text-[16px]',
  lg: 'size-11 text-[20px]',
  xl: 'size-16 text-[30px]',
} as const

export function Avatar({
  avatar,
  size = 'md',
  className,
}: {
  avatar: AvatarValue
  size?: keyof typeof sizes
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cx(
        'round grid shrink-0 place-items-center rounded-full ring-1 ring-inset ring-black/5 dark:ring-white/10',
        sizes[size],
        className,
      )}
      style={{ backgroundColor: `${avatar.color}26`, boxShadow: `inset 0 0 0 1px ${avatar.color}33` }}
    >
      <span className="translate-y-px leading-none">{avatar.emoji}</span>
    </span>
  )
}
