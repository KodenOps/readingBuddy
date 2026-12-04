'use client'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../content'

export function Steps() {
  return (
    <section id="how" className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} />

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {steps.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="depth relative h-full rounded-card bg-surface p-6">
                <span className="text-[13px] font-medium text-accent">Step {index + 1}</span>
                <h3 className="mt-3 text-[17px] font-medium tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-2 text-pretty text-[14px] leading-relaxed text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
