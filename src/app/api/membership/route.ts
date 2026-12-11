import { NextResponse } from 'next/server'
import { MEMBERSHIP_SLUG, validateMembership } from '@/lib/membership'
import { getD1 } from '@/lib/d1'

export async function POST(request: Request) {
  try {
    const length = Number(request.headers.get('content-length') || 0)
    if (length > 12000) return NextResponse.json({ error: 'Submission is too large.' }, { status: 413 })
    const result = validateMembership(await request.json())
    if (!result.data) return NextResponse.json({ error: result.error }, { status: 400 })
    const db = await getD1()
    if (!db) return NextResponse.json({ error: 'We could not save your form. Please try again.' }, { status: 503 })
    const responseId = crypto.randomUUID()
    const [, assigned] = await db.batch<{ member_id: string }>([
      db.prepare('INSERT INTO event_responses (id, event_slug, response_data) VALUES (?, ?, ?)').bind(responseId, MEMBERSHIP_SLUG, JSON.stringify(result.data)),
      db.prepare("SELECT printf('%04d', member_number) AS member_id FROM membership_numbers WHERE response_id = ?").bind(responseId),
    ])
    const memberId = assigned.results[0]?.member_id
    if (!memberId) throw new Error('Membership number was not assigned')
    return NextResponse.json({ ok: true, member_id: memberId }, { status: 201 })
  } catch (error) {
    console.error('Membership submission error:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json({ error: 'We could not save your form. Please try again.' }, { status: 500 })
  }
}
