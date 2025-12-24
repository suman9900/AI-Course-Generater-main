"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  BookOpen,
  TrendingUp,
  Youtube,
  RotateCcw,
  Sparkles,
} from "lucide-react";

export default function Quiz() {
  const { courseid } = useParams();
  const [courseinfo, setCourseInfo] = useState();
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GetEnrolledCourseById();
  }, []);

  const GetEnrolledCourseById = async () => {
    try {
      const result = await axios.get("/api/enroll-course?courseid=" + courseid);
      console.log(result.data);
      setCourseInfo(result.data);

      const c = result.data?.courses;
      if (c?.name && c?.category && c?.level) {
        setTopic(`${c.name} ${c.category} (${c.level})`);
      }
    } catch (error) {
      console.error(
        "Error fetching enrolled courses:",
        error.response?.data || error.message
      );
    }
  };

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      setQuestions(data.questions || []);
      setAnswers({});
      setResults([]);
      setWrong([]);
      setSubmitted(false);
      setStartTime(Date.now());
    } catch (error) {
      console.error("Error generating questions:", error);
    }
    setLoading(false);
  };

  const submit = async () => {
  setLoading(true);
  try {
    const res = await fetch("http://127.0.0.1:5000/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, questions, answers }),
    });
    const data = await res.json();
    setWrong(data.wrong || []);
    setResults(data.results || []);
    setEndTime(Date.now());
    setSubmitted(true);

    // 🧮 Calculate stats
    const correctCount = data.results.filter(r => r.is_correct).length;
    const totalQuestions = data.results.length;
    const accuracy = Math.round((correctCount / totalQuestions) * 100);
    const timeTaken = Math.round((Date.now() - startTime) / 1000);

    // 🧠 Save in DB
    await axios.post("/api/quiz-results", {
      userEmail: courseinfo?.enrollCourse?.userEmail, // or use your auth system email
      courseId: courseid,
      accuracy,
      correctCount,
      totalQuestions,
      timeTaken,
      results: data.results,
    });

  } catch (error) {
    console.error("Error evaluating answers:", error);
  }
  setLoading(false);
};


  const correctCount = results.filter((r) => r.is_correct).length;
  const total = results.length || questions.length;
  const timeTaken =
    startTime && endTime ? Math.round((endTime - startTime) / 1000) : 0;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const answeredCount = Object.keys(answers).length;

  // 🧠 Render before submission
  if (!submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
        <div className="bg-white w-full max-w-3xl shadow-lg rounded-xl p-8 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-blue-600 w-8 h-8" />
            <h1 className="text-2xl font-bold text-gray-800">
              AI Mock Test Platform
            </h1>
          </div>
          <p className="text-gray-500 mb-8">
            Master your knowledge with adaptive testing powered by AI.
          </p>

          {questions.length === 0 && (
            <div className="text-center">
              <Sparkles className="mx-auto text-yellow-500 w-10 h-10 mb-3" />
              <h2 className="text-xl font-semibold mb-2">
                Ready to Start Your Test?
              </h2>
              <p className="text-gray-500 mb-4">
                Topic automatically generated from your course.
              </p>

              <div className="flex gap-2 justify-center items-center mb-4">
                <input
                  value={topic}
                  readOnly
                  className="px-4 py-2 border rounded-md w-2/3 bg-gray-100 text-gray-700 text-center"
                />
                <button
                  onClick={generate}
                  disabled={!topic || loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
                >
                  {loading ? "Generating..." : "Generate Test"}
                </button>
              </div>
              <p className="text-sm text-gray-400">
                💡 The AI will create questions based on your course.
              </p>
            </div>
          )}

          {questions.length > 0 && (
            <div>
              <div className="mb-6">
                <h3 className="font-semibold text-lg text-gray-800 mb-2">
                  Topic: {topic}
                </h3>
                <div className="bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${(answeredCount / total) * 100}%` }}
                  ></div>
                </div>
                <p className="text-right text-sm text-gray-500 mt-1">
                  {answeredCount}/{total} answered
                </p>
              </div>

              {questions.map((q, index) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-lg p-5 mb-4 shadow-sm hover:shadow-md transition"
                >
                  <h4 className="font-medium mb-3">
                    {index + 1}. {q.question}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {q.options.map((opt, i) => (
                      <label
                        key={i}
                        className={`p-2 border rounded-md cursor-pointer transition ${
                          answers[index] === i
                            ? "bg-blue-100 border-blue-600"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${index}`}
                          className="mr-2"
                          onChange={() =>
                            setAnswers({ ...answers, [index]: i })
                          }
                          checked={answers[index] === i}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <div className="text-center mt-6">
                <button
                  onClick={submit}
                  disabled={answeredCount < total || loading}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow transition"
                >
                  {loading
                    ? "Evaluating..."
                    : answeredCount < total
                    ? `Answer ${
                        total - answeredCount
                      } more question${total - answeredCount > 1 ? "s" : ""}`
                    : "Submit Test"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ✅ Results Screen
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <div className="bg-white w-full max-w-3xl shadow-lg rounded-xl p-8 border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="text-green-600 w-8 h-8" />
          <h1 className="text-2xl font-bold text-gray-800">Test Results</h1>
        </div>

        <div className="bg-gray-100 p-4 rounded-md mb-6">
          <p className="text-lg">
            ✅ Correct: <strong>{correctCount}</strong> / {total}
          </p>
          <p>🎯 Accuracy: {percentage}%</p>
          <p>⏱️ Time Taken: {timeTaken}s</p>
        </div>

        <div className="space-y-4">
          {results.map((r, i) => (
            <div
              key={i}
              className={`p-4 rounded-lg border ${
                r.is_correct
                  ? "border-green-400 bg-green-50"
                  : "border-red-400 bg-red-50"
              }`}
            >
              <p className="font-medium mb-1">
                {i + 1}. {r.question}
              </p>
              <p className="text-sm">
                <strong>Your answer:</strong> {r.selected_option}
              </p>
              <p className="text-sm">
                <strong>Correct answer:</strong> {r.correct_option}
              </p>
              <p className="italic text-gray-600 mt-1">{r.explanation}</p>
            </div>
          ))}
        </div>

        {wrong.length > 0 && (
          <div className="mt-8">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Youtube className="text-red-500" /> Related YouTube Videos
            </h3>
            <div className="flex flex-col gap-2">
              {wrong.map((w, i) => (
                <a
                  key={i}
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                    `${topic} ${w.question}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm"
                >
                  🎥 Learn: {w.question.slice(0, 80)}...
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <button
            onClick={() => {
              setSubmitted(false);
              setQuestions([]);
              setAnswers({});
              setResults([]);
              setWrong([]);
              setTopic("");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow font-semibold transition flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-5 h-5" /> Restart Test
          </button>
        </div>
      </div>
    </div>
  );
}
