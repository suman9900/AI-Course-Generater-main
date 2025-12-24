import OpenAI from "openai";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/config/db";
import { coursesTable } from "@/config/schema";
import axios from "axios";

// ✅ OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY1,
});

const PROMPT = `
Generate a Learning Course based on the following user details.
Include:
- Course Name
- Description
- Category
- Level
- Banner Image Prompt (modern, flat-style, 2D digital illustration, vibrant color palette)
- Number of Chapters
- Chapter Name, Duration, Topics under each chapter
Respond strictly in JSON format:

Schema:
{
  "course": {
    "name": "string",
    "description": "string",
    "category": "string",
    "level": "string",
    "includeVideo": "boolean",
    "noOfChapters": "number",
    "bannerImagePrompt": "string",
    "chapters": [
      {
        "chapterName": "string",
        "duration": "string",
        "topics": ["string"]
      }
    ]
  }
}
User Input:
`;

export async function POST(req) {
  try {
    const { courseId, ...formData } = await req.json();
    const user = await currentUser();

    // ✅ OpenAI call
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // cheap + fast
      messages: [
        {
          role: "system",
          content: "You are a course generator. Respond ONLY with valid JSON.",
        },
        {
          role: "user",
          content: PROMPT + JSON.stringify(formData),
        },
      ],
      temperature: 0.7,
    });

    const rawText = completion.choices[0].message.content || "";
    const cleanText = rawText.replace(/```json|```/g, "").trim();

    let JSONResp;
    try {
      JSONResp = JSON.parse(cleanText);
    } catch (err) {
      console.error("❌ JSON parsing failed:", err);
      console.log("Raw:", cleanText);
      return NextResponse.json(
        { error: "Invalid JSON from OpenAI" },
        { status: 500 }
      );
    }

    // ✅ Image generation (unchanged)
    const ImagePrompt =
      JSONResp?.course?.bannerImagePrompt ||
      "Modern educational banner with tech-inspired design";

    const BannerImage = await GenerateImage(ImagePrompt);

    // ✅ Save to database
    await db.insert(coursesTable).values({
      ...formData,
      courseJson: JSONResp,
      userEmail: user?.primaryEmailAddress?.emailAddress,
      cid: courseId,
      BannerImage: BannerImage || "/default-banner.jpg",
    });

    console.log("✅ AI Generated Course:", JSONResp.course?.name);

    return NextResponse.json({
      success: true,
      courseId,
      banner: BannerImage || "/default-banner.jpg",
    });
  } catch (error) {
    console.error("❌ Error in POST /generate-course-layout:", error);
    return NextResponse.json(
      { error: "Server error: " + error.message },
      { status: 500 }
    );
  }
}

async function GenerateImage(imagePrompt) {
  try {
    const BASE_URL = "https://aigurulab.tech";
    const result = await axios.post(
      `${BASE_URL}/api/generate-image`,
      {
        width: 1024,
        height: 1024,
        input: imagePrompt,
        model: "flux",
        aspectRatio: "16:9",
      },
      {
        headers: {
          "x-api-key": process.env.OPENAI_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("🖼️ Image generated successfully");
    return result?.data?.image || null;
  } catch (err) {
    console.error(
      "❌ Image generation failed:",
      err.response?.data || err.message
    );
    return null;
  }
}
