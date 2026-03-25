import { Plus, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminTutorsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tutor Directory</h1>
          <p className="text-slate-500">Manage expert tutors and assign them to specific subjects or courses.</p>
        </div>
        <Button className="bg-indigo-500 hover:bg-indigo-600 rounded-full">
          <Plus className="mr-2 h-4 w-4" /> Invite Tutor
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50">
        <Users className="h-10 w-10 text-slate-400 mb-4" />
        <h2 className="text-lg font-medium">No tutors assigned</h2>
        <p className="text-slate-500 text-sm mb-4 text-center max-w-sm">Invite educators to your platform to begin assigning them to classes and tracking their attendance logs.</p>
      </div>
    </div>
  )
}
