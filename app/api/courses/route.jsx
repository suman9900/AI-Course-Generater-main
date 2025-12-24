import { NextResponse } from 'next/server';
import { db } from '@/config/db';
import { coursesTable } from '@/config/schema';
import { eq } from 'drizzle-orm';
import { currentUser } from '@clerk/nextjs/server'; // ✅ Correct import

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const courseid = searchParams.get('courseid');
    const user = await currentUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (courseid) {
      // ✅ Fetch a single course by courseid
      const result = await db
        .select()
        .from(coursesTable)
        .where(eq(coursesTable.cid, courseid));

      if (result.length === 0) {
        return NextResponse.json({ error: "Course not found" }, { status: 404 });
      }

      return NextResponse.json(result[0], { status: 200 });
    } else {
      // ✅ Fetch all courses for the current user
      const result = await db
        .select()
        .from(coursesTable)
        .where(eq(coursesTable.userEmail, user.primaryEmailAddress?.emailAddress));

      return NextResponse.json(result, { status: 200 });
    }
  } catch (error) {
    console.error("❌ Error fetching course:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
  }
}
