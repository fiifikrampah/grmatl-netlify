'use client'

import { useEffect, useState } from 'react'

export type Tick = { id: string; label: string }

/** Edge ticks for the sections of one page (wide screens). The section in view is drawn out. */
export default function SectionTicks({ ticks }: { ticks: Tick[] }) {
  const [on, setOn] = useState('')
  useEffect(() => {
    const els = ticks.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el)
    let frame = 0
    const update = () => {
      frame = 0
      let current = ''
      for (const el of els) { if (el.getBoundingClientRect().top <= 140) current = el.id; else break }
      setOn(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [ticks])
  if (ticks.length < 2) return null
  return (
    <nav className="ps-ticks" aria-label="On this page">
      <ul>
        {ticks.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`} className={on === t.id ? 'is-on' : undefined} aria-current={on === t.id ? 'location' : undefined}><span>{t.label}</span></a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
