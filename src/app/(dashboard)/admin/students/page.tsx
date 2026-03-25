import { Plus, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminStudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Enrollments</h1>
          <p className="text-slate-500">Register students, manage their fee configurations, and track analytics.</p>
        </div>
        <Button className="bg-emerald-500 hover:bg-emerald-600 rounded-full">
          <Plus className="mr-2 h-4 w-4" /> Enroll Student
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50">
        <GraduationCap className="h-10 w-10 text-slate-400 mb-4" />
        <h2 className="text-lg font-medium">No active student enrollments</h2>
        <p className="text-slate-500 text-sm mb-4 text-center max-w-sm">Start registering your students and linking them to their guardian's parent accounts to grant secure content access.</p>
      </div>
    </div>
  )
}
