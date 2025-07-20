import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { db } from '@/lib/database';
import { students } from '@/lib/schema';
import { desc, count } from 'drizzle-orm';
import AdminDashboard from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

// The page now accepts 'searchParams' to get the current page from the URL
export default async function AdminPage({ searchParams }) {
  const user = await currentUser();
  
  if (!user || user.publicMetadata?.role !== 'admin') {
    redirect('/');
  }

  // --- Pagination Logic ---
  const page = parseInt(searchParams.page) || 1;
  const limit = 10; // Show 10 students per page
  const offset = (page - 1) * limit;

  // Get a page of students instead of all of them
  const studentsPage = await db
    .select()
    .from(students)
    .orderBy(desc(students.totalMarks))
    .limit(limit)
    .offset(offset);
  
  // Also get the total count of students for the "Next Page" button
  const totalStudentsResult = await db.select({ value: count() }).from(students);
  const totalStudents = totalStudentsResult[0].value;

  const plainUser = {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.emailAddresses[0]?.emailAddress || '',
  };

  const plainStudents = studentsPage.map(student => ({
    ...student,
    createdAt: student.createdAt.toISOString(),
    updatedAt: student.updatedAt.toISOString(),
  }));

  return (
    <AdminDashboard 
      students={plainStudents} 
      user={plainUser} 
      totalStudents={totalStudents}
      page={page}
      limit={limit}
    />
  );
}
