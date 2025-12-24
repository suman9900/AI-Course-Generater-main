"use client"
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation';
import axios from 'axios';
import CourseInfo from '../_components/CourseInfo';
import ChapterTopicList from '../_components/ChapterTopicList';
import { Loader2 } from 'lucide-react';

function EditCourse({viewCourse=false}) {
  const { courseid } = useParams();
  const [loading, setLoading] = useState(false);
  const [courseInfo, setCourseInfo] = useState(null);

  console.log("Editing Course ID:", courseid);

  useEffect(() => {
    GetCourseInfo();
  }, []);

  const GetCourseInfo = async () => {
    try {
      setLoading(true);
      const result = await axios.get('/api/courses?courseid=' + courseid);
      console.log("Course Info:", result.data);
      setCourseInfo(result.data);
    } catch (error) {
      console.error("Error fetching course:", error);
    } finally {
      setLoading(false);
    }
  };

   // 👇 Centered loading spinner
    if (loading)
      return (
        <div className="flex items-center justify-center h-[80vh]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
            <p className="text-gray-600 text-lg font-medium">Loading enrolled courses...</p>
          </div>
        </div>
      );
  
    

  return (
    <div>
      {courseInfo ? (
        <CourseInfo course={courseInfo} viewCourse={viewCourse}/>
        
      ) : (
        <div>No course found.</div>
      )}
      <ChapterTopicList course={courseInfo} />
     
    </div>
  );
}

export default EditCourse;
