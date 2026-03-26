import { createClient } from "@/lib/supabase/server"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CreateAdminDialog } from "./create-admin-dialog"
import { EditAdminDialog } from "./edit-admin-dialog"
import { DeleteAdminDialog } from "./delete-admin-dialog"

export default async function AdminsPage() {
  const supabase = await createClient()

  const { data: admins } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'admin')

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Users</h1>
          <p className="text-slate-500 dark:text-slate-400">View and manage institute administrators.</p>
        </div>
        <CreateAdminDialog />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-4">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
              <TableRow>
                <TableHead>ID / User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admins?.map((admin: any) => (
                <TableRow key={admin.id}>
                  <TableCell className="font-medium">
                    {admin.name}
                    <div className="text-xs text-slate-400 font-normal mt-1 truncate max-w-[150px]">{admin.id}</div>
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">{admin.email || '—'}</TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">{admin.phone || '—'}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-600/20">
                      {admin.role}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <EditAdminDialog admin={admin} />
                      <DeleteAdminDialog admin={admin} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {(!admins || admins.length === 0) && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-slate-500 py-8">
                    No administrators found in the database.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
