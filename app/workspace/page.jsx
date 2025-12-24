import React from 'react'
import WelcomeBanner from './_components/WelcomeBanner'
import Exitingcourse from './_components/Exitingcourse'
import CourseList from './_components/CourseList'
import EnrolCourseList from './_components/EnrolCourseList'
import QuizStatsGraph from './_components/QuizStatsGraph'

function Workspace() {
  return (
    <div>
      <WelcomeBanner/>
    <Exitingcourse/>
    <EnrolCourseList/>
    <CourseList/>
    <QuizStatsGraph/>
    
    </div>
  )
}

export default Workspace