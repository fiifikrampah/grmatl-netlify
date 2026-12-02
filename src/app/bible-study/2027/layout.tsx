import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './study.css'

// Self-hosted (latin subset of the Google variable font, used for Scripture and prayer) so the build never depends on fetching fonts.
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

export const viewport: Viewport = { themeColor: '#fbfbfa' }

export default function StudyLayout({ children }: { children: React.ReactNode }) {
  return <div className={`peace-study ${sourceSerif.variable}`}>{children}</div>
}
