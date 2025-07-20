import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function POST(request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { studentId } = await request.json();

    await db
      .update(students)
      .set({
        branchAccepted: true,
        allocationStatus: 'accepted',
        updatedAt: new Date()
      })
      .where(eq(students.id, studentId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error accepting branch:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}