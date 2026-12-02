import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { monthImage, overview, plainText, scriptureRef, studyQuarters } from '@/lib/peace-study-2027'
import ResumeLink from './ResumeLink'
import Arrow from './Arrow'
import ThisWeek, { type CalendarMonth } from './ThisWeek'

export const metadata: Metadata = {
  title: '2027 Bible Study · Year of Peace | Great Redemption Ministries',
  description: 'The 2027 Year of Peace quarterly Bible study.',
}

const calendar: CalendarMonth[] = studyQuarters.flatMap((quarter) => quarter.data.months.map((month, i) => ({
  index: (quarter.number - 1) * 3 + i, name: month.name, theme: month.theme, slug: quarter.slug, quarter: quarter.number,
  quarterTitle: quarter.title, character: quarter.character, id: month.id, image: monthImage(quarter.number, month),
  title: month.studyTitle.split(':')[0].trim(), summary: plainText(month.focus), scripture: scriptureRef(month.scripture),
  weeks: month.weeks.map((w) => ({ id: w.id, n: w.n, title: w.title })),
})))

const quarterTitleFirstLines: Record<number, string> = {
  1: 'Peace',
  2: 'Peace in',
  3: 'A Heart at Rest, a',
  4: 'The Prince',
}

export default function BibleStudyHome() {
  return (
    <div className="ps-page">
      <header className="ps-top">
        <Image src="/images/branding/logo.png" alt="Great Redemption Ministries" width={1234} height={1077} className="ps-top-logo" priority />
      </header>

      <main className="ps-wrap">
        <section className="ps-hero" aria-labelledby="ps-hero-h">
          <div>
            <p className="ps-crumb"><b>Great Redemption Ministries</b><span>2027 Bible Study</span></p>
            <h1 id="ps-hero-h">A year of peace.</h1>
            <ResumeLink />
          </div>
          <p className="ps-hero-text">
            <strong>Four quarters, twelve months, forty-eight lessons.</strong>{' '}
            Peace with God, peace in the storm, peace in our hearts and with one another, all leading to the Prince of Peace.
            Each week has its Scripture, teaching points, questions and prayer, ready for leaders to prepare and teach.
          </p>
        </section>

        <ThisWeek months={calendar} />

        <section id="quarters" className="ps-index" aria-labelledby="ps-index-h">
          <p className="ps-eyebrow">The year</p>
          <h2 id="ps-index-h">Four quarters.</h2>
          <p className="ps-index-sub">Each quarter follows one life through three monthly themes, four lessons a month.</p>
          <ol className="ps-quarters">
            {studyQuarters.map((q) => (
              <li key={q.slug}>
                <Link href={`/bible-study/2027/${q.slug}`} className="ps-quarter" data-quarter={q.number}>
                  <span className="ps-quarter-mark" aria-hidden="true">Q{q.number}</span>
                  <span className="sr-only">Quarter {q.number}</span>
                  <span className="ps-quarter-top">{q.months}</span>
                  <span className="ps-quarter-title">{q.title.startsWith(`${quarterTitleFirstLines[q.number]} `) ? <>{quarterTitleFirstLines[q.number]}<br />{q.title.slice(quarterTitleFirstLines[q.number].length + 1)}</> : q.title}</span>
                  <span className="ps-quarter-foot">
                    <span>With {q.character}</span>
                    <span className="ps-feature-go">Open quarter<Arrow /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <div className="ps-newline">
          <p>New to the study? Start with the <Link href="/bible-study/2027/q1/introduction">Quarter 1 introduction</Link>.</p>
        </div>
      </main>

      <footer className="ps-foot">
        <div className="ps-wrap">
          <p className="ps-foot-name">Great Redemption Ministries · 2027 Year of Peace</p>
          <p className="ps-copyright">{overview.copyright}</p>
        </div>
      </footer>
    </div>
  )
}
