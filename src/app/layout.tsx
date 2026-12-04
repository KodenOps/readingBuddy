import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Providers } from '../components/Providers'
import { themeScript } from '../lib/theme-script'

import './globals.css'

export const metadata: Metadata = {
  title: 'readingBuddy — read together, show up daily',
  description:
    'A book club that runs on daily check-ins. Log your pages, keep your streak, and talk about the book with the people reading beside you.',
  icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f6fd' },
    { media: '(prefers-color-scheme: dark)', color: '#060b16' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
