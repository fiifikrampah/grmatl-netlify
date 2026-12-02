'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Arrow from './Arrow'

export type CalendarMonth = {
  index: number; name: string; theme: string; slug: string; quarter: number; id: string; image: string
  weeks: { id: string; n: number; title: string }[]
}

type Pick = { month: CalendarMonth; week?: { id: string; n: number; title: string }; fifth: boolean; before: boolean }

/** The lesson for today's date: week n = day 1–7, 8–14, 15–21, 22–28, then the optional fifth week. */
function pick(months: CalendarMonth[], now: Date): Pick | null {
  const year = now.getFullYear()
  if (year < 2027) return { month: months[0], week: months[0].weeks[0], fifth: false, before: true }
  if (year > 2027) return null
  const month = months[now.getMonth()]
  const n = Math.ceil(now.getDate() / 7)
  return n > 4 ? { month, fifth: true, before: false } : { month, week: month.weeks[n - 1], fifth: false, before: false }
}

export default function ThisWeek({ months }: { months: CalendarMonth[] }) {
  const [p, setP] = useState<Pick | null>(null)
  useEffect(() => { setP(pick(months, new Date())) }, [months])
  if (!p) return null
  const { month, week, fifth, before } = p
  const href = `/bible-study/2027/${month.slug}#${fifth ? `${month.id}-fifth-week` : week!.id}`
  return (
    <section className="ps-now" aria-label={before ? 'Where the study begins' : 'This week'}>
      <Image src={month.image} alt="" width={1920} height={1080} sizes="(max-width: 700px) 100vw, 360px" className="ps-now-img" />
      <div className="ps-now-body">
        <p className="ps-now-when">{before ? 'Begins January 2027' : `This week · ${month.name}${fifth ? '' : `, Week ${week!.n}`}`}</p>
        <h2 className="ps-now-title">{fifth ? 'Optional fifth week' : week!.title}</h2>
        <p className="ps-now-meta">Quarter {month.quarter} · Our month of {month.theme}</p>
        <Link href={href} className="ps-open">{before ? 'Start with Week 1' : 'Open this lesson'}<Arrow /></Link>
      </div>
    </section>
  )
}
