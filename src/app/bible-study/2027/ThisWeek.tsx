'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Arrow from './Arrow'

export type CalendarMonth = {
  index: number; name: string; theme: string; slug: string; quarter: number; quarterTitle: string; character: string
  id: string; image: string; title: string; summary: string; scripture: string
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

/** Featured card: the lesson for this week (or Week 1, before the year begins). */
export default function ThisWeek({ months }: { months: CalendarMonth[] }) {
  const [p, setP] = useState<Pick | null>(null)
  useEffect(() => { setP(pick(months, new Date())) }, [months])
  if (!p) return <div className="ps-feature is-empty" aria-hidden="true" />
  const { month, week, fifth, before } = p
  const href = `/bible-study/2027/${month.slug}/${fifth ? `${month.id}#fifth-week` : week!.id}`
  return (
    <Link href={href} className="ps-feature" aria-label={`${before ? 'Begins January 2027' : 'This week'}: ${fifth ? 'Optional fifth week' : week!.title}`}>
      <span className="ps-feature-art">
        {before
          ? <Image src="/images/bible-study/peace-banner.webp" alt="" width={2000} height={1125} priority sizes="(max-width: 860px) 100vw, 640px" />
          : <Image src={month.image} alt="" width={1920} height={1080} priority sizes="(max-width: 860px) 100vw, 640px" />}
      </span>
      <span className="ps-feature-body">
        <span className="ps-meta"><b>{before ? 'Begins January 2027' : 'This week'}</b><i>·</i>{month.name}{fifth ? '' : `, Week ${week!.n}`}<i>·</i>Quarter {month.quarter}</span>
        <span className="ps-feature-title">{fifth ? 'Optional fifth week' : week!.title}</span>
        <span className="ps-feature-sum">{month.summary}</span>
        <span className="ps-feature-foot">
          <span>With {month.character} · Our month of {month.theme}</span>
          <span className="ps-feature-go">{before ? 'Start with Week 1' : 'Read the lesson'}<Arrow /></span>
        </span>
      </span>
    </Link>
  )
}
