import { Button } from '@/components/ui/button';
import axios from 'axios';
import { SelectedChapterIndexContext } from 'context/SelectedChapterIndexContext';
import { CheckCircle } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useContext } from 'react';
import YouTube from 'react-youtube';
import { toast } from 'sonner';

function ChapterContent({ courseInfo ,refreshData,enrollCourse}) {
  const { selectedChapterIndex } = useContext(SelectedChapterIndexContext);
  const {courseId}=useParams();
  const courseContent = courseInfo?.courses?.courseContent;
  const selectedChapter = courseContent?.[selectedChapterIndex];
  const videoData = selectedChapter?.youtubeVideo;
  const topics = selectedChapter?.courseData?.topics;
    const markChapterCompleted=async()=>{
        const completedChapter = enrollCourse?.completedChapter;
        if(completedChapter?.length==0)
        {
            completedChapter.push(selectedChapterIndex);
            const result=await axios.put('/api/enroll-course',{
                courseId:courseId,
                completedChapter: completedChapter
            });
            console.log(result);
            refreshData()
            toast.success('chapter completed')
        }
    }
  return (
    <div className='w-7xl h-[calc(100vh-2rem)] overflow-y-auto p-8 md:p-10 space-y-8'>
      {/* Chapter Title */}
      <div className='flex justify-between items-center'>
        <h1 className='text-3xl md:text-4xl font-extrabold text-indigo-600  top-0 bg-white py-2 z-10'>
        {selectedChapterIndex + 1}. {selectedChapter?.courseData?.chapterName || "No Chapter Selected"}
      </h1>
      <Button onClick={markChapterCompleted}><CheckCircle/>Mark as complete</Button>
      </div>
      

      {/* Videos Section */}
      {videoData?.length > 0 && (
        <div>
          <h2 className='text-2xl font-semibold text-gray-700 mb-4'>🎬 Videos</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {videoData.map((video, index) => index < 2 && (
              <div 
                key={index} 
                className='shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300'
              >
                <YouTube
                  videoId={video?.videoId}
                  opts={{
                    height: '260',
                    width: '100%',
                    playerVars: { modestbranding: 1 },
                  }}
                  className="rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Topics Section */}
      {topics?.length > 0 && (
        <div>
          <h2 className='text-2xl font-semibold text-gray-700 mb-6'>📚 Topics</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {topics.map((topic, index) => (
              <div 
                key={index} 
                className='bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100'
              >
                <h3 className='text-xl font-bold text-indigo-700 mb-3'>{topic?.topic || "Untitled Topic"}</h3>
                <div 
                  className='prose max-w-none text-gray-800 overflow-y-auto max-h-64'
                  dangerouslySetInnerHTML={{ __html: topic?.content }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fallback if no topics or videos */}
      {!topics?.length && !videoData?.length && (
        <p className='text-gray-500 italic'>No content available for this chapter.</p>
      )}
    </div>
  );
}

export default ChapterContent;
