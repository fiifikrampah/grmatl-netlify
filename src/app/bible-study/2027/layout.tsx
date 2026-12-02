import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './study.css'

// Self-hosted (latin subsets of the Google variable fonts) so the build never depends on fetching fonts.
const cinzel = localFont({ src: [{ path: './fonts/cinzel-latin.woff2', weight: '400 900', style: 'normal' }], variable: '--font-cinzel', display: 'swap' })
const cormorant = localFont({ src: [{ path: './fonts/cormorant-italic-latin.woff2', weight: '300 700', style: 'italic' }], variable: '--font-cormorant', display: 'swap' })
const sourceSerif = localFont({
  src: [
    { path: './fonts/source-serif-4-latin.woff2', weight: '200 900', style: 'normal' },
    { path: './fonts/source-serif-4-italic-latin.woff2', weight: '200 900', style: 'italic' },
  ],
  variable: '--font-source-serif', display: 'swap',
})

// Hidden pages: shared by direct link only, never indexed or followed.
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
}

export const viewport: Viewport = { themeColor: '#0d2326' }

export default function StudyLayout({ children }: { children: React.ReactNode }) {
  return <div className={`peace-study ${cinzel.variable} ${cormorant.variable} ${sourceSerif.variable}`}>{children}</div>
}
