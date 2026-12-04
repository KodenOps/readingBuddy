import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import './globals.css'

export const metadata: Metadata = {
  title: 'Your Company',
  description: 'The operating system for modern teams. Plan, build and ship from one calm workspace.',
  icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0908',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
