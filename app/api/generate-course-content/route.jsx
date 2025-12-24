import OpenAI from "openai";
import { NextResponse } from "next/server";
import axios from "axios";
import { coursesTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";

// ✅ OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY1,
});

const PROMPT = `Based on the following chapter information, generate detailed content for **each topic** in HTML format.
The content should be educational and comprehensive.
Respond **only** in JSON format using the exact schema below.

Required JSON Schema:
{
  "chapterName": "string",
  "topics": [
    {
      "topic": "string",
      "content": "string (HTML)"
    }
  ]
}

User Input:
`;

const MAX_RETRIES = 3;

// ✅ OpenAI content generator
async function generateContentWithRetry(chapter) {
  let retries = MAX_RETRIES;

  while (retries > 0) {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.7,
        messages: [
          {
            role: "system",
            content:
              "You generate structured course content. Output ONLY valid JSON.",
          },
          {
            role: "user",
            content: PROMPT + JSON.stringify(chapter),
          },
        ],
      });

      const rawText = completion.choices[0].message.content || "";
      const cleanText = rawText.replace(/```json|```/g, "").trim();

      return JSON.parse(cleanText);
    } catch (err) {
      retries--;
      console.error("⚠️ Retry error:", err.message);

      if (retries === 0) {
        return {
          chapterName: chapter.chapterName,
          topics: [],
          error: "Failed to generate content",
        };
      }
    }
  }
}

export async function POST(request) {
  try {
    const { courseJson, courseTitle, courseid } = await request.json();

    if (!courseJson?.chapters?.length) {
      return NextResponse.json(
        { error: "No chapters provided" },
        { status: 400 }
      );
    }

    const courseContent = await Promise.all(
      courseJson.chapters.map(async (chapter) => {
        const courseData = await generateContentWithRetry(chapter);
        const youtubeVideo = await GetYoutubeVideo(chapter.chapterName);

        return {
          youtubeVideo,
          courseData,
        };
      })
    );

    // ✅ Save to DB
    await db
      .update(coursesTable)
      .set({ courseContent })
      .where(eq(coursesTable.cid, courseid));

    return NextResponse.json({
      courseName: courseTitle,
      courseId: courseid,
      content: courseContent,
    });
  } catch (error) {
    console.error("❌ Error in generate-course-content:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}

// ✅ YouTube fetch
const YOUTUBE_BASE_URL = "https://www.googleapis.com/youtube/v3/search";

async function GetYoutubeVideo(topic) {
  try {
    const params = {
      part: "snippet",
      q: topic,
      maxResults: 1,
      type: "video",
      key: process.env.YOUTUBE_API_KEY,
    };

    const resp = await axios.get(YOUTUBE_BASE_URL, { params });

    return (resp.data.items || []).map((item) => ({
      videoId: item.id?.videoId,
      title: item.snippet?.title,
    }));
  } catch (error) {
    console.error("❌ YouTube error:", error.message);
    return [];
  }
}
