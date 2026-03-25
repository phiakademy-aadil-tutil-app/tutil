"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"

export async function createCourse(formData: FormData) {
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const duration = formData.get("duration") as string
  const fee_amount = parseFloat(formData.get("fee_amount") as string)
  
  const supabase = await createClient()

  // Dev bypass check if we lack a real user
  const isDev = process.env.NODE_ENV === 'development'
  const cookieStore = await cookies()
  const devBypass = cookieStore.get('dev_role_bypass')

  let instituteId = null;

  try {
     if (!isDev || !devBypass) {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return { error: "Unauthorized" }

        const { data: institute }: { data: any } = await supabase.from('institutes').select('id').eq('admin_id', user.id).single()
        if (!institute) return { error: "No associate institute found for this admin." }
        instituteId = institute.id
     } else {
        // Find ANY institute for dev testing convenience
        const { data: institute }: { data: any } = await supabase.from('institutes').select('id').limit(1).single()
        if (institute) instituteId = institute.id
     }

     if (!instituteId) return { error: "Please configure an institute first." }

     const { error } = await supabase.from('courses').insert({
       institute_id: instituteId,
       title,
       description,
       duration,
       fee_amount,
       status: 'active'
     })

     if (error) return { error: error.message }

  } catch(e: any) {
    return { error: 'Database configuration missing or unreachable.' }
  }

  revalidatePath('/admin/courses')
  return { success: true }
}
