"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function createInstitute(formData: FormData) {
  const supabase = await createClient()
  const name = formData.get("name") as string
  const address = formData.get("address") as string
  const admin_id = formData.get("admin_id") as string

  // Check for duplicates
  const { data: existing } = await supabase
    .from('institutes')
    .select('id')
    .ilike('name', name)
    .single()

  if (existing) {
    return { error: 'An institute with this name already exists.' }
  }
  
  const { error } = await supabase.from('institutes').insert({
    name,
    address,
    admin_id: admin_id || null
  })

  if (error) return { error: error.message }
  
  revalidatePath('/superadmin')
  revalidatePath('/', 'layout')
  
  return { success: true }
}

export async function deleteInstitute(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('institutes').delete().eq('id', id)
  if (error) return { error: error.message }
  revalidatePath('/superadmin')
  return { success: true }
}
