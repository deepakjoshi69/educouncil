import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';

export async function POST(request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    
    // Calculate total marks and percentage
    const totalMarks = parseInt(data.physics) + parseInt(data.chemistry) + parseInt(data.math);
    const percentage = Math.round((totalMarks / 300) * 100);

    const studentData = {
      clerkId: user.id,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      dateOfBirth: data.dateOfBirth,
      address: data.address,
      mathHS: parseInt(data.mathHS),
      scienceHS: parseInt(data.scienceHS),
      englishHS: parseInt(data.englishHS),
      hindiHS: parseInt(data.hindiHS),
      socialStudiesHS: parseInt(data.socialStudiesHS),
      physics: parseInt(data.physics),
      chemistry: parseInt(data.chemistry),
      math: parseInt(data.math),
      totalMarks,
      percentage,
      firstChoice: data.firstChoice,
      secondChoice: data.secondChoice,
    };

    await db.insert(students).values(studentData);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error creating student:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}