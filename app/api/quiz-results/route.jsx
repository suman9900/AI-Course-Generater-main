// app/api/quiz-results/route.js
import { db } from "@/config/db";
import { quizResultsTable,coursesTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq, and, desc } from "drizzle-orm";
import { NextResponse } from "next/server";


export async function POST(req) {
  try {
    const body = await req.json();
    const {
      userEmail,
      courseId,
      accuracy,
      correctCount,
      totalQuestions,
      timeTaken,
      results,
    } = body;

    await db.insert(quizResultsTable).values({
      userEmail,
      courseId,
      accuracy,
      correctCount,
      totalQuestions,
      timeTaken,
      results,
    });

    return NextResponse.json(
      { success: true, message: "Quiz result saved!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error saving quiz result:", error);
    return NextResponse.json(
      { error: "Failed to save quiz result" },
      { status: 500 }
    );
  }
}


export async function GET(req) {
  try {
    const user = await currentUser();

    if (!user) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    const email = user.emailAddresses[0].emailAddress;

    // ✅ Fetch all quiz results for this user
    const quizResults = await db
      .select()
      .from(quizResultsTable)
      .where(eq(quizResultsTable.userEmail, email))
      .orderBy(desc(quizResultsTable.createdAt));

    if (!quizResults.length) {
      return NextResponse.json([], { status: 200 });
    }

    // ✅ Extract unique courseIds
    const courseIds = [...new Set(quizResults.map((r) => r.courseId))];

    // ✅ Fetch matching courses for those courseIds and the same user email
    const courses = await db
      .select({
        cid: coursesTable.cid,
        name: coursesTable.name,
      })
      .from(coursesTable)
      .where(eq(coursesTable.userEmail, email));

    // ✅ Map course info into quiz results
    const resultsWithCourseNames = quizResults.map((result) => {
      const course = courses.find((c) => c.cid === result.courseId);
      return {
        ...result,
        courseName: course ? course.name : "Unknown Course",
      };
    });

    return NextResponse.json(resultsWithCourseNames, { status: 200 });
  } catch (error) {
    console.error("❌ Error fetching quiz results with courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch quiz results" },
      { status: 500 }
    );
  }
}