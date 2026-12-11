import { getAdminUser } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { getD1 } from '@/lib/d1'

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = process.env.DATA_BACKEND === 'd1' ? null : await createClient()

    if (!await getAdminUser()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const db = await getD1()
    const { error } = db
      ? (await db.prepare('DELETE FROM connect_submissions WHERE id = ?').bind(id).run(), { error: null })
      : await supabase!.from('connect_submissions').delete().eq('id', id)

    if (error) {
      console.error('Error deleting connect submission:', error)
      return NextResponse.json({ error: 'Failed to delete submission' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in DELETE /api/admin/connect-submissions/[id]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
