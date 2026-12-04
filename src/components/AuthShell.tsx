'use client'

import { ArrowLeft, Flame } from 'lucide-react'
import type { ReactNode } from 'react'

import { Avatar } from './Avatar'
import { Aurora } from './Aurora'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

const faces = [
  { emoji: '🌙', color: '#1d63e8' },
  { emoji: '🦉', color: '#0ea5e9' },
  { emoji: '🐋', color: '#4338ca' },
]

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="grid min-h-screen bg-bg lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-line bg-surface p-10 lg:flex">
        <Aurora intensity={0.55} />
        <div className="relative">
          <Logo />
        </div>

        <div className="relative max-w-sm">
          <div className="flex items-center gap-2 text-[12px] font-medium text-accent">
            <Flame className="size-4" />
            9 day club streak
          </div>
          <p className="mt-4 text-[27px] font-semibold leading-[1.15] tracking-[-0.025em]">
            “Nine days in a row, and I finally finished the book my club picked in March.”
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            <div className="flex -space-x-2">
              {faces.map((face) => (
                <Avatar key={face.emoji} avatar={face} size="sm" className="ring-2 ring-surface" />
              ))}
            </div>
            <p className="text-[13px] text-muted">Mara, The Blue Shelf</p>
          </div>
        </div>

        <p className="relative text-[12.5px] text-faint">Read together. Show up daily.</p>
      </aside>

      <div className="flex flex-col px-5 py-5 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo className="lg:hidden" />
          <a
            href="/"
            className="hidden items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-fg lg:inline-flex"
          >
            <ArrowLeft className="size-3.5" />
            Back to readingBuddy
          </a>
          <ThemeToggle compact />
        </div>

        <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-10">
          <h1 className="text-[26px] font-semibold tracking-[-0.025em]">{title}</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{description}</p>
          <div className="mt-7">{children}</div>
          {footer && <div className="mt-6 text-[13.5px] text-muted">{footer}</div>}
        </div>
      </div>
    </div>
  )
}
