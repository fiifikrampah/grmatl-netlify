import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { MEMBERSHIP_SLUG, validateMembership } from '@/lib/membership'
import { getD1 } from '@/lib/d1'

export async function POST(request: Request) {
  try {
    const length = Number(request.headers.get('content-length') || 0)
    if (length > 12000) return NextResponse.json({ error: 'Submission is too large.' }, { status: 413 })
    const result = validateMembership(await request.json())
    if (!result.data) return NextResponse.json({ error: result.error }, { status: 400 })
    const db = await getD1()
    const { error } = db
      ? (await db.prepare('INSERT INTO event_responses (id, event_slug, response_data) VALUES (?, ?, ?)').bind(crypto.randomUUID(), MEMBERSHIP_SLUG, JSON.stringify(result.data)).run(), { error: null })
      : await createAdminClient().from('event_responses').insert({ event_slug: MEMBERSHIP_SLUG, response_data: result.data })
    if (error) {
      console.error('Membership submission failed:', error.code)
      return NextResponse.json({ error: 'We could not save your form. Please try again.' }, { status: 500 })
    }
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error('Membership submission error:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json({ error: 'We could not save your form. Please try again.' }, { status: 500 })
  }
}
