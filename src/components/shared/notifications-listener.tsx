"use client"

import { useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export function NotificationsListener() {
  useEffect(() => {
    // Graceful skip for development mocked instances lacking real database infrastructure
    const isDev = process.env.NODE_ENV === "development"
    if (isDev && document.cookie.includes('dev_role_bypass')) {
       return;
    }

    try {
      const supabase = createClient()
      
      const channel = supabase.channel('system_notifications')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, (payload) => {
           const newNotification = payload.new as any;
           toast.info("New Announcement", {
              description: newNotification.message || "A new institutional broadcast was published."
           })
        })
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    } catch(e) { 
       // Silently fail if DB URL is malconfigured locally
    }
  }, [])

  return null
}
