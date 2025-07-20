import { NextResponse } from 'next/server';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { currentUser } from '@clerk/nextjs/server';

export async function POST(request) {
  try {
    // Security check to ensure only an admin can perform this action
    const user = await currentUser();
    if (!user || user.publicMetadata?.role !== 'admin') {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await request.json();
    const { studentId } = body;

    if (!studentId) {
      return new NextResponse('Student ID is required', { status: 400 });
    }

    // Update the student's record to confirm payment
    const [updatedStudent] = await db.update(students)
      .set({
        paymentVerified: true,
        allocationStatus: 'confirmed',
      })
      .where(eq(students.id, studentId))
      .returning();

    if (!updatedStudent) {
      return new NextResponse('Student not found', { status: 404 });
    }

    return NextResponse.json(updatedStudent);
  } catch (error) {
    console.error('[VERIFY_PAYMENT_ERROR]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
