import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import StudentDashboard from '@/components/StudentDashboard';
import StudentForm from '@/components/StudentForm';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const user = await currentUser();
  
  if (!user) {
    redirect('/sign-in');
  }

  // ✅ DEBUGGING STEP: Log the user object to the terminal.
  console.log("--- User Data on Dashboard ---");
  console.log(user);
  console.log("Public Metadata:", user.publicMetadata);
  console.log("----------------------------");

  const isAdmin = user.publicMetadata?.role === 'admin';

  if (isAdmin) {
    console.log("User is an admin, redirecting to /admin");
    redirect('/admin');
  }

  // --- Student logic continues below ---

  const plainUser = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.emailAddresses[0]?.emailAddress || '',
  };

  const existingStudentArr = await db.select().from(students).where(eq(students.clerkId, user.id)).limit(1);
  
  if (existingStudentArr.length === 0) {
    return <StudentForm user={plainUser} />;
  }
  
  const studentData = existingStudentArr[0];

  const plainStudent = {
    ...studentData,
    createdAt: studentData.createdAt.toISOString(),
    updatedAt: studentData.updatedAt.toISOString(),
  };

  return <StudentDashboard student={plainStudent} user={plainUser} />;
}