// All copy lives here so the page can be re-themed without touching layout.
// Sections read from this file; remove a section by deleting it from App.tsx.

export const brand = {
  name: 'readingBuddy',
  tagline: 'Read together. Show up daily.',
}

export const nav = {
  links: [
    { label: 'How it works', href: '#how' },
    { label: 'What you get', href: '#features' },
    { label: 'Clubs', href: '#clubs' },
  ],
  signIn: { label: 'Sign in', href: '/login' },
  cta: { label: 'Start a club', href: '/signup' },
}

export const hero = {
  badge: 'Daily check-ins, shared streaks',
  title: ['Finish more books when', 'your club reads along'],
  highlight: 'club',
  description:
    'readingBuddy is a book club that runs on small daily check-ins. Log the pages you read and what stood out, keep your streak alive, and talk it through with the people reading beside you.',
  primary: { label: 'Start a club — it is free', href: '/signup' },
  secondary: { label: 'See how it works', href: '#how' },
  footnote: 'Email and password, nothing else. Invite as many readers as you like.',
}

export const features = {
  eyebrow: 'What you get',
  title: 'A club that fits into the day you actually have',
  description: 'No monthly meeting to schedule. One small check-in, every day, is the whole habit.',
  items: [
    {
      key: 'checkin',
      title: 'Daily check-ins, not book reports',
      description: 'Pages read, the book, and the one thing that stood out. Thirty seconds, and the day counts.',
      span: 2,
    },
    {
      key: 'streak',
      title: 'Streaks you keep together',
      description: 'Every check-in feeds your streak and your club’s. Miss a day and the whole shelf feels it.',
      span: 1,
    },
    {
      key: 'talk',
      title: 'A feed that talks back',
      description: 'Check-ins arrive as chat bubbles. Reply in the thread, or react with a thumbs-up or thumbs-down.',
      span: 1,
    },
    {
      key: 'invite',
      title: 'Clubs, invites and a face',
      description: 'Create a club, send one invite link, and pick the nickname and avatar your club will know you by.',
      span: 2,
    },
  ],
}

export const steps = {
  eyebrow: 'How it works',
  title: 'Three small things, every day',
  items: [
    {
      title: 'Start your club',
      description: 'Name it, invite your readers with a link, and pick the book you are reading first.',
    },
    {
      title: 'Check in daily',
      description: 'Log the pages and what stood out. Your streak grows; your club sees you showed up.',
    },
    {
      title: 'Keep the thread going',
      description: 'Reply to a check-in, leave a thumbs-up, and let the conversation carry the book.',
    },
  ],
}

export const cta = {
  title: 'Bring your book club somewhere it can actually keep up',
  description: 'One check-in a day, a streak to protect, and a club that reads with you.',
  placeholder: 'you@example.com',
  button: 'Get the daily reading guide',
  success: 'You are on the list. Check your inbox for the guide.',
}

export const footer = {
  blurb: 'A daily reading club for teams that would rather read together.',
  columns: [
    { title: 'Product', links: ['Check-ins', 'Streaks', 'Clubs', 'Invites'] },
    { title: 'Club', links: ['How it works', 'Reading guide', 'Community'] },
    { title: 'Legal', links: ['Privacy', 'Terms'] },
  ],
  legal: `© ${new Date().getFullYear()} readingBuddy`,
}
