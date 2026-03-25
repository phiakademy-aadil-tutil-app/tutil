import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Image as ImageIcon, HelpCircle, Activity } from "lucide-react"
import { QuizEngine } from "@/components/shared/quiz-engine"
import { DocumentViewer } from "@/components/shared/document-viewer"

export default function StudentPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">My Workspace</h1>
        <p className="text-slate-500 dark:text-slate-400">Access your enrolled courses and learning materials.</p>
      </div>

      <Tabs defaultValue="materials" className="w-full">
        {/* Mobile Horizontal Scrolling Tabs */}
        <div className="overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0">
          <TabsList className="inline-flex w-max space-x-2 bg-slate-100/50 dark:bg-slate-900 border dark:border-slate-800 p-1 rounded-xl">
             <TabsTrigger value="materials" className="rounded-lg data-[state=active]:shadow-sm"><FileText className="w-4 h-4 mr-2"/> Notes & PDFs</TabsTrigger>
             <TabsTrigger value="media" className="rounded-lg data-[state=active]:shadow-sm"><ImageIcon className="w-4 h-4 mr-2"/> Visual Media</TabsTrigger>
             <TabsTrigger value="mcqs" className="rounded-lg data-[state=active]:shadow-sm"><HelpCircle className="w-4 h-4 mr-2"/> Practice Area</TabsTrigger>
             <TabsTrigger value="progress" className="rounded-lg data-[state=active]:shadow-sm"><Activity className="w-4 h-4 mr-2"/> Analytics</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="materials" className="mt-4 bg-white dark:bg-slate-900 p-6 rounded-xl border dark:border-slate-800 shadow-sm">
           <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Chapter 1: Foundations of Biology</h3>
              <span className="text-xs bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400 px-2 py-1 rounded-md font-medium">New</span>
           </div>
           <DocumentViewer path="placeholder_biology.pdf" type="pdf" />
        </TabsContent>
        
        <TabsContent value="media" className="mt-4 bg-white dark:bg-slate-900 p-6 rounded-xl border dark:border-slate-800 shadow-sm">
           <div className="mb-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Diagram: Cellular Mitosis</h3>
           </div>
           <DocumentViewer path="placeholder_diagram.jpg" type="image" />
        </TabsContent>

        <TabsContent value="mcqs" className="mt-4 bg-transparent p-0 border-0 shadow-none">
           <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">Practice Module: Science Foundation</h3>
           <QuizEngine mockMode />
        </TabsContent>
        
        <TabsContent value="progress" className="mt-4 bg-white dark:bg-slate-900 p-6 rounded-xl border dark:border-slate-800 shadow-sm">
           <div className="text-center text-slate-500 py-16 flex flex-col items-center">
             <Activity className="h-10 w-10 text-slate-300 mb-4" />
             <p>Tracking data is insufficient. Complete at least one practice quiz to track progress.</p>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
