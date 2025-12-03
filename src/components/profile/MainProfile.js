'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import { Share2 } from 'lucide-react';
import MainLayout from '../../components/layouts/MainLayouts';

const MainProfile = () => {
  const router = useRouter();
  const { data: profileData, isLoading } = useGetProfileAgentQuery();
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleStartCourse = (courseType) => {
    router.push(`/agent/training/${courseType}`);
  };

  const handleDownloadCertificate = (courseType) => {
    console.log(`Downloading certificate for ${courseType}`);
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 mt-10">
            <h1 className="text-2xl font-semibold text-gray-800">Agent Profile</h1>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-start gap-4 mb-6">
              {profileData?.profilePhoto ? (
                <img
                  src={profileData.profilePhoto}
                  alt="Profile"
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-sm font-medium">
                  No Photo
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-800">
                  {profileData?.firstName} {profileData?.lastName}
                </h2>
                <p className="text-sm text-gray-500">Agent Code: {profileData?.agentId || 'N/A'}</p>
                <span className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${
                  profileData?.kycStatus === 'APPROVED' ? 'bg-green-100 text-green-700' :
                  profileData?.kycStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {profileData?.kycStatus === 'APPROVED' ? 'Verified' :
                   profileData?.kycStatus === 'PENDING' ? 'Pending Verification' :
                   'Not Verified'}
                </span>
              </div>
            </div>

            {/* Contact Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="text-xs text-gray-500">Email</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.user?.email || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Mobile Number</label>
                <p className="text-sm font-medium text-gray-800">+91 {profileData?.user?.mobile || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Manager Name</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.referredByRmName || 'N/A'}</p>
                <p className="text-xs text-gray-500">{profileData?.managerPhone || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Referred By</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.referredBy || 'N/A'}</p>
                <p className="text-xs text-gray-500">{profileData?.referredById || 'N/A'}</p>
              </div>
            </div>

            {/* Address Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-xs text-gray-500">Address</label>
                <p className="text-sm font-medium text-gray-800">
                  {profileData?.address || 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Pincode</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.pincode || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">PAN Number</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.panNumber || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Aadhaar Number</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.aadhaarNumber || 'N/A'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500">KYC Status</label>
                <p className="text-sm font-medium text-gray-800">
                  <span className={`inline-block px-2 py-1 text-xs rounded ${
                    profileData?.kycStatus === 'APPROVED' ? 'bg-green-100 text-green-700' :
                    profileData?.kycStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {profileData?.kycStatus || 'N/A'}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-xs text-gray-500">Education Level</label>
                <p className="text-sm font-medium text-gray-800">{profileData?.educationLevel || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bank Details */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Bank Details</h3>
                {profileData?.bankName && profileData?.accountNumber && (
                  <button
                    onClick={() => router.push('/add-bank-details?edit=true')}
                    className="text-indigo-600 text-sm hover:text-indigo-700"
                  >
                    Edit
                  </button>
                )}
              </div>
              {profileData?.bankName && profileData?.accountNumber ? (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{profileData.bankName}</p>
                      <p className="text-sm text-gray-500">
                        {profileData.accountHolderName || 'N/A'}
                      </p>
                      <p className="text-sm text-gray-500">
                        Account ending in XXXXX{profileData.accountNumber.slice(-4)}
                      </p>
                      {profileData.ifscCode && (
                        <p className="text-xs text-gray-400">IFSC: {profileData.ifscCode}</p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-lg text-center">
                  <p className="text-sm text-gray-500 mb-3">No bank details added yet</p>
                  <button
                    onClick={() => router.push('/add-bank-details')}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
                  >
                    Add Bank Details
                  </button>
                </div>
              )}
            </div>

            {/* Refer and Earn Points */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Refer and Earn Points</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Referral Code: {profileData?.referralCode || 'AA524'}</p>
                    <p className="text-sm text-gray-500">Step: {profileData?.referralStep || '0'}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(profileData?.referralCode || 'AA524', 'referral')}
                  className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  {copiedField === 'referral' ? 'Copied!' : 'Share'}
                </button>
              </div>
            </div>
          </div>

          {/* Training Section */}
          <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Training</h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Life Training Process */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-1">Life Training Process</h4>
                    <p className="text-sm text-gray-500 mb-4">Complete the required training modules first</p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700">Training Materials</p>
                          <p className="text-xs text-orange-600">Pending</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700">Final Exam</p>
                          <p className="text-xs text-gray-500">Complete the required training modules first</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartCourse('life')}
                      className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
                    >
                      Start Course →
                    </button>

                    <button
                      onClick={() => handleDownloadCertificate('life')}
                      className="w-full mt-2 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
                    >
                      Download Certificate →
                    </button>
                  </div>
                </div>
              </div>

              {/* General Training Process */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 mb-1">General Training Process</h4>
                    <p className="text-sm text-gray-500 mb-4">Complete the required training modules first</p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700">Training Materials</p>
                          <p className="text-xs text-orange-600">Pending</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700">Final Exam</p>
                          <p className="text-xs text-gray-500">Complete the required training modules first</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartCourse('general')}
                      className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
                    >
                      Start Course →
                    </button>

                    <button
                      onClick={() => handleDownloadCertificate('general')}
                      className="w-full mt-2 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
                    >
                      Download Certificate →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default MainProfile;
