import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { FileUp, FileText, FileQuestion, BookOpen, ImageIcon } from "lucide-react"

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Study Material Center</h1>
          <p className="text-slate-500">Disseminate Notes, PYQs, MCQs, and Diagrams to your active classes.</p>
        </div>
        <Button className="bg-purple-500 hover:bg-purple-600 rounded-full font-semibold px-6 shadow-sm">
          <FileUp className="mr-2 h-4 w-4" /> Upload Resource
        </Button>
      </div>

      <Tabs defaultValue="notes" className="w-full">
        <TabsList className="grid w-full grid-cols-5 h-auto p-1 bg-slate-100/50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <TabsTrigger value="notes" className="py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:text-slate-900 dark:data-[state=active]:text-white shadow-none">
             <FileText className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Notes/PDFs</span>
          </TabsTrigger>
          <TabsTrigger value="pyqs" className="py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
             <BookOpen className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Previous Years</span>
          </TabsTrigger>
          <TabsTrigger value="mcqs" className="py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
             <FileQuestion className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">MCQ Engine</span>
          </TabsTrigger>
          <TabsTrigger value="diagrams" className="py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
             <ImageIcon className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Diagrams</span>
          </TabsTrigger>
          <TabsTrigger value="pictographs" className="py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 shadow-none">
             <ImageIcon className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Pictographs</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="notes" className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border dark:border-slate-800 mt-4">
           <div className="text-center text-slate-500 py-16 flex flex-col items-center">
             <FileText className="w-10 h-10 text-slate-300 mb-4" />
             No academic Notes uploaded matching your assigned batch criteria.
           </div>
        </TabsContent>

        <TabsContent value="pyqs" className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border dark:border-slate-800 mt-4">
           <div className="text-center text-slate-500 py-16 flex flex-col items-center">
             <BookOpen className="w-10 h-10 text-slate-300 mb-4" />
             Upload Previous Year Question modules here.
           </div>
        </TabsContent>
        
        <TabsContent value="mcqs" className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border dark:border-slate-800 mt-4">
           <div className="text-center text-slate-500 py-16 flex flex-col items-center">
             <FileQuestion className="w-10 h-10 text-slate-300 mb-4" />
             The MCQ engine is empty. You can inject interactive quiz elements for students.
           </div>
        </TabsContent>

      </Tabs>
    </div>
  )
}
