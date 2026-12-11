import { cloudflareAuth } from '@/lib/auth'
import { headers } from 'next/headers'
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST() {
  if (process.env.AUTH_BACKEND === 'd1') {
    const auth = await cloudflareAuth()
    const url = new URL('/api/auth/sign-out', process.env.BETTER_AUTH_URL!)
    return auth.handler(new Request(url, { method: 'POST', headers: await headers() }))
  }
  try {
    const supabase = await createClient()
    await supabase.auth.signOut()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in POST /api/auth/logout:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
