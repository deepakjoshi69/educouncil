import { NextResponse } from 'next/server';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { eq } from 'drizzle-orm';

// This function handles the PATCH request to allocate a branch to a student.
export async function PATCH(request, { params }) {
  try {
    const { studentId } = params;
    const body = await request.json();
    const { branch } = body;

    if (!studentId || !branch) {
      return new NextResponse('Student ID and branch are required', { status: 400 });
    }

    // Update the student's record in the database
    const [updatedStudent] = await db.update(students)
      .set({
        allocatedBranch: branch,
        allocationStatus: 'allocated' // Change status from 'pending' to 'allocated'
      })
      .where(eq(students.id, studentId))
      .returning();

    if (!updatedStudent) {
      return new NextResponse('Student not found', { status: 404 });
    }

    return NextResponse.json(updatedStudent);
  } catch (error) {
    console.error('[STUDENT_ALLOCATE_ERROR]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
