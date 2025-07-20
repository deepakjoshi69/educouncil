import Link from 'next/link';
import { GraduationCap, Users, Shield, BookOpen } from 'lucide-react';
import Header from '@/components/Header'; // Import the new Header component

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Use the new Header component */}
      <Header />

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Your Educational
            <span className="text-blue-600"> Journey Starts Here</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Complete student counseling platform for admission management, branch allocation, and academic guidance.
          </p>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Link href="/sign-up" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-colors">
                Apply Now
              </Link>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <Link href="/admin" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-colors">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <h3 className="ml-3 text-lg font-medium text-gray-900">Student Portal</h3>
              </div>
              <p className="mt-3 text-gray-600">
                Submit your academic records, choose branch preferences, and track your admission status.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-emerald-600" />
                <h3 className="ml-3 text-lg font-medium text-gray-900">Admin Management</h3>
              </div>
              <p className="mt-3 text-gray-600">
                Comprehensive admin panel for student ranking, seat allocation, and admission management.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-purple-600" />
                <h3 className="ml-3 text-lg font-medium text-gray-900">Secure & Reliable</h3>
              </div>
              <p className="mt-3 text-gray-600">
                Secure data storage with automated workflows for seamless admission process.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
