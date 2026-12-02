import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getStudyQuarter, monthImage, overview, quarterPages, studyHref, studyQuarters,
  type StudyPart,
} from '@/lib/peace-study-2027'
import StudyBar from '../StudyBar'
import Arrow from '../Arrow'
import { LegacyHash } from '../StudyClient'
import NowBadge from '../NowBadge'
import Step from '../Step'

type PageProps = { params: Promise<{ quarter: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return studyQuarters.map(({ slug }) => ({ quarter: slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const quarter = getStudyQuarter((await params).quarter)
  return { title: quarter ? `Q${quarter.number}: ${quarter.title} · 2027 Bible Study | GRM` : 'Study not found | GRM' }
}

function PartCard({ href, eyebrow, title, text, part }: { href: string; eyebrow: string; title: string; text: string; part: StudyPart }) {
  return (
    <Link href={href} className="ps-wk is-part">
      <span className="ps-wk-n">{eyebrow}</span>
      <span className="ps-wk-title">{title}</span>
      <span className="ps-wk-sum">{text}</span>
      <span className="ps-wk-foot"><span>{part.sections.length} sections</span><span className="ps-feature-go">Read<Arrow /></span></span>
    </Link>
  )
}

export default async function QuarterOverview({ params }: PageProps) {
  const quarter = getStudyQuarter((await params).quarter)
  if (!quarter) notFound()
  const { data } = quarter
  const next = studyQuarters[studyQuarters.indexOf(quarter) + 1]
  const href = (page?: string) => studyHref(quarter, page)

  return (
    <div className="ps-page ps-guide">
      <LegacyHash base={href()} pages={quarterPages(quarter).map((p) => p.slug)} />
      <StudyBar crumbs={[{ href: '/bible-study/2027', label: '2027 Bible Study' }, { label: `Quarter ${quarter.number}` }]} />

      <main className="ps-article is-wide">
        <Link href="/bible-study/2027" className="ps-back"><Arrow back />All quarters</Link>
        <header className="ps-opener">
          <p className="ps-opener-meta">Quarter {quarter.number} · {quarter.months} 2027 · With {quarter.character}</p>
          <h1>{quarter.title}</h1>
          <p className="ps-opener-lead">{quarter.description}</p>
        </header>

        <section aria-labelledby="plan-h">
          <h2 id="plan-h" className="ps-step">Follow the quarter in order</h2>
          <ol className="ps-tl">
            <Step n={1} label="Start here">
              <PartCard href={href('introduction')} eyebrow="Introduction" title="Quarter introduction" text="An overview of the quarter: the themes, the focus and how the three months build." part={data.introduction} />
            </Step>
            <Step n={2} label="Then">
              <PartCard href={href('character')} eyebrow="Character study" title={`Meet ${data.character.name}`} text={`Who ${data.character.name} was, and what his life teaches us about peace.`} part={data.character} />
            </Step>
            {data.months.map((month, i) => (
              <Step key={month.id} n={3 + i} label={`Month ${i + 1} · ${month.name} 2027`}>
                <Link href={href(month.id)} className="ps-mcard is-row">
                  <span className="ps-mcard-art">
                    <Image src={monthImage(quarter.number, month)} alt="" width={1920} height={1080} sizes="(max-width: 640px) 100vw, 300px" />
                    <NowBadge month={(quarter.number - 1) * 3 + month.num - 1} />
                  </span>
                  <span className="ps-mcard-body">
                    <span className="ps-mcard-name">{month.name}</span>
                    <span className="ps-mcard-theme">Our month of {month.theme}</span>
                    <span className="ps-mcard-sum">{month.studyTitle}</span>
                    <span className="ps-wk-foot"><span>Weeks 1 to 4</span><span className="ps-feature-go">Open {month.name}<Arrow /></span></span>
                  </span>
                </Link>
              </Step>
            ))}
            <Step n={6} label="To finish the quarter" last>
              <PartCard href={href('conclusion')} eyebrow="Conclusion" title="Quarter conclusion" text="Look back on the quarter, with reflection questions, practical steps and closing prayer." part={data.conclusion} />
            </Step>
          </ol>
        </section>

        <footer className="ps-end">
          <div className="ps-end-links">
            <Link href="/bible-study/2027" className="ps-btn"><Arrow back />All quarters</Link>
            {next && <Link href={studyHref(next)} className="ps-btn is-solid">Quarter {next.number}: {next.title}<Arrow /></Link>}
          </div>
          <p className="ps-copyright">{overview.copyright}</p>
        </footer>
      </main>
    </div>
  )
}
