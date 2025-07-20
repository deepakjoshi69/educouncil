import { Loader } from 'lucide-react';

// This component will be automatically shown by Next.js 
// while the data for the Student Dashboard page is loading.
export default function DashboardLoading() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex items-center space-x-3 text-lg font-medium text-gray-700">
        <Loader className="h-6 w-6 animate-spin" />
        <span>Loading Your Dashboard...</span>
      </div>
    </div>
  );
}
