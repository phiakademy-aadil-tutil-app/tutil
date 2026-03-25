import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mark Attendance</h1>
          <p className="text-slate-500">Fast and reliable registry management.</p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-4 items-center bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="w-full sm:flex-1 max-w-xs">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Class/Subject" />
            </SelectTrigger>
            <SelectContent>
               <SelectItem value="math_10">Class 10 - Mathematics</SelectItem>
               <SelectItem value="sci_10">Class 10 - Science</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="w-full sm:w-auto">
           <Input type="date" aria-label="Select Date" />
        </div>
        <Button className="w-full sm:w-auto bg-indigo-500 hover:bg-indigo-600 font-medium">Retrieve Roster</Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-4 text-center text-slate-500 py-16">
        <p>Select a subject and date from above to load the student registry for marking.</p>
      </div>
    </div>
  )
}
