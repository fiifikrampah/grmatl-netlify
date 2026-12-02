import Image from 'next/image'
import Link from 'next/link'

export type Crumb = { href?: string; label: string }

/** Slim sticky bar for the guide pages: logo and where you are. */
export default function StudyBar({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <header className="ps-bar">
      <Image src="/images/branding/logo.png" alt="Great Redemption Ministries" width={1234} height={1077} className="ps-top-logo" priority />
      <nav className="ps-bar-crumb" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((c, i) => (
            <li key={c.label}>
              {c.href && i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </header>
  )
}
