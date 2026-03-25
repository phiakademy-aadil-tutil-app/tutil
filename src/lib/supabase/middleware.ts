import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  let userRole = 'student' // default
  let isAuthenticated = false

  // 1. Developer Bypass Check
  const devBypass = request.cookies.get('dev_role_bypass')
  const isDev = process.env.NODE_ENV === 'development'

  const supabase = createServerClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy_key',
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  if (isDev && devBypass) {
    userRole = devBypass.value
    isAuthenticated = true
  } else {
    // 2. Real Supabase Auth Check
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        isAuthenticated = true
        // Fetch role from profiles
        const { data: profile }: { data: any } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()
        
        if (profile?.role) {
          userRole = profile.role
        }
      }
    } catch (e) {
      // Network failures ignored during SSR config phases
    }
  }

  const pathname = request.nextUrl.pathname
  const isAuthRoute = pathname.startsWith('/login')

  // 3. Enforce Login Redirects
  if (!isAuthenticated && !isAuthRoute && pathname !== '/') {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    return NextResponse.redirect(loginUrl)
  }

  // 4. Strict Role-Based Access Control (RBAC) Route Protection
  if (isAuthenticated) {
    const roleRoutes = {
      superadmin: '/superadmin',
      admin: '/admin',
      tutor: '/tutor',
      student: '/student',
      parent: '/parent'
    }

    // Root route redirect
    if (pathname === '/') {
       return NextResponse.redirect(new URL(`/${userRole}`, request.url))
    }

    // Auth route redirect (already logged in)
    if (isAuthRoute) {
       return NextResponse.redirect(new URL(`/${userRole}`, request.url))
    }

    // Check if accessing an unauthorized dashboard
    for (const [role, route] of Object.entries(roleRoutes)) {
      if (pathname.startsWith(route) && userRole !== role) {
        // Unauthorized access -> kick them back to their own dashboard
        return NextResponse.redirect(new URL(`/${userRole}`, request.url))
      }
    }
  }

  return supabaseResponse
}
