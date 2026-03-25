import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    // Attempt role-based redirect check
    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        // Fetch user role
        const { data: profile }: { data: any } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()

        const role = profile?.role || 'student'

        const forwardedHost = request.headers.get('x-forwarded-host') 
        const isLocalNode = process.env.NODE_ENV === 'development'

        let redirectUrl = `${origin}/${role}`
        if (next && next !== '/dashboard') {
          redirectUrl = `${origin}${next}`
        }

        if (isLocalNode) {
          return NextResponse.redirect(redirectUrl)
        } else if (forwardedHost) {
          return NextResponse.redirect(`https://${forwardedHost}${new URL(redirectUrl).pathname}`)
        } else {
          return NextResponse.redirect(redirectUrl)
        }
      }
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/login?error=Invalid_Auth_Code`)
}
