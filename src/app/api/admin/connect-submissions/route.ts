import { getAdminUser } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { decodeJsonRows, getD1 } from '@/lib/d1'

// Get connect submissions grouped by form_type, or all rows for a specific form_type.
export async function GET(request: Request) {
  try {
    if (!await getAdminUser()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const formType = searchParams.get('form_type')

    // Bypass RLS for admin reads after the admin check above.
    const adminDb = process.env.DATA_BACKEND === 'd1' ? null : createAdminClient()
    const db = await getD1()

    if (db) {
      if (formType) {
        const { results } = await db.prepare('SELECT * FROM connect_submissions WHERE form_type = ? ORDER BY created_at DESC, id DESC').bind(formType).all()
        return NextResponse.json({ submissions: decodeJsonRows(results, 'submission_data') })
      }
      const { results } = await db.prepare('SELECT form_type, count(*) AS submission_count, max(created_at) AS latest_submission FROM connect_submissions GROUP BY form_type ORDER BY latest_submission DESC').all()
      return NextResponse.json({ forms: results })
    }

    if (formType) {
      const { data: submissions, error } = await adminDb!
        .from('connect_submissions')
        .select('*')
        .eq('form_type', formType)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching connect submissions:', error)
        return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 })
      }

      return NextResponse.json({ submissions: submissions || [] })
    } else {
      const { data: submissions, error } = await adminDb!
        .from('connect_submissions')
        .select('form_type, created_at')

      if (error) {
        console.error('Error fetching connect submissions:', error)
        return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 })
      }

      const typeMap = new Map<string, { count: number; latest: string }>()
      submissions?.forEach((s: { form_type: string; created_at: string }) => {
        const t = s.form_type
        if (!typeMap.has(t)) {
          typeMap.set(t, { count: 0, latest: s.created_at })
        }
        const entry = typeMap.get(t)!
        entry.count++
        if (new Date(s.created_at) > new Date(entry.latest)) {
          entry.latest = s.created_at
        }
      })

      const forms = Array.from(typeMap.entries())
        .map(([form_type, data]) => ({
          form_type,
          submission_count: data.count,
          latest_submission: data.latest,
        }))
        .sort(
          (a, b) =>
            new Date(b.latest_submission).getTime() - new Date(a.latest_submission).getTime()
        )

      return NextResponse.json({ forms })
    }
  } catch (error) {
    console.error('Error in GET /api/admin/connect-submissions:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
