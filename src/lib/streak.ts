// Day maths for streaks. Everything works on local YYYY-MM-DD keys so a
// check-in at 11pm and one at 1am land on the days the reader experienced.

export function dayKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function shiftDay(key: string, delta: number): string {
  const [year, month, day] = key.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  date.setDate(date.getDate() + delta)
  return dayKey(date)
}

export function todayKey(now = new Date()): string {
  return dayKey(now)
}

/**
 * Consecutive days with a check-in, counting back from today. A run that ends
 * yesterday still counts while today's check-in is still missing, so the
 * streak is not reset at midnight before the reader has a chance to read.
 */
export function streakOf(days: Iterable<string>, today = new Date()): number {
  const set = new Set(days)
  let cursor = todayKey(today)
  if (!set.has(cursor)) {
    cursor = shiftDay(cursor, -1)
    if (!set.has(cursor)) return 0
  }
  let count = 0
  while (set.has(cursor)) {
    count += 1
    cursor = shiftDay(cursor, -1)
  }
  return count
}

export function lastDays(count: number, today = new Date()): string[] {
  const base = todayKey(today)
  return Array.from({ length: count }, (_, index) => shiftDay(base, index - (count - 1)))
}

export function shortDay(key: string): string {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString(undefined, { weekday: 'short' })
}

export function longDay(key: string): string {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })
}

export function timeLabel(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export function relativeTime(iso: string, now = new Date()): string {
  const then = new Date(iso).getTime()
  const minutes = Math.max(0, Math.round((now.getTime() - then) / 60000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days}d ago`
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
