import { ReactNode } from "react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Navigation } from "@/components/dashboard/navigation"
import { GlobalSearch } from "@/components/shared/global-search"
import { NotificationsListener } from "@/components/shared/notifications-listener"
import { cookies } from "next/headers"

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  let role = 'student'
  let isDevBypass = false

  if (process.env.NODE_ENV === 'development') {
    const cookieStore = await cookies()
    const devRole = cookieStore.get('dev_role_bypass')?.value
    if (devRole) {
      role = devRole
      isDevBypass = true
    }
  }

  if (!isDevBypass) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      redirect('/login')
    }

    const { data: profile }: { data: any } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role) {
      role = profile.role
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <GlobalSearch />
      <NotificationsListener />
      <Navigation role={role as any} />
      
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <header className="md:hidden flex items-center h-14 px-4 bg-white dark:bg-slate-950 border-b dark:border-slate-800 sticky top-0 z-40 justify-between">
           <span className="font-bold text-sky-500">TUTIL</span>
           <span className="text-xs border rounded-md px-2 py-1 text-slate-500 dark:border-slate-800 flex items-center">
              <span className="opacity-70">Tap search or</span> <span className="font-mono ml-1 bg-slate-100 dark:bg-slate-800 px-1 rounded">⌘K</span>
           </span>
        </header>
        
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
