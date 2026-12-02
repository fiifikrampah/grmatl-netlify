'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RESUME_KEY } from './ResumeLink'
import Arrow from './Arrow'

export type TocWeek = { id: string; n: number; title: string }
export type TocMonth = { id: string; name: string; theme: string; weeks: TocWeek[]; fifthId: string }
export type Toc = { introduction: string; character: string; characterName: string; months: TocMonth[]; conclusion: string }

type Props = { slug: string; number: number; title: string; toc: Toc; children: React.ReactNode }

/** Running head, contents tree and contents drawer for one quarter's study guide.
 *  Tracks the lesson in view: updates the running head, the active contents entry, the URL hash and the resume point. */
export default function StudyShell({ slug, number, title, toc, children }: Props) {
  const [here, setHere] = useState<{ id: string; label: string; group: string; title: string; where: string }>({ id: '', label: '', group: '', title: '', where: '' })
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const marks = Array.from(document.querySelectorAll<HTMLElement>('[data-loc]'))
    let frame = 0
    const update = () => {
      frame = 0
      const line = 132
      let current: HTMLElement | undefined
      for (const el of marks) { if (el.getBoundingClientRect().top <= line) current = el; else break }
      const next = current
        ? { id: current.id, label: current.dataset.loc ?? '', group: current.dataset.group ?? current.id, title: current.dataset.title ?? '', where: current.dataset.where ?? '' }
        : { id: '', label: '', group: '', title: '', where: '' }
      setHere((prev) => (prev.id === next.id ? prev : next))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [])

  // keep the address and the resume point on the lesson in view
  useEffect(() => {
    if (!here.id) return
    const hash = `#${here.id}`
    if (window.location.hash !== hash) history.replaceState(null, '', hash)
    if (/-week-\d$/.test(here.id)) {
      try { localStorage.setItem(RESUME_KEY, JSON.stringify({ href: `/bible-study/2027/${slug}${hash}`, label: `Quarter ${number} · ${here.label}`, title: here.title, where: `Quarter ${number} · ${here.where}` })) } catch { /* ignore */ }
    }
    document.querySelector('.ps-rail [aria-current="location"]')?.scrollIntoView({ block: 'nearest' })
  }, [here, slug, number])

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    drawerRef.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    document.documentElement.classList.add('ps-locked')
    return () => { document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('ps-locked') }
  }, [open, close])

  const cur = (id: string) => (here.id === id ? { 'aria-current': 'location' as const } : {})
  const inGroup = (id: string) => here.group === id
  const contents = (
    <nav aria-label={`Quarter ${number} contents`} className="ps-toc" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) close(false) }}>
      <Link href="/bible-study/2027" className="ps-toc-all"><Arrow back />All quarters</Link>
      <ul>
        <li><a href="#introduction" className="ps-toc-part" {...cur(toc.introduction)}>Quarter Introduction</a></li>
        <li><a href="#character" className="ps-toc-part" {...cur(toc.character)}>Meet {toc.characterName}</a></li>
        {toc.months.map((m) => (
          <li key={m.id} className={`ps-toc-month${inGroup(m.id) ? ' is-in' : ''}`}>
            <a href={`#${m.id}`} className="ps-toc-mtitle" {...cur(m.id)}>{m.name} <span>{m.theme}</span></a>
            <ul>
              {m.weeks.map((w) => (
                <li key={w.id}><a href={`#${w.id}`} {...cur(w.id)}><span className="ps-toc-n">{w.n}</span><span>{w.title}</span></a></li>
              ))}
              <li><a href={`#${m.fifthId}`} {...cur(m.fifthId)}><span className="ps-toc-n">5</span><span>Optional fifth week</span></a></li>
            </ul>
          </li>
        ))}
        <li><a href="#conclusion" className="ps-toc-part" {...cur(toc.conclusion)}>Quarter Conclusion</a></li>
      </ul>
    </nav>
  )

  return (
    <div className="ps-guide">
      <header className="ps-head">
        <Image src="/images/branding/logo.png" alt="Great Redemption Ministries" width={1234} height={1077} className="ps-logo ps-head-logo" priority />
        <div className="ps-head-title">
          <Link href="/bible-study/2027" className="ps-head-series">2027 Bible Study</Link>
          <span className="ps-head-q">Quarter {number} · {title}</span>
        </div>
        <p className="ps-head-here" aria-live="polite"><span key={here.id || 'top'}>{here.label}</span></p>
        <button ref={toggleRef} type="button" className="ps-head-toggle" aria-expanded={open} aria-controls="ps-drawer" onClick={() => setOpen((v) => !v)}>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" /></svg>
          Contents
        </button>
      </header>
      <div className="ps-frame">
        <aside className="ps-rail" aria-label="Study contents">{contents}</aside>
        {children}
      </div>
      <div className={`ps-drawer-scrim${open ? ' is-open' : ''}`} onClick={() => close()} aria-hidden="true" />
      <div id="ps-drawer" ref={drawerRef} className={`ps-drawer${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Study contents" hidden={!open}>
        <div className="ps-drawer-top">
          <span>Quarter {number} · {title}</span>
          <button type="button" onClick={() => close()} className="ps-drawer-close">Close</button>
        </div>
        {contents}
      </div>
    </div>
  )
}
