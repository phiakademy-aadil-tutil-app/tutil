"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trash2, Building, Mail } from "lucide-react"
import { deleteInstitute } from "@/actions/institutes"
import { toast } from "sonner"

export function InstitutesTable({ data }: { data: any[] }) {
  
  async function handleDelete(id: string) {
    if (confirm("Are you sure you want to delete this institute? This cascades down to all courses and subjects!")) {
      const res = await deleteInstitute(id)
      if (res?.error) toast.error(res.error)
      else toast.success("Deleted successfully")
    }
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center border rounded-xl border-dashed">
        <Building className="h-8 w-8 text-slate-400 mb-3" />
        <p className="text-sm font-medium text-slate-900 dark:text-white">No institutes found</p>
        <p className="text-sm text-slate-500">Create one to get started.</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border dark:border-slate-800 overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
          <TableRow>
            <TableHead>Institute Name</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>Admin</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((inst) => (
            <TableRow key={inst.id}>
              <TableCell className="font-medium">{inst.name}</TableCell>
              <TableCell className="text-slate-500">{inst.address || "—"}</TableCell>
              <TableCell>
                {inst.admin ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{inst.admin.name}</span>
                    <Mail className="h-3 w-3 text-slate-400" />
                  </div>
                ) : (
                  <span className="text-sm italic text-slate-400">Unassigned</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950"
                  onClick={() => handleDelete(inst.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
