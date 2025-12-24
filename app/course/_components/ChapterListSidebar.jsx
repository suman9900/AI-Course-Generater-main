import React, { useContext } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SelectedChapterIndexContext } from 'context/SelectedChapterIndexContext';

function ChapterListSidebar({courseInfo}) {
    const course=courseInfo?.courses;
    const enrollCourse = courseInfo?.enrollCourse;
    const courseContent= courseInfo?.courses?.courseContent;
     const {selectedChapterIndex, setSelectedChapterIndex} = useContext(SelectedChapterIndexContext)
  return (
    <div className='w-80 bg-secondary h-screen p-5'>
        <h2 className='my-3 font-bold text-2xl'>
            Chapters ({courseContent?.length || 0})

        </h2>
        <Accordion type="single" collapsible>
  {courseContent?.map((chapter, index) => (
          <AccordionItem value={chapter?.courseData?.chapterName} key={index} onClick={()=>setSelectedChapterIndex(index)}>
            <AccordionTrigger className='text-0.3xl font-medium'>
                <h2>
              {index+1}.{chapter?.courseData?.chapterName}</h2>
            </AccordionTrigger>
            <AccordionContent>
              <div className=''>
                 {Array.isArray(chapter?.courseData?.topics) && chapter.courseData.topics.length > 0 ? (
                  chapter.courseData.topics.map((topic, i) => (
                    <h3 key={i} className="ml-4 text-sm p-2 bg-white my-1 rounded-lg">
                      • {topic?.topic || "Untitled Topic"}
                    </h3>
                  ))
                ) : (
                  <p className="ml-4 text-gray-500 text-sm">No topics available</p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
  
</Accordion>    
    </div>
  )
}

export default ChapterListSidebar