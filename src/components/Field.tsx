'use client'

import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'
import { useId } from 'react'

import { cx } from '../lib/cx'

const fieldClass =
  'w-full rounded-control bg-surface-2 px-3.5 text-[15px] text-fg outline-none ring-1 ring-inset ring-transparent transition-[box-shadow,background-color] placeholder:text-faint focus:bg-surface focus:ring-accent disabled:opacity-60'

export function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-muted">
      {children}
    </label>
  )
}

export function TextField({
  label,
  hint,
  className,
  ...props
}: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <input id={id} className={cx(fieldClass, 'h-11')} {...props} />
      {hint && <p className="mt-1.5 text-[12px] text-faint">{hint}</p>}
    </div>
  )
}

export function TextArea({
  label,
  hint,
  className,
  ...props
}: { label: string; hint?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <textarea id={id} className={cx(fieldClass, 'min-h-24 resize-y py-2.5 leading-relaxed')} {...props} />
      {hint && <p className="mt-1.5 text-[12px] text-faint">{hint}</p>}
    </div>
  )
}

export function FormError({ children }: { children?: string | null }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-[10px] bg-surface-2 px-3 py-2 text-[13px] text-fg ring-1 ring-inset ring-line-strong">
      {children}
    </p>
  )
}

export function FormNote({ children }: { children?: ReactNode }) {
  if (!children) return null
  return <p className="text-[13px] text-muted">{children}</p>
}
