"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  CreditCard,
  FileText,
  LogOut
} from "lucide-react"
import { signOut } from "@/actions/auth"

type NavRole = 'superadmin' | 'admin' | 'tutor' | 'student' | 'parent';

interface NavigationProps {
  role: NavRole
}

const roleLinks = {
  superadmin: [
    { title: "Dashboard", href: "/superadmin", icon: LayoutDashboard },
    { title: "Admins", href: "/superadmin/admins", icon: Users },
  ],
  admin: [
    { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { title: "Courses", href: "/admin/courses", icon: BookOpen },
    { title: "Tutors", href: "/admin/tutors", icon: Users },
    { title: "Students", href: "/admin/students", icon: Users },
  ],
  tutor: [
    { title: "Dashboard", href: "/tutor", icon: LayoutDashboard },
    { title: "Classes", href: "/tutor/classes", icon: BookOpen },
    { title: "Attendance", href: "/tutor/attendance", icon: Calendar },
    { title: "Content", href: "/tutor/content", icon: FileText },
  ],
  student: [
    { title: "My Courses", href: "/student", icon: BookOpen },
    { title: "Progress", href: "/student/progress", icon: LayoutDashboard },
    { title: "Payments", href: "/student/payments", icon: CreditCard },
  ],
  parent: [
    { title: "Overview", href: "/parent", icon: LayoutDashboard },
    { title: "Payments", href: "/parent/payments", icon: CreditCard },
  ]
}

export function Navigation({ role }: NavigationProps) {
  const pathname = usePathname()
  const links = roleLinks[role] || roleLinks.student

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r dark:border-slate-800 bg-white dark:bg-slate-950 h-screen sticky top-0">
        <div className="flex items-center justify-center h-16 border-b dark:border-slate-800">
          <span className="text-xl font-bold text-sky-500">TUTIL</span>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                  isActive 
                    ? "bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400 font-medium" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                )}
              >
                <Icon className="h-5 w-5" />
                {link.title}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t dark:border-slate-800">
          <form action={signOut}>
            <button className="flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full text-slate-600 dark:text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/20 dark:hover:text-rose-400">
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-around h-16 px-2 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full gap-1",
                isActive 
                  ? "text-sky-600 dark:text-sky-400" 
                  : "text-slate-500 dark:text-slate-400"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "fill-sky-100 dark:fill-sky-900/50")} />
              <span className="text-[10px] font-medium">{link.title}</span>
            </Link>
          )
        })}
        <form action={signOut} className="flex flex-col items-center justify-center w-[20%] min-w-[64px] h-full text-slate-500 dark:text-slate-400">
          <button className="flex flex-col items-center justify-center w-full h-full gap-1">
            <LogOut className="h-5 w-5" />
            <span className="text-[10px] font-medium">Exit</span>
          </button>
        </form>
      </nav>
    </>
  )
}
