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
import { createCourse } from "@/actions/admin"
import { toast } from "sonner"
import { Plus, Loader2 } from "lucide-react"

export function CreateCourseDialog() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(formData: FormData) {
    setIsLoading(true)
    const result = await createCourse(formData)
    setIsLoading(false)
    
    if (result?.error) {
      toast.error(result.error)
    } else {
      toast.success("Course created successfully")
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 bg-sky-500 hover:bg-sky-600 rounded-full px-6 text-white border-0">
        <Plus className="mr-2 h-4 w-4" /> Create Course
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form action={onSubmit}>
          <DialogHeader>
            <DialogTitle>Create Course</DialogTitle>
            <DialogDescription>
              Define a new course offering for your institute.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Course Title</Label>
              <Input id="title" name="title" placeholder="e.g. Class 10 Foundation" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="duration">Duration</Label>
              <Input id="duration" name="duration" placeholder="e.g. 6 Months" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="fee_amount">Total Fee (₹)</Label>
              <Input id="fee_amount" name="fee_amount" type="number" placeholder="15000" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" placeholder="Optional details..." />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isLoading} className="bg-sky-500 hover:bg-sky-600 text-white border-0">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Course
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
