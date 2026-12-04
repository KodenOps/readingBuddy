'use client'

import { cx } from '../lib/cx'

// Slow blue light behind the hero. Pure CSS; each field is a blurred radial
// gradient on its own animation.
export function Aurora({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)} style={{ opacity: intensity }}>
      <div className="round absolute left-1/2 top-[-20%] h-[70%] w-[90%] -translate-x-1/2 animate-aurora-a rounded-full bg-[radial-gradient(closest-side,var(--c-accent),transparent)] opacity-30 blur-3xl" />
      <div className="round absolute left-[8%] top-[4%] h-[60%] w-[55%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,var(--c-accent-3),transparent)] opacity-25 blur-3xl" />
      <div className="round absolute right-[4%] top-[12%] h-[55%] w-[50%] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,var(--c-accent-2),transparent)] opacity-20 blur-3xl" />
    </div>
  )
}
