'use client'

import type { ReactNode } from 'react'

import { ThemeProvider } from '../lib/theme'
import { StoreProvider } from '../lib/store'

// Client-side providers shared by the marketing page, the auth screens and
// the app. Keeping them in one place means every route sees the same store
// and theme state.
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <StoreProvider>{children}</StoreProvider>
    </ThemeProvider>
  )
}
