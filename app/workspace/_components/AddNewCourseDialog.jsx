import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { Loader2Icon, Sparkle } from 'lucide-react'
import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'
import { useRouter } from 'next/navigation'

function AddNewCourseDialog({ children }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)  // 🔹 Added for dialog control

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    modules: 1,
    includeVideo: false,
    level: "",
    category: ""
  })

  const onHandleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const onGenerate = async () => {
    const courseId = uuidv4()
    try {
      setLoading(true)
      const result = await axios.post('/api/generate-course-layout', {
        ...formData,
        courseId: courseId
      })
      console.log("Generated Course:", result.data)

      // 🔹 Close dialog before redirecting
      setOpen(false)

      // 🔹 Navigate to new course page
      router.push('/workspace/edit-course/' + result.data?.courseId)
    } catch (err) {
      console.log("Error generating course:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Course Using AI</DialogTitle>
          <DialogDescription>
            <div className='flex flex-col gap-4 mt-3'>
              <div>
                <label>Course Title</label>
                <input
                  type="text"
                  placeholder="Enter Course Title"
                  className="w-full border p-2 rounded-md mt-2"
                  onChange={(e) => onHandleInputChange('name', e.target.value)}
                />
              </div>
              <div>
                <label>Course Description</label>
                <Textarea
                  placeholder="Enter Course Description"
                  className="w-full border p-2 rounded-md mt-2 h-32 resize-none overflow-y-auto"
                  onChange={(e) => onHandleInputChange('description', e.target.value)}
                />
              </div>
              <div>
                <label>Number of Modules</label>
                <Input
                  type="number"
                  placeholder="Number of Modules"
                  className="w-full mt-2"
                  onChange={(e) => onHandleInputChange('modules', e.target.value)}
                />
              </div>
              <div className='flex items-center gap-2'>
                <label>Include Video</label>
                <Switch
                  onCheckedChange={() => onHandleInputChange('includeVideo', !formData?.includeVideo)}
                />
              </div>
              <div>
                <label>Difficulty Level</label>
                <Select onValueChange={(value) => onHandleInputChange('level', value)}>
                  <SelectTrigger className="w-full mt-2">
                    <SelectValue placeholder="Difficulty Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label>Category</label>
                <Input
                  placeholder='Category (Separated by comma)'
                  onChange={(e) => onHandleInputChange('category', e.target.value)}
                />
              </div>
              <div className='mt-5'>
                <Button className='w-full' onClick={onGenerate} disabled={loading}>
                  {loading ? <Loader2Icon className='animate-spin' /> : <Sparkle />} Generate Course
                </Button>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default AddNewCourseDialog
