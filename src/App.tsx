'use client'

import { Cta } from './sections/Cta'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Nav } from './sections/Nav'
import { Steps } from './sections/Steps'

// The marketing page is a stack of independent sections. Remove or reorder
// freely; copy for each lives in src/content.ts.
export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Steps />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
