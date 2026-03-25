import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, CalendarCheck, FileUp } from "lucide-react"

export default async function TutorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Tutor Workspace</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome to your dashboard. Here's what's happening today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 shadow-sm border-t-4 border-t-sky-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Classes</CardTitle>
            <BookOpen className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-slate-500">Active subjects assigned</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm border-t-4 border-t-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">My Students</CardTitle>
            <Users className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-slate-500">Across all batches</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm border-t-4 border-t-indigo-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Attendance</CardTitle>
            <CalendarCheck className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-slate-500">Registers need marking</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm border-t-4 border-t-purple-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Materials Uploaded</CardTitle>
            <FileUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-slate-500">Documents shared securely</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col items-center justify-center text-center">
         <h2 className="text-xl font-semibold mb-2">Prepare for your next class</h2>
         <p className="text-slate-500 max-w-sm">Use your workspace to upload fresh Notes and MCQ modules, or track the progress of your assigned batches.</p>
      </div>
    </div>
  )
}
