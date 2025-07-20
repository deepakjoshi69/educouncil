import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function POST(request) {
  try {
    const user = await currentUser();
    if (!user || !user.emailAddresses[0]?.emailAddress.includes('admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { studentId, branch } = await request.json();

    await db
      .update(students)
      .set({
        allocatedBranch: branch,
        allocationStatus: 'allocated',
        updatedAt: new Date()
      })
      .where(eq(students.id, studentId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error allocating branch:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}