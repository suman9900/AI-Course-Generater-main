import React from 'react';

function Exitingcourse() {
  const courses = [
    { id: 1, title: 'Introduction to AI', level: 'Beginner', color: 'from-indigo-500 to-blue-500' },
    { id: 2, title: 'Data Structures & Algorithms', level: 'Intermediate', color: 'from-green-500 to-teal-500' },
    { id: 3, title: 'Web Development with React', level: 'Intermediate', color: 'from-pink-500 to-red-500' },
    { id: 4, title: 'Machine Learning Basics', level: 'Advanced', color: 'from-purple-500 to-indigo-500' },
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Available Courses</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className={`bg-gradient-to-r ${course.color} text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300`}
          >
            <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
            <p className="text-sm opacity-90 mb-4">Level: {course.level}</p>
            <button className="bg-white text-gray-800 px-4 py-2 rounded-full font-medium hover:bg-gray-100 transition">
              Start Learning
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Exitingcourse;
