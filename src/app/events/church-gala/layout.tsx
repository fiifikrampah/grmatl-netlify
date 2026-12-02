import type { Metadata } from 'next'
import localFont from 'next/font/local'

const galaTitle = localFont({
  src: '../../fonts/cinzel/Cinzel.woff2',
  weight: '500 600',
  variable: '--font-gala-title',
  display: 'swap',
})

const galaDisplay = localFont({
  src: [
    { path: '../../fonts/cormorant-garamond/CormorantGaramond.woff2', weight: '500 600', style: 'normal' },
    { path: '../../fonts/cormorant-garamond/CormorantGaramond-Italic.woff2', weight: '500 600', style: 'italic' },
  ],
  variable: '--font-gala-display',
  display: 'swap',
})

const title = 'Church Gala 2026 | Great Redemption Ministries'
const description = 'Register for our church gala on Saturday, November 28, 2026. Celebrate God’s faithfulness and the beauty of our nations with food, fellowship, and celebration.'
const flyer = '/images/events/flyers/church-gala-2026-teaser.webp'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/church-gala' },
  openGraph: {
    title,
    description,
    url: '/church-gala',
    images: [{ url: flyer, width: 1024, height: 1536, alt: 'Church Gala 2026 — Saturday, November 28, 2026' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [flyer] },
}

export default function ChurchGalaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${galaTitle.variable} ${galaDisplay.variable}`}>{children}</div>
}
