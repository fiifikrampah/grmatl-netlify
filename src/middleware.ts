import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// Public routes that don't need auth; skip Supabase to keep TTFB low
const SKIP_AUTH_PATHS = [
  '/',
  '/give',
  '/events',
  '/about',
  '/contact',
  '/live',
  '/privacy',
  '/terms',
  '/member',
  '/api/membership',
]
const SKIP_AUTH_PREFIXES = ['/events/'] // event detail pages

export async function middleware(request: NextRequest) {
  if (process.env.AUTH_BACKEND === 'd1') {
    if (request.nextUrl.hostname === 'grmatl.org') {
      const url = request.nextUrl.clone()
      url.hostname = 'www.grmatl.org'
      return NextResponse.redirect(url, 301)
    }
    return NextResponse.next({ request: { headers: request.headers } })
  }
  const path = request.nextUrl.pathname
  const skipAuth =
    SKIP_AUTH_PATHS.includes(path) ||
    SKIP_AUTH_PREFIXES.some((prefix) => path.startsWith(prefix))
  if (skipAuth) {
    return NextResponse.next({ request: { headers: request.headers } })
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
            response = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            )
          },
        },
      }
    )

    // Refresh session if expired
    await supabase.auth.getUser()
  } catch {
    // Supabase unreachable (network, DNS, paused project) - continue without auth
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
