export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Academic Progress</h1>
      <p className="text-slate-500">Track your attendance and examination test scores over time.</p>
      
      <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border dark:border-slate-800 shadow-sm text-center">
         <p className="text-slate-500 text-sm">No historical data found in your timeline.</p>
      </div>
    </div>
  )
}
