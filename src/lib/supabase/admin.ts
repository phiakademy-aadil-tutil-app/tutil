import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database.types'

// This client uses the service role key and should ONLY be used in secure 
// server environments (e.g. server actions) to bypass RLS and perform admin tasks.
export const supabaseAdmin = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)
