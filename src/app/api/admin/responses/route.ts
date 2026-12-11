import { getAdminUser } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { decodeJsonRows, getD1 } from '@/lib/d1'
import { MEMBERSHIP_SLUG } from '@/lib/membership'

// Get all unique event slugs and their response counts (admin only)
export async function GET(request: Request) {
  try {
    if (!await getAdminUser()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Get optional event_slug query parameter
    const { searchParams } = new URL(request.url)
    const eventSlug = searchParams.get('event_slug')

    // Bypass RLS for admin reads after the admin check above.
    const adminDb = process.env.DATA_BACKEND === 'd1' ? null : createAdminClient()
    const db = await getD1()

    if (db) {
      if (eventSlug) {
        const query = eventSlug === MEMBERSHIP_SLUG
          ? "SELECT r.*, printf('%04d', m.member_number) AS member_id FROM event_responses r JOIN membership_numbers m ON m.response_id = r.id WHERE r.event_slug = ? ORDER BY r.created_at DESC, r.id DESC"
          : 'SELECT * FROM event_responses WHERE event_slug = ? ORDER BY created_at DESC, id DESC'
        const { results } = await db.prepare(query).bind(eventSlug).all()
        return NextResponse.json({ responses: decodeJsonRows(results, 'response_data') })
      }
      const { results } = await db.prepare('SELECT event_slug AS slug, count(*) AS response_count, max(created_at) AS latest_response FROM event_responses GROUP BY event_slug ORDER BY latest_response DESC').all()
      return NextResponse.json({ events: results })
    }

    if (eventSlug) {
      // Get responses for specific event
      const responses = []
      const pageSize = 1000
      for (let offset = 0; ; offset += pageSize) {
        const { data: page, error } = await adminDb!
          .from('event_responses')
          .select('*')
          .eq('event_slug', eventSlug)
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })
          .range(offset, offset + pageSize - 1)
        if (error) {
          console.error('Error fetching responses:', error)
          return NextResponse.json({ error: 'Failed to fetch responses' }, { status: 500 })
        }
        responses.push(...(page || []))
        if (!page || page.length < pageSize) break
      }

      return NextResponse.json({ responses: responses || [] })
    } else {
      // Get all unique event slugs with counts
      const { data: responses, error } = await adminDb!
        .from('event_responses')
        .select('event_slug, created_at')

      if (error) {
        console.error('Error fetching responses:', error)
        return NextResponse.json({ error: 'Failed to fetch responses' }, { status: 500 })
      }

      // Group by event_slug and count
      const eventMap = new Map<string, { count: number; latest: string }>()
      
      responses?.forEach((response: { event_slug: string; created_at: string }) => {
        const slug = response.event_slug
        if (!eventMap.has(slug)) {
          eventMap.set(slug, { count: 0, latest: response.created_at })
        }
        const event = eventMap.get(slug)!
        event.count++
        if (new Date(response.created_at) > new Date(event.latest)) {
          event.latest = response.created_at
        }
      })

      const events = Array.from(eventMap.entries()).map(([slug, data]) => ({
        slug,
        response_count: data.count,
        latest_response: data.latest,
      })).sort((a, b) => new Date(b.latest_response).getTime() - new Date(a.latest_response).getTime())

      return NextResponse.json({ events })
    }
  } catch (error) {
    console.error('Error in GET /api/admin/responses:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
