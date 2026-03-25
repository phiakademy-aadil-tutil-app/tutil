import { Book } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CreateCourseDialog } from "./create-course-dialog"
import { createClient } from "@/lib/supabase/server"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default async function AdminCoursesPage() {
  const supabase = await createClient()
  let courses: any[] = []

  // Skip error handling here if db lacks data since we have dev bypass context
  try {
     const { data } = await supabase.from('courses').select('*')
     if (data) courses = data
  } catch (e) {}

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Courses & Subjects</h1>
          <p className="text-slate-500">Design your curriculum and map out your subjects.</p>
        </div>
        <CreateCourseDialog />
      </div>

      {courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50">
          <Book className="h-10 w-10 text-slate-400 mb-4" />
          <h2 className="text-lg font-medium">No courses available</h2>
          <p className="text-slate-500 text-sm mb-4 text-center max-w-sm">You haven't added any courses to your institute yet. Create one to get started building your curriculum.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border p-4">
          <Table>
            <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
              <TableRow>
                <TableHead>Course Title</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Fee Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell className="font-medium">{course.title}</TableCell>
                  <TableCell className="text-slate-500">{course.duration}</TableCell>
                  <TableCell className="text-slate-500">₹{course.fee_amount}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 border border-emerald-200">
                      {course.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
