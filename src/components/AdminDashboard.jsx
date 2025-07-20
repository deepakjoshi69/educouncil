'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import { Users, Trophy, CheckCircle, Clock, FileText, Search, ExternalLink, CreditCard, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const branches = [
  'Computer Science Engineering',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Chemical Engineering',
  'Aerospace Engineering'
];

export default function AdminDashboard({ students, user, totalStudents, page, limit }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [allocatingBranch, setAllocatingBranch] = useState('');
  const [loading, setLoading] = useState(false);
  const [viewingReceiptUrl, setViewingReceiptUrl] = useState(null);

  // NOTE: Local filtering is removed as pagination handles data fetching per page.
  // The search functionality would need to be implemented on the server-side for a full implementation.

  const handleAllocateBranch = async (studentId, branch) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/students/${studentId}/allocate`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ branch }),
      });
      if (response.ok) {
        router.refresh();
        setSelectedStudent(null);
      } else {
        alert('Failed to allocate branch.');
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPayment = async (studentId) => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      });
      if (response.ok) {
        router.refresh();
      } else {
        alert('Failed to verify payment.');
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatusBadge = ({ status }) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      allocated: { color: 'bg-blue-100 text-blue-800', label: 'Allocated' },
      accepted: { color: 'bg-green-100 text-green-800', label: 'Accepted' },
      payment_pending: { color: 'bg-orange-100 text-orange-800', label: 'Payment Pending' },
      confirmed: { color: 'bg-emerald-100 text-emerald-800', label: 'Confirmed' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>{config.label}</span>;
  };

  const totalPages = Math.ceil(totalStudents / limit);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">Admin Panel</span>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6"><div className="flex items-center"><div className="flex-shrink-0"><Users className="h-8 w-8 text-blue-600" /></div><div className="ml-4"><p className="text-sm font-medium text-gray-500">Total Students</p><p className="text-2xl font-bold text-gray-900">{totalStudents}</p></div></div></div>
            <div className="bg-white rounded-xl shadow-lg p-6"><div className="flex items-center"><div className="flex-shrink-0"><Clock className="h-8 w-8 text-yellow-600" /></div><div className="ml-4"><p className="text-sm font-medium text-gray-500">Pending</p><p className="text-2xl font-bold text-gray-900">{students.filter(s => s.allocationStatus === 'pending').length}</p></div></div></div>
            <div className="bg-white rounded-xl shadow-lg p-6"><div className="flex items-center"><div className="flex-shrink-0"><Trophy className="h-8 w-8 text-green-600" /></div><div className="ml-4"><p className="text-sm font-medium text-gray-500">Allocated</p><p className="text-2xl font-bold text-gray-900">{students.filter(s => s.allocationStatus === 'allocated').length}</p></div></div></div>
            <div className="bg-white rounded-xl shadow-lg p-6"><div className="flex items-center"><div className="flex-shrink-0"><CreditCard className="h-8 w-8 text-orange-600" /></div><div className="ml-4"><p className="text-sm font-medium text-gray-500">Payment Pending</p><p className="text-2xl font-bold text-gray-900">{students.filter(s => s.allocationStatus === 'payment_pending').length}</p></div></div></div>
            <div className="bg-white rounded-xl shadow-lg p-6"><div className="flex items-center"><div className="flex-shrink-0"><CheckCircle className="h-8 w-8 text-emerald-600" /></div><div className="ml-4"><p className="text-sm font-medium text-gray-500">Confirmed</p><p className="text-2xl font-bold text-gray-900">{students.filter(s => s.paymentVerified).length}</p></div></div></div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-white">Student Rankings</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type="text" placeholder="Search students..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marks</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preferences</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {students.map((student, index) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-900">#{(page - 1) * limit + index + 1}</span></td>
                    <td className="px-6 py-4 whitespace-nowrap"><div><div className="text-sm font-medium text-gray-900">{student.firstName} {student.lastName}</div><div className="text-sm text-gray-500">{student.email}</div></div></td>
                    <td className="px-6 py-4 whitespace-nowrap"><div className="text-sm text-gray-900">{student.totalMarks}/300</div><div className="text-sm text-gray-500">{student.percentage}%</div></td>
                    <td className="px-6 py-4 whitespace-nowrap"><div className="text-xs text-gray-900">1st: {student.firstChoice}</div><div className="text-xs text-gray-500">2nd: {student.secondChoice}</div></td>
                    <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={student.allocationStatus} />{student.allocatedBranch && (<div className="text-xs text-gray-500 mt-1">{student.allocatedBranch}</div>)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        {student.allocationStatus === 'pending' && (<button onClick={() => { setSelectedStudent(student); setAllocatingBranch(student.firstChoice); }} className="text-blue-600 hover:text-blue-900 font-medium">Allocate</button>)}
                        {student.allocationStatus === 'payment_pending' && (<><button onClick={() => setViewingReceiptUrl(student.paymentReceiptUrl)} className="flex items-center text-indigo-600 hover:text-indigo-900 font-medium">View Receipt <ExternalLink className="h-3 w-3 ml-1" /></button><button onClick={() => handleVerifyPayment(student.id)} disabled={loading} className="text-green-600 hover:text-green-900 font-medium disabled:opacity-50">Verify</button></>)}
                        {student.paymentVerified && !student.offerLetterGenerated && (<button className="text-purple-600 hover:text-purple-900 font-medium">Generate Letter</button>)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 flex items-center justify-between border-t">
            <p className="text-sm text-gray-600">Showing <span className="font-medium">{(page - 1) * limit + 1}</span> to <span className="font-medium">{Math.min(page * limit, totalStudents)}</span> of <span className="font-medium">{totalStudents}</span> results</p>
            <div className="flex space-x-2">
              <Link href={`/admin?page=${page - 1}`} className={`px-3 py-1 rounded-lg text-sm font-medium ${page <= 1 ? 'pointer-events-none bg-gray-200 text-gray-400' : 'bg-white text-gray-700 hover:bg-gray-100 border'}`}><ChevronLeft className="h-4 w-4" /></Link>
              <Link href={`/admin?page=${page + 1}`} className={`px-3 py-1 rounded-lg text-sm font-medium ${page >= totalPages ? 'pointer-events-none bg-gray-200 text-gray-400' : 'bg-white text-gray-700 hover:bg-gray-100 border'}`}><ChevronRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </div>

      {/* Allocation Modal */}
      {selectedStudent && (<div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"><div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white"><div className="mt-3"><h3 className="text-lg font-medium text-gray-900 mb-4">Allocate Branch for {selectedStudent.firstName} {selectedStudent.lastName}</h3><div className="mb-4"><p className="text-sm text-gray-600 mb-2">Student Preferences:</p><p className="text-sm text-gray-800">1st Choice: {selectedStudent.firstChoice}</p><p className="text-sm text-gray-800">2nd Choice: {selectedStudent.secondChoice}</p></div><div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-2">Select Branch to Allocate:</label><select value={allocatingBranch} onChange={(e) => setAllocatingBranch(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"><option value="">Select a branch</option>{branches.map(branch => (<option key={branch} value={branch}>{branch}</option>))}</select></div><div className="flex justify-end space-x-3"><button onClick={() => { setSelectedStudent(null); setAllocatingBranch(''); }} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button><button onClick={() => handleAllocateBranch(selectedStudent.id, allocatingBranch)} disabled={!allocatingBranch || loading} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50">{loading ? 'Allocating...' : 'Allocate Branch'}</button></div></div></div></div>)}
      
      {/* Receipt Viewer Modal */}
      {viewingReceiptUrl && (<div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"><div className="relative bg-white p-4 rounded-lg shadow-xl max-w-3xl max-h-[90vh]"><button onClick={() => setViewingReceiptUrl(null)} className="absolute -top-4 -right-4 bg-white rounded-full p-2 text-gray-800 hover:bg-gray-200"><X className="h-6 w-6" /></button><img src={viewingReceiptUrl} alt="Payment Receipt" className="w-full h-full object-contain" onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x400/EEE/31343C?text=Image+Not+Found'; }} /></div></div>)}
    </div>
  );
}
