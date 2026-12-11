import { getAdminUser } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    return NextResponse.json({ user: await getAdminUser() })
  } catch (error) {
    console.error('Error in GET /api/auth/me:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
