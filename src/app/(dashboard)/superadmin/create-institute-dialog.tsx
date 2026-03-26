"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createInstitute } from "@/actions/institutes"
import { toast } from "sonner"
import { Plus, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

export function CreateInstituteDialog() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function onSubmit(formData: FormData) {
    setIsLoading(true)
    const result = await createInstitute(formData)
    setIsLoading(false)
    
    if (result?.error) {
      toast.error(result.error)
    } else {
      toast.success("Institute created successfully")
      setOpen(false)
      setTimeout(() => {
        router.refresh()
      }, 100)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 bg-sky-500 hover:bg-sky-600 rounded-full px-6 text-white border-0">
        <Plus className="mr-2 h-4 w-4" /> Add Institute
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form action={onSubmit}>
          <DialogHeader>
            <DialogTitle>Create Institute</DialogTitle>
            <DialogDescription>
              Add a new institute to the platform. You can assign an admin immediately.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Institute Name</Label>
              <Input id="name" name="name" placeholder="Excel Academy" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" name="address" placeholder="123 Education Lane" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="admin_id">Admin Profile ID (UUID)</Label>
              <Input id="admin_id" name="admin_id" placeholder="Optional initially..." />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading} className="bg-sky-500 hover:bg-sky-600">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
