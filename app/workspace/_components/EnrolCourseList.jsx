"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PlayCircle, Loader2 } from "lucide-react"; // 👈 added Loader2 for spinner icon
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

function EnrolCourseList() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    GetEnrolledCourse();
  }, []);

  const GetEnrolledCourse = async () => {
    try {
      const result = await axios.get("/api/enroll-course/");
      setEnrolledCourses(result.data);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error.response?.data || error.message);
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

  if (!enrolledCourses.length)
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <p className="text-gray-500 text-lg">You have not enrolled in any courses yet.</p>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">My Enrolled Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrolledCourses.map((item, index) => {
          const course = item.courses;
          const completedChapters = item.completedChapters?.length || 0;
          const totalChapters = course.courseContent?.length || 1;
          const progressPercent = Math.round((completedChapters / totalChapters) * 100);

          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
            >
              {/* Course Banner */}
              <div className="relative h-48 w-full">
                <img
                  src={course.BannerImage || "/default-banner.jpg"}
                  alt={course.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Course Details */}
              <div className="p-5 flex flex-col justify-between h-[250px]">
                <div>
                  <h2 className="text-xl font-semibold line-clamp-1">{course.name}</h2>
                  <p className="text-gray-500 mt-2 text-sm line-clamp-2">{course.description}</p>

                  <div className="flex gap-3 mt-4 text-sm text-gray-600">
                    <span className="bg-indigo-50 px-2 py-1 rounded-md">{course.level}</span>
                    <span className="bg-amber-50 px-2 py-1 rounded-md">{course.modules} Modules</span>
                    <span className="bg-yellow-50 px-2 py-1 rounded-md">AI-Powered</span>
                  </div>

                  {/* Progress Text */}
                  <div className="mt-3 text-sm font-medium text-gray-700">
                    Progress: {completedChapters}/{totalChapters} chapters ({progressPercent}%)
                  </div>

                  {/* Progress Bar */}
                  <Progress value={progressPercent} className="mt-1" />
                </div>

                {/* Continue Button */}
                <div className="mt-4">
                  <Link href={`/workspace/view-course/${course?.cid}`}>
                    <Button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white flex items-center justify-center gap-2">
                      <PlayCircle size={18} /> Continue Learning
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EnrolCourseList;
