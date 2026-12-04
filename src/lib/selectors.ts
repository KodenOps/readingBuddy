import type { AppData, CheckIn, Team, User } from './types'
import { lastDays, streakOf, todayKey } from './streak'

export function userById(data: AppData, userId: string): User | null {
  return data.users.find((user) => user.id === userId) ?? null
}

export function teamById(data: AppData, teamId: string): Team | null {
  return data.teams.find((team) => team.id === teamId) ?? null
}

export function teamsForUser(data: AppData, userId: string | null): Team[] {
  if (!userId) return []
  const ids = new Set(data.memberships.filter((m) => m.userId === userId).map((m) => m.teamId))
  return data.teams.filter((team) => ids.has(team.id))
}

export function membersOf(data: AppData, teamId: string): User[] {
  const ids = data.memberships.filter((m) => m.teamId === teamId).map((m) => m.userId)
  return ids.map((id) => userById(data, id)).filter((user): user is User => user !== null)
}

export function checkInsOf(data: AppData, teamId: string): CheckIn[] {
  return data.checkIns
    .filter((checkIn) => checkIn.teamId === teamId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function todaysCheckIn(data: AppData, teamId: string, userId: string): CheckIn | null {
  const today = todayKey()
  return data.checkIns.find((c) => c.teamId === teamId && c.userId === userId && c.day === today) ?? null
}

export function memberStreak(data: AppData, userId: string): number {
  return streakOf(data.checkIns.filter((c) => c.userId === userId).map((c) => c.day))
}

/** Days in a row on which at least one member posted a check-in. */
export function teamStreak(data: AppData, teamId: string): number {
  return streakOf(data.checkIns.filter((c) => c.teamId === teamId).map((c) => c.day))
}

export function pagesInLastWeek(data: AppData, userId: string): number {
  const window = new Set(lastDays(7))
  return data.checkIns
    .filter((c) => c.userId === userId && window.has(c.day))
    .reduce((total, c) => total + c.pages, 0)
}

/** Seven booleans, oldest first: did the reader check in that day? */
export function recentDays(data: AppData, userId: string, count = 7): { day: string; done: boolean }[] {
  const done = new Set(data.checkIns.filter((c) => c.userId === userId).map((c) => c.day))
  return lastDays(count).map((day) => ({ day, done: done.has(day) }))
}

export function checkedInTodayCount(data: AppData, teamId: string): number {
  const today = todayKey()
  return new Set(
    data.checkIns.filter((c) => c.teamId === teamId && c.day === today).map((c) => c.userId),
  ).size
}
