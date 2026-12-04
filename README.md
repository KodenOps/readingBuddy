# SaaS landing page

A dark, animated marketing page for a software product: hero with a live
product mock, logo cloud, feature bento, how it works, a tabbed showcase,
metrics, testimonials, pricing with a billing toggle, FAQ, email capture and
footer. Built with Next.js (App Router) and Tailwind CSS v4. Every section is
its own component and all copy lives in one file.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm test           # Node's built-in test runner (Node 24)
```

## Edit it

- `src/content.ts` holds every string, price and link. Start there.
- `src/sections/*` are the page sections. `src/App.tsx` stacks them; delete or
  reorder lines there to remove or move a section.
- `src/app/page.tsx` renders the page, `src/app/layout.tsx` holds the metadata,
  fonts and global stylesheet link.
- `src/app/globals.css` holds the Tailwind import and the design tokens
  (colours, radii, fonts, keyframes). Everything rounded is a squircle via
  `corner-shape`; true circles use `.round`. Bordered surfaces use the `depth`
  utility instead of a border: an inset edge plus a top highlight, the same
  treatment as the Freebuff desktop app. The element must be positioned;
  recolour the edge with `--depth-edge`.
- `src/app/api/*` are the server route handlers. `/api/subscribe` receives the
  email form; connect it to your provider or a database table.
