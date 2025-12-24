"use client"
import AppHeader from '@/workspace/_components/AppHeader'
import ChapterListSidebar from '../_components/ChapterListSidebar'
import ChapterContent from '../_components/ChapterContent'
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import axios from 'axios'

function Course() {
    const {courseid}=useParams();
    const [courseInfo,setCourseInfo]=useState();
     useEffect(() => {
    GetEnrolledCourseById();
  }, []);

  const GetEnrolledCourseById = async () => {
    try {
      const result = await axios.get("/api/enroll-course?courseid="+courseid);
      console.log(result.data)
      setCourseInfo(result.data);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error.response?.data || error.message);
    } finally {
     
    }
  };
  return (
    <div>
        <AppHeader hideSidebar={true}/>
        <div className='flex gap-10'>
            <ChapterListSidebar courseInfo={courseInfo}/>
            <ChapterContent courseInfo={courseInfo} refreshData={()=> GetEnrolledCourseById()}/>
        </div>
    </div>
  )
}

export default Course