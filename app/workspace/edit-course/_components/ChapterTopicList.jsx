import React from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

function ChapterTopicList({ course }) {
  const chapters = course?.courseJson?.course?.chapters || [];

  return (
    <div className="mt-16 flex flex-col items-center">
      <h1 className="font-bold text-3xl mb-16 text-center text-gray-800">
        Course Roadmap
      </h1>

      <div className="relative w-full max-w-4xl">
        {/* timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 to-purple-500 h-full rounded-full"></div>

        {chapters.map((chapter, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`flex items-center w-full mb-16 ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`relative bg-white shadow-xl rounded-2xl p-6 w-72 border-t-4 ${
                index % 2 === 0
                  ? "border-blue-400 text-left"
                  : "border-purple-400 text-right"
              }`}
            >
              <h2 className="font-bold text-xl text-gray-800">
                Chapter {index + 1}
              </h2>
              <p className="text-gray-600 text-sm mb-2">
                {chapter.chapterName}
              </p>
              <p className="text-gray-500 text-xs mb-3">
                ⏱ {chapter.duration || "N/A"}
              </p>
              <ul className="text-sm text-gray-700 space-y-1">
                {chapter.topics?.map((topic, i) => (
                  <li key={i}>• {topic}</li>
                ))}
              </ul>
              <div
                className={`absolute top-1/2 transform -translate-y-1/2 ${
                  index % 2 === 0
                    ? "-right-10 bg-blue-400"
                    : "-left-10 bg-purple-400"
                } w-10 h-10 flex items-center justify-center rounded-full text-white shadow-md`}
              >
                <BookOpen size={20} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default ChapterTopicList;
