import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ShieldCheck, Activity } from "lucide-react"

export default function ParentOverview() {
   return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Parent Portal</h1>
        <p className="text-slate-500 dark:text-slate-400">Monitor your linked children's academic performance securely.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-0 shadow-sm border-t-4 border-t-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cumulative Attendance Rate</CardTitle>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">94%</div>
            <p className="text-xs text-slate-500 mt-1">Across 2 linked students</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm border-t-4 border-t-indigo-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Aggregate Test Score</CardTitle>
            <Activity className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">81.5%</div>
            <p className="text-xs text-slate-500 mt-1">Latest mock tier</p>
          </CardContent>
        </Card>
      </div>
    </div>
   )
}
