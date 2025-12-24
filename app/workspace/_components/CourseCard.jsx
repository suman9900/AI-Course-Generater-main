'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { BookOpen, Layers, PlayCircle, Sparkle, Star } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';  // ✅ Correct import

function CourseCard({ course }) {
  const courseJson = course?.courseJson?.course;
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // ✅ Initialize router

  const onGo = () => {
    router.push(`/workspace/edit-course/${course?.cid}`); // ✅ Navigate programmatically
  };

  const onEnrollCourse = async () => {
    try {
      setLoading(true);
      const result = await axios.post('/api/enroll-course', {
        courseId: course?.cid,
      });

      if (result.data.resp) {
        toast.warning("Already Enrolled");
        return;
      }

      toast.success("Enrolled Successfully");
      console.log('Enrolled!');
    } catch (e) {
      console.error('Server side error:', e.response?.data || e.message || e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:-translate-y-2 relative">
      {/* Banner Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={course?.BannerImage || '/default-banner.jpg'}
          alt={course?.name || 'Course Banner'}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-3 left-3 bg-white/90 text-xs px-3 py-1 rounded-full font-semibold text-gray-800 shadow-sm">
          {course?.category || 'General'}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between h-[270px] relative z-10">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors duration-300">
            {course?.name}
          </h3>
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
            {course?.description || 'No description provided.'}
          </p>

          {/* Course Info */}
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-medium text-gray-600">
            <span className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md">
              <Layers className="h-4 w-4 text-amber-500" />
              {course?.modules || 0} Modules
            </span>
            <span className="flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded-md">
              <BookOpen className="h-4 w-4 text-indigo-500" />
              {course?.level || 'Beginner'}
            </span>
            <span className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-md">
              <Star className="h-4 w-4 text-yellow-400" />
              AI-Powered
            </span>
          </div>
        </div>

        {/* Footer Button */}
        <div className="mt-6">
          {course?.courseContent?.length > 0 ? (
            <Button
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-2 text-lg shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300"
              onClick={onEnrollCourse}
            >
              {loading ? (
                "Enrolling..."
              ) : (
                <>
                  <Sparkle /> <PlayCircle /> Enroll Course
                </>
              )}
            </Button>
          ) : (
            <Button className='w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-2 text-lg shadow-md hover:shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300' onClick={onGo}>Generate Content</Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
