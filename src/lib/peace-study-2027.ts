// 2027 PEACE Bible study. Content is generated from the study's Markdown source by
// scripts/build-peace-study-data.py (the same source the PDFs are printed from).
import q1 from '@/data/bible-study-2027/q1.json'
import q2 from '@/data/bible-study-2027/q2.json'
import q3 from '@/data/bible-study-2027/q3.json'
import q4 from '@/data/bible-study-2027/q4.json'
import overviewData from '@/data/bible-study-2027/overview.json'

export type StudySection = { id: string; title: string; titleHtml: string; html: string }
export type StudyPart = { id: string; title: string; leadHtml: string; sections: StudySection[] }
export type StudyLesson = {
  n: number; id: string; title: string; titleHtml: string
  objective: string; scriptures: string; backgroundLabel: string; background: string; wordStudy?: string
  teaching: string; discussion: string; reflection: string; deeper: string
  memory: { ref: string; text: string }; prayer: string
}
export type StudyMonth = {
  id: string; num: number; name: string; theme: string; studyTitle: string; scripture: string; focus: string
  connects: string; readingPlan: string; fifth: string; weeks: StudyLesson[]
}
export type StudyData = {
  quarter: number
  introduction: StudyPart
  character: StudyPart & { name: string }
  months: StudyMonth[]
  conclusion: StudyPart
}
export type StudyQuarter = {
  slug: string; number: number; title: string; months: string; themes: string[]; character: string
  scripture: string; quote: string; quoteReference: string; description: string; data: StudyData
}

export const overview = overviewData as { months: { month: string; theme: string; connection: string; scripture: string }[]; copyright: string }

export const studyQuarters: StudyQuarter[] = [
  {
    slug: 'q1', number: 1, title: 'Peace with God', months: 'January – March',
    themes: ['Reconciliation', 'Love', 'Redemption'], character: 'Paul', scripture: '2 Corinthians 5:17–19',
    quote: 'Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here! All this is from God, who reconciled us to himself through Christ and gave us the ministry of reconciliation.',
    quoteReference: '2 Corinthians 5:17–18 (NIV)',
    description: 'Discover the peace we have with God through the transforming love and redemption of Jesus Christ.',
    data: q1 as StudyData,
  },
  {
    slug: 'q2', number: 2, title: 'Peace in the Storm', months: 'April – June',
    themes: ['Faith', 'Trust', 'Prayer'], character: 'Peter', scripture: '1 Peter 5:7',
    quote: 'Cast all your anxiety on him because he cares for you.', quoteReference: '1 Peter 5:7 (NIV)',
    description: 'Walk with Peter as we learn to trust Jesus and bring our concerns to God in prayer.',
    data: q2 as StudyData,
  },
  {
    slug: 'q3', number: 3, title: 'A Heart at Rest, a People at Peace', months: 'July – September',
    themes: ['Rest', 'Hope', 'Unity'], character: 'David', scripture: 'Psalm 29:11',
    quote: 'The LORD gives strength to his people; the LORD blesses his people with peace.', quoteReference: 'Psalm 29:11 (NIV)',
    description: 'Explore rest, hope, and the unity of God’s people through the life and psalms of David.',
    data: q3 as StudyData,
  },
  {
    slug: 'q4', number: 4, title: 'The Prince of Peace', months: 'October – December',
    themes: ['Peacemaking', 'Gratitude', 'Joy'], character: 'Jesus', scripture: 'Isaiah 9:6–7',
    quote: 'For to us a child is born, to us a son is given … And he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.',
    quoteReference: 'Isaiah 9:6 (NIV)',
    description: 'Follow Jesus, the Prince of Peace, into a life of peacemaking, gratitude, and joy.',
    data: q4 as StudyData,
  },
]

export const monthImage = (q: number, month: StudyMonth) =>
  `/images/blog/2027-${String((q - 1) * 3 + month.num).padStart(2, '0')}-${month.theme.toLowerCase()}.webp`

export function getStudyQuarter(slug: string) {
  return studyQuarters.find((quarter) => quarter.slug === slug)
}

/** Every week in reading order, for previous / next links. */
export function lessonSequence(quarter: StudyQuarter) {
  return quarter.data.months.flatMap((month) => month.weeks.map((week) => ({ month, week })))
}
