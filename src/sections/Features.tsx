'use client'

import { BookOpenCheck, Flame, MessagesSquare, UsersRound } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { features } from '../content'
import { cx } from '../lib/cx'

const icons = {
  checkin: BookOpenCheck,
  streak: Flame,
  talk: MessagesSquare,
  invite: UsersRound,
} as const

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />

        <div id="clubs" className="mt-12 grid gap-4 sm:grid-cols-3">
          {features.items.map((item, index) => {
            const Icon = icons[item.key as keyof typeof icons] ?? BookOpenCheck
            return (
              <Reveal
                key={item.key}
                delay={index * 0.06}
                className={cx('group', item.span === 2 ? 'sm:col-span-2' : 'sm:col-span-1')}
              >
                <div className="depth relative flex h-full flex-col rounded-card bg-surface p-6 transition-colors hover:bg-surface-2/60">
                  <span className="grid size-10 place-items-center rounded-[12px] bg-accent/12 text-accent">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[17px] font-medium tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-2 text-pretty text-[14px] leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
