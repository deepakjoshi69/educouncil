import { NextResponse } from 'next/server';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function POST(request) {
  try {
    const body = await request.json();
    const { studentId, receiptUrl } = body;

    if (!studentId || !receiptUrl) {
      return new NextResponse('Student ID and Receipt URL are required', { status: 400 });
    }

    // Update the student's record with the receipt URL and a new status
    const [updatedStudent] = await db.update(students)
      .set({
        paymentReceiptUrl: receiptUrl,
        allocationStatus: 'payment_pending', // A new status for verification
      })
      .where(eq(students.id, studentId))
      .returning();

    if (!updatedStudent) {
      return new NextResponse('Student not found', { status: 404 });
    }

    return NextResponse.json(updatedStudent);
  } catch (error) {
    console.error('[UPLOAD_PAYMENT_ERROR]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
