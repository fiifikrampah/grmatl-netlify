'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Arrow from './Arrow'

export const RESUME_KEY = 'grm-peace-study-2027:last'
export type ResumePoint = { href: string; label: string; title?: string; where?: string }

/** Hero actions: "Continue" from the last lesson opened on this device, otherwise start at Quarter 1. */
export default function ResumeLink() {
  const [point, setPoint] = useState<ResumePoint | null>(null)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RESUME_KEY) ?? 'null') as ResumePoint | null
      if (saved?.href?.startsWith('/bible-study/2027/') && saved.label) setPoint(saved)
    } catch { /* storage unavailable: no resume link */ }
  }, [])
  // older saved points only have the combined label: "Quarter 1 · January · Week 2: Title"
  const split = point?.label.match(/^(.*?Week \d+): (.+)$/)
  const title = point && (point.title || (split ? split[2] : point.label))
  const where = point && (point.where || (split ? split[1] : ''))
  return (
    <div className="ps-actions-wrap">
      <div className="ps-actions">
        {point
          ? <Link href={point.href} className="ps-btn is-solid">Continue reading<Arrow /></Link>
          : <Link href="/bible-study/2027/q1" className="ps-btn is-solid">Start with Quarter 1<Arrow /></Link>}
        <a href="#quarters" className="ps-btn">See the four quarters</a>
      </div>
      {point && <p className="ps-resume-note">Last opened: <Link href={point.href}>{title}</Link>{where && <span> · {where}</span>}</p>}
    </div>
  )
}
