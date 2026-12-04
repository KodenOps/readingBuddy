import { shiftDay, todayKey } from './streak'
import type { AppData, CheckIn, Membership, Reply, Team, User } from './types'

export const DEMO_INVITE = 'BLUESHELF'

function iso(day: string, hour: number, minute = 0): string {
  const [year, month, date] = day.split('-').map(Number)
  return new Date(year, month - 1, date, hour, minute).toISOString()
}

function reader(id: string, name: string, nickname: string, emoji: string, color: string): User {
  return {
    id,
    name,
    nickname,
    email: `${nickname.toLowerCase()}@blueshelf.club`,
    avatar: { emoji, color },
    password: null,
    createdAt: iso(shiftDay(todayKey(), -30), 9),
    demo: true,
  }
}

type Draft = {
  id: string
  userId: string
  dayOffset: number
  book: string
  author: string
  pages: number
  summary: string
  highlight: string
  hour: number
  up?: string[]
  down?: string[]
  replies?: { userId: string; body: string; minutesLater: number }[]
}

const drafts: Draft[] = [
  {
    id: 'ci-01',
    userId: 'u-mara',
    dayOffset: -4,
    book: 'Piranesi',
    author: 'Susanna Clarke',
    pages: 34,
    summary: 'The Halls keep getting bigger the longer I look. Today I noticed the statues are numbered, which means someone built them, or is counting them, or both.',
    highlight: 'The Beauty of the House is immeasurable; its Kindness infinite.',
    hour: 21,
    up: ['u-theo', 'u-ada'],
    replies: [
      { userId: 'u-theo', body: 'The numbering detail is the first crack in the whole book — I only caught it on a reread.', minutesLater: 24 },
      { userId: 'u-mara', body: 'Now I am rereading every description twice looking for a second count.', minutesLater: 41 },
    ],
  },
  {
    id: 'ci-02',
    userId: 'u-ada',
    dayOffset: -4,
    book: 'Circe',
    author: 'Madeline Miller',
    pages: 52,
    summary: 'Exile as a kind of apprenticeship. Circe keeps getting handed solitude and keeps turning it into practice, which is the most generous reading of loneliness I have met in a while.',
    highlight: 'I thought: I cannot bear this world a moment longer. Then, child, make another.',
    hour: 22,
    up: ['u-mara'],
    replies: [{ userId: 'u-theo', body: 'That line is the whole book in one sentence. Posting it above my desk.', minutesLater: 96 }],
  },
  {
    id: 'ci-03',
    userId: 'u-theo',
    dayOffset: -3,
    book: 'The Overstory',
    author: 'Richard Powers',
    pages: 41,
    summary: 'The opening family sections are doing something odd: each one is a century of patience compressed into a dozen pages. I read slower without meaning to.',
    highlight: 'The best arguments in the world will not change a person. The only thing that can is a story.',
    hour: 8,
    up: ['u-mara', 'u-ada'],
    replies: [{ userId: 'u-ada', body: 'Slow is right. I read the chestnut chapter three times and still cannot summarise it.', minutesLater: 52 }],
  },
  {
    id: 'ci-04',
    userId: 'u-mara',
    dayOffset: -3,
    book: 'Piranesi',
    author: 'Susanna Clarke',
    pages: 22,
    summary: 'Finished it. The last forty pages re-read the whole book backwards without ever explaining too much. I sat with the lights off for a while.',
    highlight: 'The World is very big and there is no end to it.',
    hour: 21,
    up: ['u-ada'],
  },
  {
    id: 'ci-05',
    userId: 'u-ada',
    dayOffset: -2,
    book: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    pages: 63,
    summary: 'The game-building sections are more intimate than the romance, somehow. Two people solving the same bug is a love language.',
    highlight: 'What is a game? It is tomorrow, and tomorrow, and tomorrow.',
    hour: 20,
    up: ['u-mara', 'u-theo'],
    replies: [{ userId: 'u-mara', body: 'The chapter about the unplayable game is still rattling around in my head.', minutesLater: 33 }],
  },
  {
    id: 'ci-06',
    userId: 'u-theo',
    dayOffset: -2,
    book: 'The Overstory',
    author: 'Richard Powers',
    pages: 30,
    summary: 'Noticed how little dialogue there is and how little I miss it. The trees are doing the talking and I am just a very attentive bystander.',
    highlight: 'This is not our world with trees in it. It is a world of trees, where humans have just arrived.',
    hour: 22,
    up: ['u-ada'],
  },
  {
    id: 'ci-07',
    userId: 'u-mara',
    dayOffset: -1,
    book: 'The Left Hand of Darkness',
    author: 'Ursula K. Le Guin',
    pages: 48,
    summary: 'The journey across the ice is the least plot-heavy and the most gripping part. Two people who cannot understand each other walking anyway.',
    highlight: 'It is good to have an end to journey towards; but it is the journey that matters, in the end.',
    hour: 21,
    up: ['u-theo', 'u-ada'],
    replies: [
      { userId: 'u-ada', body: 'The trek is the part I remember when someone asks what the book is about, even though it is somehow the least of it.', minutesLater: 18 },
    ],
  },
  {
    id: 'ci-08',
    userId: 'u-ada',
    dayOffset: -1,
    book: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    pages: 25,
    summary: 'A short reading day, but the scene where they play the unfinished game together is worth more than the pages around it.',
    highlight: '',
    hour: 23,
    up: ['u-mara'],
  },
  {
    id: 'ci-09',
    userId: 'u-theo',
    dayOffset: -1,
    book: 'The Left Hand of Darkness',
    author: 'Ursula K. Le Guin',
    pages: 18,
    summary: 'Only a chapter today; the flu took the rest of the evening. Still counted it, because the rule here is showing up, not finishing.',
    highlight: '',
    hour: 19,
    down: ['u-ada'],
  },
  {
    id: 'ci-10',
    userId: 'u-theo',
    dayOffset: 0,
    book: 'The Left Hand of Darkness',
    author: 'Ursula K. Le Guin',
    pages: 37,
    summary: 'The ice crossing is finished and the whole book has quietly changed shape. It is less about a planet now and more about being trusted by one person.',
    highlight: 'The king was pregnant.',
    hour: 8,
    up: ['u-mara'],
    replies: [{ userId: 'u-mara', body: 'That two-word paragraph is the best joke and the best thesis in the book.', minutesLater: 47 }],
  },
  {
    id: 'ci-11',
    userId: 'u-mara',
    dayOffset: 0,
    book: 'Sea of Tranquility',
    author: 'Emily St. John Mandel',
    pages: 26,
    summary: 'Started a new one at breakfast. The violin in the forest scene is doing so much work and I cannot tell yet whether it is a mystery or a mood.',
    highlight: '',
    hour: 9,
    up: ['u-theo', 'u-ada'],
  },
]

export function seedData(): AppData {
  const today = todayKey()
  const mara = reader('u-mara', 'Mara Ellis', 'Mara', '🌙', '#1d63e8')
  const theo = reader('u-theo', 'Theo Lin', 'Theo', '🦉', '#0ea5e9')
  const ada = reader('u-ada', 'Ada Okafor', 'Ada', '🐋', '#4338ca')

  const team: Team = {
    id: 'team-blue-shelf',
    name: 'The Blue Shelf',
    ownerId: mara.id,
    inviteCode: DEMO_INVITE,
    createdAt: iso(shiftDay(today, -30), 9),
  }

  const memberships: Membership[] = [mara, theo, ada].map((user) => ({
    teamId: team.id,
    userId: user.id,
    role: user.id === mara.id ? 'owner' : 'member',
    joinedAt: user.createdAt,
  }))

  const checkIns: CheckIn[] = drafts.map((draft) => {
    const day = shiftDay(today, draft.dayOffset)
    const createdAt = iso(day, draft.hour)
    const replies: Reply[] = (draft.replies ?? []).map((reply, index) => ({
      id: `${draft.id}-r${index + 1}`,
      userId: reply.userId,
      body: reply.body,
      createdAt: new Date(new Date(createdAt).getTime() + reply.minutesLater * 60_000).toISOString(),
    }))
    return {
      id: draft.id,
      teamId: team.id,
      userId: draft.userId,
      book: draft.book,
      author: draft.author,
      pages: draft.pages,
      summary: draft.summary,
      highlight: draft.highlight,
      day,
      createdAt,
      reactions: [
        ...(draft.up ?? []).map((userId) => ({ userId, value: 'up' as const })),
        ...(draft.down ?? []).map((userId) => ({ userId, value: 'down' as const })),
      ],
      replies,
    }
  })

  return {
    version: 1,
    users: [mara, theo, ada],
    teams: [team],
    memberships,
    checkIns,
    sessionUserId: null,
    activeTeamId: team.id,
  }
}
