export type Avatar = { emoji: string; color: string }

export type User = {
  id: string
  name: string
  nickname: string
  email: string
  avatar: Avatar
  /** Null for seeded demo readers, who never sign in. */
  password: { salt: string; hash: string } | null
  createdAt: string
  demo?: boolean
}

export type Team = {
  id: string
  name: string
  ownerId: string
  inviteCode: string
  createdAt: string
}

export type Membership = {
  teamId: string
  userId: string
  role: 'owner' | 'member'
  joinedAt: string
}

export type ReactionValue = 'up' | 'down'

export type Reply = {
  id: string
  userId: string
  body: string
  createdAt: string
}

export type CheckIn = {
  id: string
  teamId: string
  userId: string
  book: string
  author: string
  pages: number
  /** What stood out: the reader's summary of the pages they read. */
  summary: string
  /** Optional line worth keeping. */
  highlight: string
  /** Local day key, YYYY-MM-DD. One check-in per reader per day per team. */
  day: string
  createdAt: string
  reactions: { userId: string; value: ReactionValue }[]
  replies: Reply[]
}

export type AppData = {
  version: 1
  users: User[]
  teams: Team[]
  memberships: Membership[]
  checkIns: CheckIn[]
  sessionUserId: string | null
  activeTeamId: string | null
}

export const AVATAR_EMOJI = [
  '📘',
  '🦉',
  '🐋',
  '🌙',
  '🍵',
  '🪐',
  '🧭',
  '🪶',
  '🌊',
  '🐢',
  '✨',
  '📎',
  '☕',
  '🌿',
  '🔭',
  '🎧',
]

/** Six blues and two neutrals: the whole palette the avatar builder offers. */
export const AVATAR_COLORS = ['#1d63e8', '#3b82f6', '#0ea5e9', '#4338ca', '#0891b2', '#1e3a8a', '#475569', '#0f766e']
