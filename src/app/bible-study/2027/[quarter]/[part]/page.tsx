import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getStudyQuarter, monthImage, overview, plainText, primaryReading, quarterPages, studyHref, studyQuarters,
  type StudyLesson, type StudyMonth, type StudyPage, type StudyPart, type StudyQuarter,
} from '@/lib/peace-study-2027'
import StudyBar from '../../StudyBar'
import Arrow from '../../Arrow'
import SectionTicks, { type Tick } from '../../SectionTicks'
import { SaveResume } from '../../StudyClient'
import NowBadge from '../../NowBadge'
import Step from '../../Step'

type PageProps = { params: Promise<{ quarter: string; part: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return studyQuarters.flatMap((quarter) => quarterPages(quarter).map((p) => ({ quarter: quarter.slug, part: p.slug })))
}

async function resolve(params: PageProps['params']) {
  const { quarter: q, part } = await params
  const quarter = getStudyQuarter(q)
  if (!quarter) return null
  const pages = quarterPages(quarter)
  const i = pages.findIndex((p) => p.slug === part)
  return i < 0 ? null : { quarter, page: pages[i], prev: pages[i - 1], next: pages[i + 1] }
}

const pageTitle = (quarter: StudyQuarter, page: StudyPage) =>
  page.kind === 'week' ? `Week ${page.week.n}: ${page.week.title}`
    : page.kind === 'month' ? `${page.month.name}: ${page.month.theme}`
      : page.kind === 'character' ? `Meet ${quarter.data.character.name}` : page.label

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const r = await resolve(params)
  return { title: r ? `${pageTitle(r.quarter, r.page)} · Q${r.quarter.number} · 2027 Bible Study | GRM` : 'Study not found | GRM' }
}

const Html = ({ html, className }: { html: string; className?: string }) =>
  <div className={className} dangerouslySetInnerHTML={{ __html: html }} />

/** Month · Overview · Week 1–4: always shows which week is open. */
function WeekSwitch({ quarter, month, current }: { quarter: StudyQuarter; month: StudyMonth; current: string }) {
  const items = month.weeks.map((w) => ({ slug: w.id, label: `Week ${w.n}` }))
  return (
    <nav className="ps-switch" aria-label={`${month.name} weeks`}>
      <span className="ps-switch-name">{month.name}</span>
      <ul>
        {items.map((it) => (
          <li key={it.slug}>
            {it.slug === current
              ? <span aria-current="page">{it.label}</span>
              : <Link href={studyHref(quarter, it.slug)}>{it.label}</Link>}
          </li>
        ))}
      </ul>
    </nav>
  )
}

function PartBody({ part }: { part: StudyPart }) {
  return (
    <>
      {part.leadHtml && <Html html={part.leadHtml} className="ps-prose ps-lead" />}
      {part.sections.map((s) => (
        <section key={s.id} id={s.id} className="ps-sub" aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`} className="ps-h3" dangerouslySetInnerHTML={{ __html: s.titleHtml }} />
          <Html html={s.html} className="ps-prose" />
        </section>
      ))}
    </>
  )
}

const weekTicks: Tick[] = [
  { id: 'background', label: 'Background' }, { id: 'word-study', label: 'Word study' }, { id: 'teaching', label: 'Teaching points' },
  { id: 'discussion', label: 'Discussion questions' }, { id: 'reflection', label: 'Reflection and application' },
  { id: 'prayer', label: 'Prayer points' }, { id: 'going-deeper', label: 'Going deeper' },
]

function WeekBody({ week, character }: { week: StudyLesson; character: string }) {
  return (
    <>
      <div className="ps-keys">
        <section className="ps-keys-read">
          <h2 className="ps-label">Read</h2>
          <Html html={week.scriptures} className="ps-prose ps-plainlist" />
        </section>
        <section className="ps-keys-verse">
          <h2 className="ps-label">Memory verse</h2>
          <blockquote>
            <p dangerouslySetInnerHTML={{ __html: week.memory.text }} />
            <cite>{week.memory.ref} (NIV)</cite>
          </blockquote>
        </section>
      </div>
      <section id="background" className="ps-field"><h2 className="ps-h4">Background <span>· {week.backgroundLabel || character}</span></h2><Html html={week.background} className="ps-prose" /></section>
      {week.wordStudy && <section id="word-study" className="ps-field ps-wordstudy"><h2 className="ps-h4">Word study</h2><Html html={week.wordStudy} className="ps-prose" /></section>}
      <section id="teaching" className="ps-field ps-teaching"><h2 className="ps-h4">Teaching points</h2><Html html={week.teaching} className="ps-prose" /></section>
      <section id="discussion" className="ps-field ps-discussion"><h2 className="ps-h4">Discussion questions</h2><Html html={week.discussion} className="ps-prose" /></section>
      <section id="reflection" className="ps-field ps-reflection"><h2 className="ps-h4">Reflection and application</h2><Html html={week.reflection} className="ps-prose" /></section>
      <section id="prayer" className="ps-field ps-prayer"><h2 className="ps-h4">Prayer points</h2><Html html={week.prayer} className="ps-prose" /></section>
      <section id="going-deeper" className="ps-field ps-deeper"><h2 className="ps-h4">Going deeper</h2><Html html={week.deeper} className="ps-prose ps-plainlist" /></section>
    </>
  )
}

function MonthBody({ quarter, month }: { quarter: StudyQuarter; month: StudyMonth }) {
  const monthIndex = (quarter.number - 1) * 3 + month.num - 1
  return (
    <>
      <section aria-labelledby="weeks-h">
        <h2 id="weeks-h" className="ps-step">Follow the weeks in order</h2>
        <ol className="ps-tl">
          {month.weeks.map((w) => (
            <Step key={w.id} n={w.n} label={`Week ${w.n} · Days ${(w.n - 1) * 7 + 1} to ${w.n * 7}`}>
              <Link href={studyHref(quarter, w.id)} className="ps-wk">
                <NowBadge month={monthIndex} week={w.n} />
                <span className="ps-wk-title is-first">{w.title}</span>
                <span className="ps-wk-sum">{plainText(w.objective)}</span>
                <span className="ps-wk-foot"><span>Read {primaryReading(w)}</span><span className="ps-feature-go">Open lesson<Arrow /></span></span>
              </Link>
            </Step>
          ))}
          <Step n={5} label="Only if your group meets a fifth time" last muted>
            <a href="#fifth-week" className="ps-fifthlink"><span><b>Optional fifth week</b> Days 29 to 31</span><Arrow /></a>
          </Step>
        </ol>
      </section>

      <section id="about" className="ps-about" aria-labelledby="about-h">
        <h2 id="about-h" className="ps-step">About {month.name}</h2>
        <dl className="ps-facts">
          <div><dt>Study title</dt><dd>{month.studyTitle}</dd></div>
          <div><dt>Monthly Scripture</dt><dd>{month.scripture}</dd></div>
          <div><dt>Focus</dt><dd dangerouslySetInnerHTML={{ __html: month.focus }} /></div>
        </dl>
        <section id="connects" className="ps-sub" aria-labelledby="connects-h">
          <h3 id="connects-h" className="ps-h3">How this month connects</h3>
          <Html html={month.connects} className="ps-prose" />
        </section>
        <section id="reading-plan" className="ps-sub ps-plan" aria-labelledby="plan-h">
          <h3 id="plan-h" className="ps-h3">Four-week reading plan</h3>
          <Html html={month.readingPlan} className="ps-prose" />
        </section>
      </section>

      <section id="fifth-week" className="ps-fifth" aria-labelledby="fifth-h">
        <p className="ps-eyebrow">{month.name} · Week 5</p>
        <h2 id="fifth-h" className="ps-h3">Optional fifth week</h2>
        <Html html={month.fifth} className="ps-prose" />
      </section>
    </>
  )
}

const pagerLabel = (quarter: StudyQuarter, p: StudyPage) =>
  p.kind === 'week' ? `${p.month.name} · Week ${p.week.n}` : p.kind === 'month' ? `All ${p.month.name} weeks` : p.kind === 'character' ? `Meet ${quarter.data.character.name}` : p.label

export default async function StudyPartPage({ params }: PageProps) {
  const r = await resolve(params)
  if (!r) notFound()
  const { quarter, page, prev, next } = r
  const { data } = quarter
    const part = page.kind === 'introduction' ? data.introduction : page.kind === 'character' ? data.character : page.kind === 'conclusion' ? data.conclusion : undefined

  const eyebrow = page.kind === 'week' ? `${page.month.name} · Week ${page.week.n} of 4`
    : page.kind === 'character' ? 'Character deep dive' : `Quarter ${quarter.number}`
  const ticks: Tick[] = page.kind === 'week' ? weekTicks.filter((t) => t.id !== 'word-study' || page.week.wordStudy)
    : page.kind === 'month' ? [{ id: 'weeks-h', label: 'Weeks' }, { id: 'about', label: `About ${page.month.name}` }, { id: 'reading-plan', label: 'Reading plan' }, { id: 'fifth-week', label: 'Optional fifth week' }]
      : part!.sections.map((s) => ({ id: s.id, label: s.title }))

  return (
    <div className="ps-page ps-guide">
      <StudyBar crumbs={[
        { href: '/bible-study/2027', label: '2027 Bible Study' },
        { href: studyHref(quarter), label: `Quarter ${quarter.number}` },
        ...(page.kind === 'week' ? [{ href: studyHref(quarter, page.month.id), label: page.month.name }, { label: `Week ${page.week.n}` }]
          : [{ label: page.kind === 'month' ? page.month.name : pageTitle(quarter, page) }]),
      ]} />
      <SectionTicks ticks={ticks} />
      {page.kind === 'week' && (
        <SaveResume point={{
          href: studyHref(quarter, page.slug), label: `Quarter ${quarter.number} · ${page.month.name} · Week ${page.week.n}: ${page.week.title}`,
          title: page.week.title, where: `Quarter ${quarter.number} · ${page.month.name} · Week ${page.week.n}`,
        }} />
      )}

      <main className="ps-article">
        {page.kind === 'week'
          ? <Link href={studyHref(quarter, page.month.id)} className="ps-back"><Arrow back />All {page.month.name} weeks</Link>
          : <Link href={studyHref(quarter)} className="ps-back"><Arrow back />Quarter {quarter.number}: {quarter.title}</Link>}
        {page.kind === 'week' && <WeekSwitch quarter={quarter} month={page.month} current={page.slug} />}

        {page.kind === 'month' ? (
          <header className="ps-month-head">
            <Image src={monthImage(quarter.number, page.month)} alt="" width={1920} height={1080} priority sizes="(max-width: 640px) 100vw, 280px" />
            <div>
              <p className="ps-eyebrow">Quarter {quarter.number} · Our month of {page.month.theme}</p>
              <h1 className="ps-h1">{page.month.name}</h1>
              <p className="ps-lead ps-month-title">{page.month.studyTitle}</p>
            </div>
          </header>
        ) : (
          <header className="ps-lesson-head">
            <p className="ps-eyebrow">{eyebrow}</p>
            {page.kind === 'week'
              ? <h1 className="ps-h1"><span dangerouslySetInnerHTML={{ __html: page.week.titleHtml }} /></h1>
              : <h1 className="ps-h1">{pageTitle(quarter, page)}</h1>}
            {page.kind === 'week' && <Html html={page.week.objective} className="ps-prose ps-lead" />}
          </header>
        )}

        {page.kind === 'week' && <WeekBody week={page.week} character={quarter.character} />}
        {page.kind === 'month' && <MonthBody quarter={quarter} month={page.month} />}
        {part && <PartBody part={part} />}

        <nav className="ps-pager" aria-label="Previous and next">
          {prev
            ? <Link href={studyHref(quarter, prev.slug)} rel="prev"><span><Arrow back />Previous</span>{pagerLabel(quarter, prev)}</Link>
            : <Link href={studyHref(quarter)}><span><Arrow back />Back to</span>Quarter {quarter.number} overview</Link>}
          {next
            ? <Link href={studyHref(quarter, next.slug)} rel="next" className="is-next"><span>Next<Arrow /></span>{pagerLabel(quarter, next)}</Link>
            : <Link href={studyHref(quarter)} className="is-next"><span>Back to<Arrow /></span>Quarter {quarter.number} overview</Link>}
        </nav>

        <footer className="ps-end is-short">
          <p className="ps-copyright">{overview.copyright}</p>
        </footer>
      </main>
    </div>
  )
}
