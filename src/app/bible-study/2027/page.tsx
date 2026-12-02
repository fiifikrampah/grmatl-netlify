import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { monthImage, overview, studyQuarters } from '@/lib/peace-study-2027'
import ResumeLink from './ResumeLink'
import Arrow from './Arrow'
import ThisWeek, { type CalendarMonth } from './ThisWeek'

export const metadata: Metadata = {
  title: '2027 Bible Study · Year of Peace | Great Redemption Ministries',
  description: 'The 2027 Year of Peace quarterly Bible study.',
}

const calendar: CalendarMonth[] = studyQuarters.flatMap((quarter) => quarter.data.months.map((month, i) => ({
  index: (quarter.number - 1) * 3 + i, name: month.name, theme: month.theme, slug: quarter.slug, quarter: quarter.number,
  id: month.id, image: monthImage(quarter.number, month), weeks: month.weeks.map((w) => ({ id: w.id, n: w.n, title: w.title })),
})))

export default function BibleStudyHome() {
  return (
    <div className="ps-hub">
      <header className="ps-hub-head">
        <div className="ps-hub-inner">
          <Image src="/images/branding/logo.png" alt="Great Redemption Ministries" width={1234} height={1077} className="ps-logo ps-hub-logo" priority />
          <div className="ps-hub-grid">
            <div className="ps-hub-title">
              <h1>2027 Bible Study</h1>
              <p className="ps-hub-sub">A year in God’s Word: peace with God, peace in our hearts, and peace with one another.</p>
              <blockquote className="ps-hub-verse">
                <p>“Grace and peace to you from God our Father and from the Lord Jesus Christ.”</p>
                <cite>Romans 1:7 (NIV)</cite>
              </blockquote>
              <ResumeLink />
            </div>
            <Image src="/images/bible-study/peace-banner.webp" alt="The 2027 PEACE banner: Jesus by the lake at sunrise, a city on the hill and a boat on the water" width={2000} height={1125} priority sizes="(max-width: 900px) 100vw, 680px" className="ps-hub-art" />
          </div>
        </div>
      </header>

      <main className="ps-hub-main">
        <ThisWeek months={calendar} />

        <h2 className="ps-hub-h2">The four quarters</h2>
        <ol className="ps-qgrid">
          {studyQuarters.map((quarter) => (
            <li key={quarter.slug} className="ps-qcard">
              <p className="ps-qcard-when">Quarter {quarter.number} · {quarter.months}</p>
              <h3><Link href={`/bible-study/2027/${quarter.slug}`}>{quarter.title}</Link></h3>
              <p className="ps-qcard-meta">With {quarter.character} · Core Scripture {quarter.scripture}</p>
              <ul className="ps-qcard-months">
                {quarter.data.months.map((month) => (
                  <li key={month.id}>
                    <Link href={`/bible-study/2027/${quarter.slug}#${month.id}`}>
                      <Image src={monthImage(quarter.number, month)} alt="" width={1920} height={1080} sizes="128px" />
                      <span className="ps-qm-name"><b>{month.name}</b> {month.theme}</span>
                      <span className="ps-qm-title">{month.studyTitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/bible-study/2027/${quarter.slug}`} className="ps-open">Open Quarter {quarter.number}<Arrow /></Link>
            </li>
          ))}
        </ol>
      </main>

      <footer className="ps-foot">
        <p>Great Redemption Ministries · 2027 Year of Peace</p>
        <p className="ps-copyright">{overview.copyright}</p>
      </footer>
    </div>
  )
}
