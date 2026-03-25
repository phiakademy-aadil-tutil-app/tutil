"use client"

import { useState, useEffect } from "react"
import { getSignedUrl } from "@/actions/storage"
import { Skeleton } from "@/components/ui/skeleton"
import { FileWarning, Loader2 } from "lucide-react"
import Image from "next/image"

export function DocumentViewer({ path, type }: { path: string, type: 'pdf' | 'image' }) {
   const [url, setUrl] = useState<string | null>(null)
   const [error, setError] = useState<string | null>(null)

   useEffect(() => {
      async function fetchUrl() {
         const res = await getSignedUrl(path)
         if (res?.error) setError(res.error)
         else if (res?.url) setUrl(res.url)
      }
      fetchUrl()
   }, [path])

   if (error) {
     return (
       <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-500">
         <FileWarning className="w-10 h-10 mb-4 text-rose-500/80" />
         <span className="text-sm font-medium">Failed to retrieve document: {error}</span>
         <span className="text-xs opacity-75 mt-1">Make sure you have permission to view this resource.</span>
       </div>
     )
   }

   if (!url) {
     return (
       <div className="w-full flex items-center justify-center h-[500px] rounded-xl border dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex flex-col items-center text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <span className="text-sm tracking-widest uppercase font-semibold">Decryption in progress...</span>
          </div>
       </div>
     )
   }

   return (
     <div className="w-full overflow-hidden rounded-xl border dark:border-slate-800 relative bg-slate-100 dark:bg-slate-950 flex items-center justify-center min-h-[500px]">
       {type === 'pdf' ? (
         <iframe 
           src={`${url}#view=FitH`} 
           className="w-full h-full min-h-[600px] border-0 bg-white" 
           title="Secure PDF Viewer" 
         />
       ) : (
         <div className="relative w-full h-full min-h-[500px]">
           {/* Utilizing Next.js native Image component for WebP caching & optimizations */}
           <Image 
             src={url} 
             alt="Secure Diagram View" 
             fill 
             className="object-contain" 
             priority 
             sizes="(max-width: 768px) 100vw, 800px" 
           />
         </div>
       )}
     </div>
   )
}
