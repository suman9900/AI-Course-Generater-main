"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";

export default function QuizStatsGraph() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get("/api/quiz-results");
        // ✅ Transform data for Recharts (include createdAt)
        const formatted = res.data.map((r) => ({
          courseId: r.courseId,
          courseName: r.courseName || "Unknown Course",
          accuracy: r.accuracy,
          correct: r.correctCount,
          total: r.totalQuestions,
          time: r.timeTaken,
          date: new Date(r.createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        }));
        setData(formatted);
      } catch (error) {
        if (error.response) {
          console.error(
            "API responded with error:",
            error.response.status,
            error.response.data
          );
        } else {
          console.error("Error loading quiz results:", error.message);
        }
      }
    };

    fetchResults();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 shadow-lg rounded-2xl p-8 mt-8 border border-gray-100">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        📊 Quiz Performance Overview
      </h2>
      <p className="text-gray-500 text-sm mb-6">
        Track your accuracy, correct answers, and total questions by course.
      </p>

      {data.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No quiz data available yet.
        </p>
      ) : (
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 40, left: 0, bottom: 40 }}
              barCategoryGap="15%"
            >
              <defs>
                {/* 🎨 Nice gradient fills */}
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.2} />
                </linearGradient>
                <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.2} />
                </linearGradient>
                <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.2} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              {/* ✅ Course name + date on X-axis */}
              <XAxis
                dataKey="courseName"
                tick={{ fontSize: 12, fill: "#374151" }}
                interval={0}
                angle={-15}
                textAnchor="end"
              >
                <LabelList dataKey="date" position="bottom" />
              </XAxis>
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  borderRadius: "10px",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                }}
                formatter={(value, name, props) => {
                  if (name === "accuracy") return [`${value}%`, "Accuracy"];
                  if (name === "correct") return [value, "Correct Answers"];
                  if (name === "total") return [value, "Total Questions"];
                  return [value, name];
                }}
                labelFormatter={(label, payload) => {
                  const course = payload && payload[0]?.payload;
                  return `${course.courseName} (${course.date})`;
                }}
              />
              <Legend verticalAlign="top" />
              <Bar dataKey="accuracy" fill="url(#blueGradient)" name="Accuracy (%)">
                <LabelList dataKey="accuracy" position="top" fontSize={10} />
              </Bar>
              <Bar dataKey="correct" fill="url(#greenGradient)" name="Correct Answers">
                <LabelList dataKey="correct" position="top" fontSize={10} />
              </Bar>
              <Bar dataKey="total" fill="url(#orangeGradient)" name="Total Questions">
                <LabelList dataKey="total" position="top" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
