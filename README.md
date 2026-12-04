# readingBuddy

A book club platform where a team reads the same books and keeps a daily
streak together. Each day a reader posts a check-in — the book, the pages, and
what stood out — and it lands in the club feed as a chat bubble. Members reply
in the thread and react with a thumbs-up or thumbs-down. Built with Next.js
(App Router) and Tailwind CSS v4, in a blue palette with light and dark themes.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm test           # Node's built-in test runner (Node 24)
```

## What is in it

- `/` — marketing page for the platform (hero, features, how it works, email CTA).
- `/signup` — account creation with name, email and password.
- `/login` — sign in with email and password.
- `/app` — the club feed: streak and page stats, today's check-in form, every
  check-in as a bubble with replies and reactions.
- `/app/team` — members and streaks, invite link and code, create or join a club.
- `/app/profile` — nickname, emoji/colour avatar builder, password change,
  light/dark/system theme, sign out.
- `/join/[code]` — invite landing page that adds the signed-in reader to the club.

## Edit it

- `src/content.ts` holds the marketing copy. Start there.
- `src/sections/*` are the marketing sections; `src/App.tsx` stacks them.
- `src/app/app/*` are the signed-in screens; `src/components/app/*` hold the
  shell, check-in composer and feed bubble.
- `src/lib/store.tsx` is the client data store (accounts, clubs, check-ins,
  replies, reactions) with the actions every screen calls.
- `src/lib/selectors.ts` and `src/lib/streak.ts` derive streaks, week pages and
  day keys; `src/lib/seed.ts` seeds The Blue Shelf, a demo club with readers and
  check-ins.
- `src/app/globals.css` holds the Tailwind import and the design tokens. Both
  themes share token names and differ only in the `:root` /
  `html[data-theme='dark']` blocks, so components never branch on theme.
- `src/app/api/*` are the route handlers. `/api/subscribe` backs the marketing
  email form and is not wired to a provider yet.

## Data

This build keeps accounts and club data in the browser's `localStorage`; the
store loads it after mount, seeds the demo club on first visit and persists on
every change. Passwords are salted and hashed with SHA-256 via Web Crypto, but
because everything lives in the client there is no server-side session yet —
wire `src/lib/store.tsx` to a database and real sessions before using this with
accounts you care about. The demo club's invite code is `BLUESHELF`.
