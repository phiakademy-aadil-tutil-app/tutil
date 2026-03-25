import { BookOpen } from "lucide-react"

export default function TutorClassesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Classes & Subjects</h1>
          <p className="text-slate-500">Overview of the batches tracking your instruction.</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50">
        <BookOpen className="h-10 w-10 text-slate-400 mb-4" />
        <h2 className="text-lg font-medium">No active class assignments</h2>
        <p className="text-slate-500 text-sm mb-4 text-center max-w-sm">Contact your Institute Administrator to map you to subjects and courses.</p>
      </div>
    </div>
  )
}
