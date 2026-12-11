import { betterAuth } from 'better-auth'
import bcrypt from 'bcryptjs'
import { headers } from 'next/headers'
import { getD1 } from '@/lib/d1'
import { createClient } from '@/lib/supabase/server'

export async function cloudflareAuth() {
  const db = await getD1()
  if (!db || !process.env.BETTER_AUTH_SECRET || !process.env.BETTER_AUTH_URL) {
    throw new Error('Authentication configuration is missing')
  }
  return betterAuth({
    database: db as Parameters<typeof betterAuth>[0]['database'],
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      password: {
        hash: (password) => bcrypt.hash(password, 10),
        verify: ({ hash, password }) => bcrypt.compare(password, hash),
      },
    },
    advanced: { ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] } },
    rateLimit: { enabled: true, storage: 'database', window: 60, max: 10 },
  })
}

export async function getAdminUser() {
  if (process.env.AUTH_BACKEND === 'd1') {
    const auth = await cloudflareAuth()
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session?.user?.email) return null
    const db = await getD1()
    const admin = await db!.prepare('SELECT id FROM admin_users WHERE lower(email) = lower(?)').bind(session.user.email.trim()).first()
    return admin ? { id: session.user.id, email: session.user.email } : null
  }
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user?.email) return null
  const { data: admin } = await supabase.from('admin_users').select('id').ilike('email', user.email.toLowerCase().trim()).single()
  return admin ? { id: user.id, email: user.email } : null
}
