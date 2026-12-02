import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getStudyQuarter, lessonSequence, monthImage, overview, studyQuarters,
  type StudyLesson, type StudyMonth, type StudyPart, type StudyQuarter,
} from '@/lib/peace-study-2027'
import StudyShell, { type Toc } from '../StudyShell'
import Arrow from '../Arrow'

type PageProps = { params: Promise<{ quarter: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return studyQuarters.map(({ slug }) => ({ quarter: slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const quarter = getStudyQuarter((await params).quarter)
  return { title: quarter ? `Q${quarter.number}: ${quarter.title} · 2027 Bible Study | GRM` : 'Study not found | GRM' }
}

const Html = ({ html, className }: { html: string; className?: string }) =>
  <div className={className} dangerouslySetInnerHTML={{ __html: html }} />

function Part({ part, loc, heading }: { part: StudyPart; loc: string; heading: React.ReactNode }) {
  return (
    <section id={part.id} data-loc={loc} className="ps-part ps-split" aria-labelledby={`${part.id}-h`}>
      <div className="ps-split-main">
        <h2 id={`${part.id}-h`} className="ps-part-title">{heading}</h2>
        {part.leadHtml && <Html html={part.leadHtml} className="ps-prose" />}
        {part.sections.map((s) => (
          <section key={s.id} id={s.id} className="ps-sub" aria-labelledby={`${s.id}-h`}>
            <h3 id={`${s.id}-h`} dangerouslySetInnerHTML={{ __html: s.titleHtml }} />
            <Html html={s.html} className="ps-prose" />
          </section>
        ))}
      </div>
      {part.sections.length > 1 && (
        <aside className="ps-split-side ps-sectionnav" aria-label="In this section">
          <p className="ps-field">In this section</p>
          <ul>{part.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} dangerouslySetInnerHTML={{ __html: s.titleHtml }} /></li>)}</ul>
        </aside>
      )}
    </section>
  )
}

type Neighbour = { month: StudyMonth; week: StudyLesson } | undefined

function Lesson({ month, week, prev, next, character }: { month: StudyMonth; week: StudyLesson; prev: Neighbour; next: Neighbour; character: string }) {
  const loc = `${month.name} · Week ${week.n}: ${week.title}`
  return (
    <article id={week.id} data-loc={loc} data-group={month.id} data-title={week.title} data-where={`${month.name} · Week ${week.n}`} className="ps-lesson" aria-labelledby={`${week.id}-h`}>
      <header className="ps-lesson-head">
        <p className="ps-numeral" aria-hidden="true"><span>Week</span>{week.n}</p>
        <h3 id={`${week.id}-h`}><span className="sr-only">Week {week.n}: </span><span dangerouslySetInnerHTML={{ __html: week.titleHtml }} /></h3>
        <div className="ps-objective">
          <h4 className="ps-field">Objective</h4>
          <Html html={week.objective} className="ps-prose" />
        </div>
      </header>

      <aside className="ps-margin" aria-label={`Scripture for week ${week.n}`}>
        <section>
          <h4 className="ps-field">Scriptures</h4>
          <Html html={week.scriptures} className="ps-margin-list" />
        </section>
        <section className="ps-memory">
          <h4 className="ps-field">Memory Verse</h4>
          <blockquote>
            <p dangerouslySetInnerHTML={{ __html: week.memory.text }} />
            <cite>{week.memory.ref} (NIV)</cite>
          </blockquote>
        </section>
        <section>
          <h4 className="ps-field">Going Deeper</h4>
          <Html html={week.deeper} className="ps-margin-list" />
        </section>
      </aside>

      <div className="ps-lesson-body">
        <section><h4 className="ps-field">Background Lens <span>({week.backgroundLabel || character})</span></h4><Html html={week.background} className="ps-prose" /></section>
        {week.wordStudy && <section className="ps-wordstudy"><h4 className="ps-field">Word Study</h4><Html html={week.wordStudy} className="ps-prose" /></section>}
        <section className="ps-teaching"><h4 className="ps-field">Teaching Points</h4><Html html={week.teaching} className="ps-prose" /></section>
        <section className="ps-discussion"><h4 className="ps-field">Discussion Questions</h4><Html html={week.discussion} className="ps-prose" /></section>
        <section className="ps-reflection"><h4 className="ps-field">Reflection and Application</h4><Html html={week.reflection} className="ps-prose" /></section>
        <section className="ps-prayer"><h4 className="ps-field">Prayer Points</h4><Html html={week.prayer} className="ps-prose" /></section>
      </div>

      <nav className="ps-pager" aria-label={`Week ${week.n} navigation`}>
        {prev ? <a href={`#${prev.week.id}`} rel="prev"><span>Previous</span>{prev.month.name} · Week {prev.week.n}</a> : <a href="#introduction"><span>Back to</span>Quarter Introduction</a>}
        {next ? <a href={`#${next.week.id}`} rel="next" className="is-next"><span>Next</span>{next.month.name} · Week {next.week.n}</a> : <a href="#conclusion" className="is-next"><span>Next</span>Quarter Conclusion</a>}
      </nav>
    </article>
  )
}

function Month({ quarter, month }: { quarter: StudyQuarter; month: StudyMonth }) {
  const seq = lessonSequence(quarter)
  return (
    <section id={month.id} data-loc={`${month.name} · Our month of ${month.theme}`} data-group={month.id} className="ps-month" aria-labelledby={`${month.id}-h`}>
      <header className="ps-month-plate">
        <Image src={monthImage(quarter.number, month)} alt="" width={1920} height={1080} sizes="(max-width: 1000px) 100vw, 720px" className="ps-month-img" />
        <div className="ps-month-words">
          <h2 id={`${month.id}-h`}>{month.name}<span aria-hidden="true"> | </span><span className="sr-only">: </span>{month.theme}</h2>
          <p className="ps-month-our">Our month of {month.theme}</p>
        </div>
      </header>
      <div className="ps-split ps-month-intro">
        <div className="ps-split-main">
          <section className="ps-sub" aria-labelledby={`${month.id}-connects`}>
            <h3 id={`${month.id}-connects`}>How This Month Connects</h3>
            <Html html={month.connects} className="ps-prose" />
          </section>
          <section className="ps-sub ps-plan" aria-labelledby={`${month.id}-plan`}>
            <h3 id={`${month.id}-plan`}>Four-Week Reading Plan</h3>
            <Html html={month.readingPlan} className="ps-prose" />
          </section>
        </div>
        <aside className="ps-split-side ps-month-facts" aria-label={`${month.name} at a glance`}>
          <dl>
            <div><dt>Study title</dt><dd>{month.studyTitle}</dd></div>
            <div><dt>Monthly Scripture</dt><dd>{month.scripture}</dd></div>
            <div><dt>Focus</dt><dd className="ps-month-focus" dangerouslySetInnerHTML={{ __html: month.focus }} /></div>
          </dl>
        </aside>
      </div>
      {month.weeks.map((week) => {
        const i = seq.findIndex((s) => s.week.id === week.id)
        return <Lesson key={week.id} month={month} week={week} prev={seq[i - 1]} next={seq[i + 1]} character={quarter.character} />
      })}
      <section id={`${month.id}-fifth-week`} data-loc={`${month.name} · Optional fifth week`} data-group={month.id} className="ps-fifth" aria-labelledby={`${month.id}-fifth-h`}>
        <h3 id={`${month.id}-fifth-h`}>Optional Fifth Week</h3>
        <Html html={month.fifth} className="ps-prose" />
      </section>
    </section>
  )
}

export default async function QuarterStudy({ params }: PageProps) {
  const quarter = getStudyQuarter((await params).quarter)
  if (!quarter) notFound()
  const { data } = quarter
  const next = studyQuarters[studyQuarters.indexOf(quarter) + 1]
  const toc: Toc = {
    introduction: 'introduction', character: 'character', characterName: data.character.name, conclusion: 'conclusion',
    months: data.months.map((m) => ({ id: m.id, name: m.name, theme: m.theme, fifthId: `${m.id}-fifth-week`, weeks: m.weeks.map((w) => ({ id: w.id, n: w.n, title: w.title })) })),
  }

  return (
    <StudyShell slug={quarter.slug} number={quarter.number} title={quarter.title} toc={toc}>
      <main className="ps-main" id="top">
        <div className="ps-doc">
        <header className="ps-opener">
          <div className="ps-opener-words">
            <h1>{quarter.title}</h1>
            <p className="ps-opener-themes">{quarter.themes.join(' · ')}</p>
            <dl className="ps-opener-facts">
              <div><dt>Months</dt><dd>{quarter.months}</dd></div>
              <div><dt>Character</dt><dd>{quarter.character}</dd></div>
              <div><dt>Core Scripture</dt><dd>{quarter.scripture}</dd></div>
            </dl>
            <blockquote className="ps-opener-verse"><p>“{quarter.quote}”</p><cite>{quarter.quoteReference}</cite></blockquote>
          </div>
          <Image src="/images/bible-study/peace-banner.webp" alt="" width={2000} height={1125} priority sizes="(max-width: 1000px) 100vw, 520px" className="ps-opener-img" />
        </header>

        <Part part={data.introduction} loc="Quarter Introduction" heading="Quarter Introduction" />
        <Part part={data.character} loc={`Meet ${data.character.name}`} heading={<>Character Deep Dive<span className="ps-part-name">{data.character.name}</span></>} />
        {data.months.map((month) => <Month key={month.id} quarter={quarter} month={month} />)}
        <Part part={data.conclusion} loc="Quarter Conclusion" heading="Quarter Conclusion" />

        <footer className="ps-end">
          <div className="ps-end-links">
            <Link href="/bible-study/2027"><Arrow back />All quarters</Link>
            {next && <Link href={`/bible-study/2027/${next.slug}`} className="is-next">Quarter {next.number}: {next.title}<Arrow /></Link>}
          </div>
          <p className="ps-copyright">{overview.copyright}</p>
        </footer>
        </div>
      </main>
    </StudyShell>
  )
}
