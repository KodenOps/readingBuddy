'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

import { AppShell, AppShellSkeleton } from '../../components/app/AppShell'
import { useStore } from '../../lib/store'

export default function AppLayout({ children }: { children: ReactNode }) {
  const { ready, currentUser } = useStore()
  const router = useRouter()

  useEffect(() => {
    if (ready && !currentUser) router.replace('/login?next=/app')
  }, [ready, currentUser, router])

  if (!ready || !currentUser) return <AppShellSkeleton />

  return <AppShell>{children}</AppShell>
}
