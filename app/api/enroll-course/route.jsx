import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/config/db";
import { coursesTable, enrollCourseTable } from "@/config/schema";
import { and, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { courseId } = await req.json();
    const user = await currentUser();

    if (!user?.primaryEmailAddress?.emailAddress) {
      return NextResponse.json({ error: "User not authenticated" }, { status: 401 });
    }

    const userEmail = user.primaryEmailAddress.emailAddress;

    // Check if already enrolled
    const enrollCourses = await db
      .select()
      .from(enrollCourseTable)
      .where(
        and(
          eq(enrollCourseTable.userEmail, userEmail),
          eq(enrollCourseTable.cid, courseId)
        )
      );

    if (enrollCourses.length === 0) {
      const result = await db
        .insert(enrollCourseTable)
        .values({
          cid: courseId,
          userEmail,
          completedChapters: [],
        })
        .returning();

      return NextResponse.json({ success: true, data: result });
    }

    return NextResponse.json({ success: false, message: "Already Enrolled" });
  } catch (error) {
    console.error("Enroll Course API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


export async function GET(req) {
  try {
    const user = await currentUser();
    const { searchParams } = new URL(req.url);
    const courseid = searchParams.get('courseid');

    let result;

    if (courseid) {
      result = await db
        .select()
        .from(coursesTable)
        .innerJoin(enrollCourseTable, eq(coursesTable.cid, enrollCourseTable.cid))
        .where(
          and(
            eq(enrollCourseTable.userEmail, user?.primaryEmailAddress.emailAddress),
            eq(enrollCourseTable.cid, courseid)
          )
        )
        .orderBy(desc(enrollCourseTable.id));

      return NextResponse.json(result[0]);
    } else {
      result = await db
        .select()
        .from(coursesTable)
        .innerJoin(enrollCourseTable, eq(coursesTable.cid, enrollCourseTable.cid))
        .where(eq(enrollCourseTable.userEmail, user?.primaryEmailAddress.emailAddress))
        .orderBy(desc(enrollCourseTable.id));
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("GET Enroll Course API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req){
  const {completedChapter,courseId}=await req.json();
  const user=await currentUser();

  const result= await db.update(enrollCourseTable).set({
    completedChapters:completedChapter
  }).where(and(eq(enrollCourseTable.cid,courseId),
eq(enrollCourseTable.userEmail,user?.primaryEmailAddress?.emailAddress)))
.returning(enrollCourseTable)

return NextResponse.json(result)
}