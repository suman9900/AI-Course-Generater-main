import { db } from '@/config/db';
import { adminTable } from '@/config/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

// LOGIN: GET with query params ?email=...&password=...
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');
    const password = searchParams.get('password');

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password required' }, { status: 400 });
    }

    const admins = await db.select().from(adminTable).where(eq(adminTable.email, email));
    const admin = admins[0];

    if (!admin) {
      return NextResponse.json({ message: 'Admin not found' }, { status: 404 });
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return NextResponse.json({ message: 'Invalid password' }, { status: 401 });
    }

    return NextResponse.json({ message: 'Login successful', admin: { id: admin.id, username: admin.username } });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Server error', error: err.message }, { status: 500 });
  }
}

// SIGNUP: POST with body {username, email, password}
export async function POST(req) {
  try {
    const { username, email, password } = await req.json();

    // Check if email already exists
    const existing = await db.select().from(adminTable).where(eq(adminTable.email, email));
    if (existing.length > 0) {
      return NextResponse.json({ message: 'Email already registered' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.insert(adminTable).values({
      username,
      email,
      password: hashedPassword,
    }).returning();

    return NextResponse.json({ message: 'Signup successful', admin: result[0] });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Signup failed', error: err.message }, { status: 500 });
  }
}
