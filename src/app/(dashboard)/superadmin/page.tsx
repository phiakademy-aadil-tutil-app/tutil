import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, CreditCard } from "lucide-react"
import { InstitutesTable } from "./institutes-table"
import { CreateInstituteDialog } from "./create-institute-dialog"

export default async function SuperadminPage() {
  const supabase = await createClient()

  // Note: we're using a left join effectively by fetching the admin profile inline
  const { data: institutes } = await supabase
    .from('institutes')
    .select('*, admin:profiles(name, email)')
    .order('created_at', { ascending: false })

  const { count: studentCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })
    .eq('role', 'student')
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Superadmin Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">System overview and global institute management.</p>
        </div>
        <CreateInstituteDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Institutes</CardTitle>
            <Building2 className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{institutes?.length || 0}</div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentCount || 0}</div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
            <CreditCard className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹---</div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-4">
        <h2 className="text-xl font-semibold mb-4 px-2">Manage Institutes</h2>
        <InstitutesTable data={institutes || []} />
      </div>
    </div>
  )
}
