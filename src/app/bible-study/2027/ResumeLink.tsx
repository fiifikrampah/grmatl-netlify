'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Arrow from './Arrow'

export const RESUME_KEY = 'grm-peace-study-2027:last'
export type ResumePoint = { href: string; label: string; title?: string; where?: string }

/** "Continue where you stopped", from the last lesson opened on this device. */
export default function ResumeLink() {
  const [point, setPoint] = useState<ResumePoint | null>(null)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RESUME_KEY) ?? 'null') as ResumePoint | null
      if (saved?.href?.startsWith('/bible-study/2027/') && saved.label) setPoint(saved)
    } catch { /* storage unavailable: no resume link */ }
  }, [])
  if (!point) return null
  // older saved points only have the combined label: "Quarter 1 · January · Week 2: Title"
  const split = point.label.match(/^(.*?Week \d+): (.+)$/)
  const title = point.title || (split ? split[2] : point.label)
  const where = point.where || (split ? split[1] : '')
  return (
    <Link href={point.href} className="ps-resume">
      <span className="ps-resume-text">
        <span className="ps-resume-k">Continue where you stopped</span>
        <span className="ps-resume-t">{title}</span>
        {where && <span className="ps-resume-w">{where}</span>}
      </span>
      <span className="ps-resume-go" aria-hidden="true"><Arrow /></span>
    </Link>
  )
}
