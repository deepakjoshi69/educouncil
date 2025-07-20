'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import { User, BookOpen, Trophy, Clock, CheckCircle, FileText, CreditCard, Upload, PartyPopper } from 'lucide-react';

export default function StudentDashboard({ student, user }) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [accepting, setAccepting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // NOTE: This function requires an API route at /api/students/accept-branch
  const handleAcceptBranch = async () => {
    setAccepting(true);
    try {
      const response = await fetch('/api/students/accept-branch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: student.id }),
      });
      if (response.ok) {
        router.refresh();
      } else {
        alert('Failed to accept the branch. Please try again.');
      }
    } catch (error) {
      console.error('Error accepting branch:', error);
      alert('An error occurred.');
    } finally {
      setAccepting(false);
    }
  };

  // NOTE: This function requires an API route at /api/students/upload-payment
  // and a file storage service (e.g., AWS S3, Cloudinary).
  const handlePaymentUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      // In a real app, you would upload to a service like Vercel Blob or AWS S3
      // and get a real URL. For now, we simulate this.
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate upload
      const fakeReceiptUrl = `https://example.com/receipts/${student.id}/${file.name}`;
      
      const response = await fetch('/api/students/upload-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          studentId: student.id,
          receiptUrl: fakeReceiptUrl // Placeholder URL
        }),
      });
      if (response.ok) {
        // ✅ FIX: Show the success modal instead of just refreshing.
        setShowSuccessModal(true);
      } else {
        alert('Failed to upload receipt. Please try again.');
      }
    } catch (error) {
      console.error('Error uploading payment:', error);
      alert('An error occurred.');
    } finally {
      setUploading(false);
    }
  };

  const StatusBadge = ({ status }) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      allocated: { color: 'bg-blue-100 text-blue-800', label: 'Allocated' },
      accepted: { color: 'bg-green-100 text-green-800', label: 'Accepted' },
      // ✅ FIX: Added new status for payment verification step
      payment_pending: { color: 'bg-orange-100 text-orange-800', label: 'Payment Pending' },
      confirmed: { color: 'bg-emerald-100 text-emerald-800', label: 'Confirmed' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">Student Dashboard</h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">Welcome, {student.firstName}</span>
                <UserButton afterSignOutUrl="/" />
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                  <div className="flex items-center">
                    <User className="h-5 w-5 text-white mr-2" />
                    <h2 className="text-lg font-semibold text-white">Personal Information</h2>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Full Name</label>
                      <p className="mt-1 text-sm text-gray-900">{student.firstName} {student.lastName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-sm text-gray-900">{student.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <p className="mt-1 text-sm text-gray-900">{student.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                      <p className="mt-1 text-sm text-gray-900">{student.dateOfBirth}</p>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <p className="mt-1 text-sm text-gray-900">{student.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Academic Records */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
                  <div className="flex items-center">
                    <BookOpen className="h-5 w-5 text-white mr-2" />
                    <h2 className="text-lg font-semibold text-white">Academic Records</h2>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-md font-medium text-gray-900 mb-3">High School Marks</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Mathematics:</span><span className="text-sm font-medium">{student.mathHS}%</span></div>
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Science:</span><span className="text-sm font-medium">{student.scienceHS}%</span></div>
                        <div className="flex justify-between"><span className="text-sm text-gray-600">English:</span><span className="text-sm font-medium">{student.englishHS}%</span></div>
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Hindi:</span><span className="text-sm font-medium">{student.hindiHS}%</span></div>
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Social Studies:</span><span className="text-sm font-medium">{student.socialStudiesHS}%</span></div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-md font-medium text-gray-900 mb-3">10+2 Marks (PCM)</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Physics:</span><span className="text-sm font-medium">{student.physics}%</span></div>
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Chemistry:</span><span className="text-sm font-medium">{student.chemistry}%</span></div>
                        <div className="flex justify-between"><span className="text-sm text-gray-600">Mathematics:</span><span className="text-sm font-medium">{student.math}%</span></div>
                      </div>
                      <div className="border-t pt-2 mt-3">
                        <div className="flex justify-between"><span className="text-sm font-medium text-gray-900">Total:</span><span className="text-sm font-bold text-green-600">{student.totalMarks}/300</span></div>
                        <div className="flex justify-between"><span className="text-sm font-medium text-gray-900">Percentage:</span><span className="text-sm font-bold text-green-600">{student.percentage}%</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status & Actions */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
                  <div className="flex items-center">
                    <Trophy className="h-5 w-5 text-white mr-2" />
                    <h2 className="text-lg font-semibold text-white">Allocation Status</h2>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Current Status</label>
                      <StatusBadge status={student.allocationStatus} />
                    </div>
                    
                    {student.allocatedBranch && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Allocated Branch</label>
                        <p className="text-sm font-medium text-gray-900">{student.allocatedBranch}</p>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Branch Preferences</label>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600">1st Choice: {student.firstChoice}</p>
                        <p className="text-sm text-gray-600">2nd Choice: {student.secondChoice}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {student.allocationStatus === 'allocated' && !student.branchAccepted && (
                      <button onClick={handleAcceptBranch} disabled={accepting} className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        {accepting ? 'Accepting...' : 'Accept Branch'}
                      </button>
                    )}

                    {student.allocationStatus === 'accepted' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Payment Receipt</label>
                        <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handlePaymentUpload} disabled={uploading} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        {uploading && <p className="text-xs text-gray-500 mt-1">Uploading...</p>}
                      </div>
                    )}

                    {student.allocationStatus === 'payment_pending' && (
                      <div className="flex items-center text-sm text-yellow-600 p-3 bg-yellow-50 rounded-lg">
                        <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
                        Payment verification pending by admin.
                      </div>
                    )}

                    {student.paymentVerified && student.offerLetterGenerated && (
                      <button className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <FileText className="h-4 w-4 mr-2" />
                        Download Offer Letter
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ NEW: Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm mx-auto">
            <PartyPopper className="mx-auto h-16 w-16 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Submission Successful!</h2>
            <p className="text-gray-600 mb-6">Your payment receipt has been uploaded. For the final admission process, please visit the campus.</p>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                router.refresh(); // Refresh the page to show the new status
              }}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
