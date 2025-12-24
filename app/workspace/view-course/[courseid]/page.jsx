import React from 'react'
import EditCourse from '../../edit-course/[courseid]/page'
function ViewCourse() {
  return (
    <div>
      <EditCourse viewCourse={true}/>
    </div>
  )
}

export default ViewCourse