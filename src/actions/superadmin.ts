"use server"

import { supabaseAdmin } from "@/lib/supabase/admin"
import { revalidatePath } from "next/cache"

export async function createAdmin(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const phone = formData.get("phone") as string
  // Generate a random secure password for the admin
  // The admin can reset it later, or they can sign in with Google if the email matches
  const password = Math.random().toString(36).slice(-10) + Math.random().toString(36).slice(-10) + "Aa1!"

  try {
    // 1. Create the user in auth.users
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name }
    })

    if (authError) return { error: authError.message }

    const userId = authData.user.id

    // 2. Create the profile
    const { error: profileError } = await supabaseAdmin.from('profiles').insert({
      id: userId,
      name,
      email,
      phone,
      role: 'admin'
    })

    if (profileError) {
      // Rollback auth user creation
      await supabaseAdmin.auth.admin.deleteUser(userId)
      return { error: profileError.message }
    }

    revalidatePath('/superadmin/admins')
    return { success: true }
  } catch (error: any) {
    return { error: 'Failed to create admin' }
  }
}

export async function updateAdmin(formData: FormData) {
  const id = formData.get("id") as string
  const name = formData.get("name") as string
  const phone = formData.get("phone") as string

  try {
    const { error } = await supabaseAdmin.from('profiles').update({
      name,
      phone,
      updated_at: new Date().toISOString()
    }).eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/superadmin/admins')
    return { success: true }
  } catch (error: any) {
    return { error: 'Failed to update admin' }
  }
}

export async function deleteAdmin(formData: FormData) {
  const id = formData.get("id") as string

  try {
    // Deleting the auth user will cascade and delete the profile
    const { error } = await supabaseAdmin.auth.admin.deleteUser(id)

    if (error) return { error: error.message }

    revalidatePath('/superadmin/admins')
    return { success: true }
  } catch (error: any) {
    return { error: 'Failed to delete admin' }
  }
}
