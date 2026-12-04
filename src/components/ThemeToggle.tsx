'use client'

import { Monitor, Moon, Sun } from 'lucide-react'

import { useTheme } from '../lib/theme'
import type { ThemeMode } from '../lib/theme'
import { cx } from '../lib/cx'

const options: { mode: ThemeMode; label: string; icon: typeof Sun }[] = [
  { mode: 'light', label: 'Light', icon: Sun },
  { mode: 'dark', label: 'Dark', icon: Moon },
  { mode: 'system', label: 'System', icon: Monitor },
]

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useTheme()

  if (compact) {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark'
    const Icon = mode === 'dark' ? Sun : Moon
    return (
      <button
        type="button"
        onClick={() => setMode(next)}
        aria-label={`Switch to ${next} theme`}
        className="grid size-9 place-items-center rounded-[12px] text-muted transition-colors hover:bg-surface-2 hover:text-fg"
      >
        <Icon className="size-4" />
      </button>
    )
  }

  return (
    <div role="group" aria-label="Theme" className="flex items-center gap-1 rounded-control bg-surface-2 p-1">
      {options.map(({ mode: value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setMode(value)}
          aria-pressed={mode === value}
          className={cx(
            'inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-[10px] px-2.5 text-[13px] transition-colors',
            mode === value
              ? 'bg-surface text-fg shadow-[0_1px_2px_var(--c-line-strong)]'
              : 'text-muted hover:text-fg',
          )}
        >
          <Icon className="size-3.5" />
          {label}
        </button>
      ))}
    </div>
  )
}
