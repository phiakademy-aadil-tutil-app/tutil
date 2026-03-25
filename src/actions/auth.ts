"use server"

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export async function signInWithGoogle() {
  const supabase = await createClient()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${siteUrl}/auth/callback`,
    },
  })

  if (data.url) {
    redirect(data.url)
  }
}

export async function signInWithEmail(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  
  // Developer UI bypass
  if (process.env.NODE_ENV === 'development' && email.endsWith('@tutil.test')) {
    const role = email.split('@')[0]
    const cookieStore = await cookies()
    cookieStore.set('dev_role_bypass', role, { path: '/' })
    redirect(`/${role}`)
  }
  
  const supabase = await createClient()
  
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }
  
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    const { data: profile }: { data: any } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    const role = profile?.role || 'student'
    redirect(`/${role}`)
  }
}

export async function signOut() {
  if (process.env.NODE_ENV === 'development') {
    const cookieStore = await cookies()
    cookieStore.delete('dev_role_bypass')
  }

  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
