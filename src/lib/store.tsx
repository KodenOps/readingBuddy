'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { DEMO_INVITE, seedData } from './seed'
import { dayKey } from './streak'
import type { AppData, Avatar, ReactionValue, User } from './types'
import { AVATAR_COLORS, AVATAR_EMOJI } from './types'

const STORAGE_KEY = 'reading-buddy:data:v1'
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type Result = { ok: true } | { ok: false; error: string }

export type Store = {
  data: AppData
  ready: boolean
  currentUser: User | null
  teams: ReturnType<typeof teamsFor>
  activeTeamId: string | null
  setActiveTeam: (teamId: string) => void
  signUp: (input: { name: string; email: string; password: string }) => Promise<Result>
  signIn: (input: { email: string; password: string }) => Promise<Result>
  signOut: () => void
  changePassword: (input: { current: string; next: string }) => Promise<Result>
  updateProfile: (input: { nickname: string; avatar: Avatar }) => Result
  addCheckIn: (input: {
    teamId: string
    book: string
    author: string
    pages: number
    summary: string
    highlight: string
  }) => Result
  toggleReaction: (checkInId: string, value: ReactionValue) => void
  addReply: (checkInId: string, body: string) => Result
  createTeam: (name: string) => Result
  joinTeam: (code: string) => Result
}

const StoreContext = createContext<Store | null>(null)

function newId(): string {
  return globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 12)
}

async function digest(salt: string, password: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${salt}:${password}`)
  const hash = await globalThis.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function randomToken(length = 16): string {
  const bytes = new Uint8Array(length)
  globalThis.crypto.getRandomValues(bytes)
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function inviteCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = new Uint8Array(7)
  globalThis.crypto.getRandomValues(bytes)
  return Array.from(bytes)
    .map((byte) => alphabet[byte % alphabet.length])
    .join('')
}

function teamsFor(data: AppData, userId: string | null) {
  if (!userId) return []
  const ids = new Set(data.memberships.filter((m) => m.userId === userId).map((m) => m.teamId))
  return data.teams.filter((team) => ids.has(team.id))
}

function isAppData(value: unknown): value is AppData {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Partial<AppData>
  return (
    candidate.version === 1 &&
    Array.isArray(candidate.users) &&
    Array.isArray(candidate.teams) &&
    Array.isArray(candidate.memberships) &&
    Array.isArray(candidate.checkIns)
  )
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(seedData)
  const [ready, setReady] = useState(false)

  // Read the saved workspace after mount so server and first client render match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (isAppData(parsed)) setData(parsed)
      }
    } catch {
      // A corrupt blob just means starting from the seeded club.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Storage full or blocked; the session still works for this tab.
    }
  }, [data, ready])

  const mutate = useCallback((fn: (draft: AppData) => void) => {
    setData((prev) => {
      const draft = structuredClone(prev)
      fn(draft)
      return draft
    })
  }, [])

  const currentUser = useMemo(
    () => data.users.find((user) => user.id === data.sessionUserId) ?? null,
    [data.users, data.sessionUserId],
  )

  const teams = useMemo(() => teamsFor(data, data.sessionUserId), [data])

  const activeTeamId = useMemo(() => {
    if (data.activeTeamId && teams.some((team) => team.id === data.activeTeamId)) return data.activeTeamId
    return teams[0]?.id ?? null
  }, [data.activeTeamId, teams])

  const setActiveTeam = useCallback(
    (teamId: string) => mutate((draft) => void (draft.activeTeamId = teamId)),
    [mutate],
  )

  const signUp = useCallback<Store['signUp']>(
    async ({ name, email, password }) => {
      const cleanName = name.trim()
      const cleanEmail = email.trim().toLowerCase()
      if (cleanName.length < 2) return { ok: false, error: 'Tell us your name.' }
      if (!EMAIL.test(cleanEmail)) return { ok: false, error: 'Enter a valid email address.' }
      if (password.length < 8) return { ok: false, error: 'Passwords need at least 8 characters.' }
      if (data.users.some((user) => user.email === cleanEmail)) {
        return { ok: false, error: 'That email already has an account. Sign in instead.' }
      }

      const salt = randomToken(16)
      const hash = await digest(salt, password)
      const id = newId()
      const nickname = cleanName.split(/\s+/)[0].slice(0, 18)
      const now = new Date().toISOString()

      mutate((draft) => {
        draft.users.push({
          id,
          name: cleanName,
          nickname,
          email: cleanEmail,
          avatar: { emoji: AVATAR_EMOJI[0], color: AVATAR_COLORS[0] },
          password: { salt, hash },
          createdAt: now,
        })

        const ownTeamId = newId()
        draft.teams.push({
          id: ownTeamId,
          name: `${nickname}'s Reading Club`,
          ownerId: id,
          inviteCode: inviteCode(),
          createdAt: now,
        })
        draft.memberships.push({ teamId: ownTeamId, userId: id, role: 'owner', joinedAt: now })

        // New readers start inside the open club so the feed is alive on day one.
        const demoTeam = draft.teams.find((team) => team.inviteCode === DEMO_INVITE)
        if (demoTeam) {
          draft.memberships.push({ teamId: demoTeam.id, userId: id, role: 'member', joinedAt: now })
        }

        draft.sessionUserId = id
        draft.activeTeamId = demoTeam?.id ?? ownTeamId
      })

      return { ok: true }
    },
    [data.users, mutate],
  )

  const signIn = useCallback<Store['signIn']>(
    async ({ email, password }) => {
      const cleanEmail = email.trim().toLowerCase()
      if (!EMAIL.test(cleanEmail)) return { ok: false, error: 'Enter a valid email address.' }
      const user = data.users.find((candidate) => candidate.email === cleanEmail)
      if (!user?.password) return { ok: false, error: 'No account found for that email.' }
      const hash = await digest(user.password.salt, password)
      if (hash !== user.password.hash) return { ok: false, error: 'That password does not match.' }

      mutate((draft) => {
        draft.sessionUserId = user.id
        const membership = draft.memberships.find((m) => m.userId === user.id)
        draft.activeTeamId = membership?.teamId ?? draft.activeTeamId
      })
      return { ok: true }
    },
    [data.users, mutate],
  )

  const signOut = useCallback(() => {
    mutate((draft) => {
      draft.sessionUserId = null
    })
  }, [mutate])

  const changePassword = useCallback<Store['changePassword']>(
    async ({ current, next }) => {
      if (!currentUser?.password) return { ok: false, error: 'Sign in again to change your password.' }
      if (next.length < 8) return { ok: false, error: 'New passwords need at least 8 characters.' }
      const currentHash = await digest(currentUser.password.salt, current)
      if (currentHash !== currentUser.password.hash) {
        return { ok: false, error: 'Your current password is not correct.' }
      }
      const salt = randomToken(16)
      const hash = await digest(salt, next)
      mutate((draft) => {
        const user = draft.users.find((candidate) => candidate.id === currentUser.id)
        if (user) user.password = { salt, hash }
      })
      return { ok: true }
    },
    [currentUser, mutate],
  )

  const updateProfile = useCallback<Store['updateProfile']>(
    ({ nickname, avatar }) => {
      if (!currentUser) return { ok: false, error: 'Sign in first.' }
      const cleanNickname = nickname.trim().slice(0, 18)
      if (cleanNickname.length < 2) return { ok: false, error: 'Nicknames need at least 2 characters.' }
      const emoji = AVATAR_EMOJI.includes(avatar.emoji) ? avatar.emoji : AVATAR_EMOJI[0]
      const color = AVATAR_COLORS.includes(avatar.color) ? avatar.color : AVATAR_COLORS[0]
      mutate((draft) => {
        const user = draft.users.find((candidate) => candidate.id === currentUser.id)
        if (!user) return
        user.nickname = cleanNickname
        user.avatar = { emoji, color }
      })
      return { ok: true }
    },
    [currentUser, mutate],
  )

  const addCheckIn = useCallback<Store['addCheckIn']>(
    ({ teamId, book, author, pages, summary, highlight }) => {
      if (!currentUser) return { ok: false, error: 'Sign in first.' }
      const cleanBook = book.trim()
      if (!cleanBook) return { ok: false, error: 'Add the book you read today.' }
      if (!Number.isFinite(pages) || pages < 1 || pages > 5000) {
        return { ok: false, error: 'Pages need to be between 1 and 5000.' }
      }
      if (summary.trim().length < 4) return { ok: false, error: 'Write a line about what stood out.' }
      const today = dayKey(new Date())
      if (
        data.checkIns.some((c) => c.teamId === teamId && c.userId === currentUser.id && c.day === today)
      ) {
        return { ok: false, error: 'You already checked in with this club today.' }
      }

      const now = new Date().toISOString()
      mutate((draft) => {
        draft.checkIns.push({
          id: newId(),
          teamId,
          userId: currentUser.id,
          book: cleanBook,
          author: author.trim(),
          pages: Math.round(pages),
          summary: summary.trim(),
          highlight: highlight.trim(),
          day: today,
          createdAt: now,
          reactions: [],
          replies: [],
        })
      })
      return { ok: true }
    },
    [currentUser, data.checkIns, mutate],
  )

  const toggleReaction = useCallback<Store['toggleReaction']>(
    (checkInId, value) => {
      if (!currentUser) return
      mutate((draft) => {
        const checkIn = draft.checkIns.find((c) => c.id === checkInId)
        if (!checkIn) return
        const existing = checkIn.reactions.find((reaction) => reaction.userId === currentUser.id)
        checkIn.reactions = checkIn.reactions.filter((reaction) => reaction.userId !== currentUser.id)
        if (!existing || existing.value !== value) {
          checkIn.reactions.push({ userId: currentUser.id, value })
        }
      })
    },
    [currentUser, mutate],
  )

  const addReply = useCallback<Store['addReply']>(
    (checkInId, body) => {
      if (!currentUser) return { ok: false, error: 'Sign in first.' }
      const clean = body.trim().slice(0, 1000)
      if (!clean) return { ok: false, error: 'Write something first.' }
      mutate((draft) => {
        const checkIn = draft.checkIns.find((c) => c.id === checkInId)
        if (!checkIn) return
        checkIn.replies.push({
          id: newId(),
          userId: currentUser.id,
          body: clean,
          createdAt: new Date().toISOString(),
        })
      })
      return { ok: true }
    },
    [currentUser, mutate],
  )

  const createTeam = useCallback<Store['createTeam']>(
    (name) => {
      if (!currentUser) return { ok: false, error: 'Sign in first.' }
      const clean = name.trim().slice(0, 48)
      if (clean.length < 2) return { ok: false, error: 'Give the club a name.' }
      const now = new Date().toISOString()
      const id = newId()
      mutate((draft) => {
        draft.teams.push({ id, name: clean, ownerId: currentUser.id, inviteCode: inviteCode(), createdAt: now })
        draft.memberships.push({ teamId: id, userId: currentUser.id, role: 'owner', joinedAt: now })
        draft.activeTeamId = id
      })
      return { ok: true }
    },
    [currentUser, mutate],
  )

  const joinTeam = useCallback<Store['joinTeam']>(
    (code) => {
      if (!currentUser) return { ok: false, error: 'Sign in first.' }
      const clean = code.trim().toUpperCase()
      const team = data.teams.find((candidate) => candidate.inviteCode === clean)
      if (!team) return { ok: false, error: 'That invite code does not match a club.' }
      if (data.memberships.some((m) => m.teamId === team.id && m.userId === currentUser.id)) {
        mutate((draft) => void (draft.activeTeamId = team.id))
        return { ok: false, error: 'You are already in this club.' }
      }
      mutate((draft) => {
        draft.memberships.push({
          teamId: team.id,
          userId: currentUser.id,
          role: 'member',
          joinedAt: new Date().toISOString(),
        })
        draft.activeTeamId = team.id
      })
      return { ok: true }
    },
    [currentUser, data.memberships, data.teams, mutate],
  )

  const value = useMemo<Store>(
    () => ({
      data,
      ready,
      currentUser,
      teams,
      activeTeamId,
      setActiveTeam,
      signUp,
      signIn,
      signOut,
      changePassword,
      updateProfile,
      addCheckIn,
      toggleReaction,
      addReply,
      createTeam,
      joinTeam,
    }),
    [
      data,
      ready,
      currentUser,
      teams,
      activeTeamId,
      setActiveTeam,
      signUp,
      signIn,
      signOut,
      changePassword,
      updateProfile,
      addCheckIn,
      toggleReaction,
      addReply,
      createTeam,
      joinTeam,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): Store {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside StoreProvider')
  return context
}
