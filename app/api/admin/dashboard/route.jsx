import { db } from '@/config/db';
import { usersTable, coursesTable } from '@/config/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const students = await db.select().from(usersTable);

    const results = await Promise.all(
      students.map(async (student) => {
        const courses = await db
          .select()
          .from(coursesTable)
          .where(eq(coursesTable.userEmail, student.email));
        return {
          id: student.id,
          name: student.name,
          email: student.email,
          coursesGenerated: courses.length,
        };
      })
    );

    return Response.json(results);
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}
