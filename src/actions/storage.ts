"use server"
import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"

// Server Action to securely negotiate temporary timed Signed URLs directly via Edge runtime
export async function getSignedUrl(filePath: string) {
  const supabase = await createClient()

  // During development bypassed testing, skip raw db hit if no DB exists natively.
  const isDev = process.env.NODE_ENV === 'development'
  if (isDev) {
     const cookieStore = await cookies()
     if (cookieStore.get('dev_role_bypass')) {
        // Return a dummy endpoint to satisfy client viewer rendering placeholder
        return { success: true, url: filePath.includes('.pdf') ? '/dummy.pdf' : 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?auto=format&fit=crop&q=80&w=800' }
     }
  }

  // Generate URL valid for 3600 seconds (1 Hour) from request
  const { data, error } = await supabase.storage
    .from('tutil-materials')
    .createSignedUrl(filePath, 3600)
    
  if (error) return { error: error.message }
  return { success: true, url: data.signedUrl }
}
