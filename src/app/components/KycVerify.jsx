'use client';


import { faClock } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
const KycVerify= () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [kycCompleted, setKycCompleted] = useState(false);
  const router = useRouter();
  return (
    <div className=" min-h-screen">
      {/* Page Content */}
      <main >
        {/* Page Header */}
        <div className="flex items-center mb-6">
          <button className="mr-2 text-gray-600 cursor-pointer">
            <i className="fas fa-arrow-left"></i>
          </button>
          <h1 className="text-xl font-medium">KYC Verification</h1>
        </div>
        {/* Main Content Cards */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          {/* User Info */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden mr-4">
                <img
                  src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20business%20person%20with%20neutral%20expression%2C%20high%20quality%2C%20corporate%20portrait%2C%20professional%20attire&width=48&height=48&seq=3&orientation=squarish"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-lg font-medium">John Doe</h2>
                <p className="text-sm text-gray-500">Agent (DP - 3421061)</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Submitted ON</p>
              <p className="text-base font-medium">09-Apr-2025</p>
            </div>
          </div>
          {/* Status */}
          <div className="text-center mb-6">
            {
              !kycCompleted && (
                <>
                  <h2 className="text-2xl font-medium mb-2">
                    KYC Verification is <span className="text-orange-500">In Progress</span>
                  </h2>
                  <p className="text-gray-600 mb-4">Your documents are being reviewed by our team. This process typically takes 24-48 hours.</p>

                </>
              )
            }
            <div className="flex items-center justify-center text-gray-600  ">
              {
                kycCompleted ? (
                  <>
                    <p onClick={() => router.push('/agent/viewprofile')} className=' text-green-500 text-lg'>KYC Verification Complete</p>
                  </>
                ) : (
                  <div className=' w-fit bg-[#EAEBF4] px-2' onClick={() => setKycCompleted(true)}>
                    <FontAwesomeIcon icon={faClock} className="mr-2" />
                    <span>Estimated completion time: 24 hours</span>
                  </div>
                )
              }


            </div>
          </div>
        </div>
        {/* Document Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* PAN Card */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center mr-3">
                  <i className="fas fa-id-card text-blue-500"></i>
                </div>
                <span className="font-medium">PAN Card</span>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs">Verified</span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Number</p>
                <p className="font-medium">BSWPS838AQ</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Verified On</p>
                <p className="font-medium">10-Apr-2025</p>
              </div>
            </div>
          </div>
          {/* Aadhaar Card */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-yellow-100 rounded-md flex items-center justify-center mr-3">
                  <i className="fas fa-id-badge text-yellow-500"></i>
                </div>
                <span className="font-medium">Aadhaar Card</span>
              </div>
              <span className="px-3 py-1 bg-orange-100 text-orange-500 rounded-full text-xs">Processing</span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Number</p>
                <p className="font-medium">XXXX-XXXX-1254</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Submitted On</p>
                <p className="font-medium">10-Apr-2025</p>
              </div>
            </div>
          </div>
          {/* Other Documents */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-md flex items-center justify-center mr-3">
                  <i className="fas fa-file-alt text-gray-500"></i>
                </div>
                <span className="font-medium">Other Documents</span>
              </div>
              <span className="px-3 py-1 bg-orange-100 text-orange-500 rounded-full text-xs">Processing</span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Registration No.</p>
                <p className="font-medium">5013481</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Submitted On</p>
                <p className="font-medium">10-Apr-2025</p>
              </div>
            </div>
          </div>
        </div>
        {/* Verification Process and Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Verification Process */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium mb-4">Verification Process</h3>
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <i className="fas fa-check text-green-500"></i>
                </div>
                <div>
                  <p className="font-medium">Documents Submission</p>
                  <p className="text-sm text-gray-500">All required documents have been submitted</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <i className="fas fa-sync-alt text-blue-500"></i>
                </div>
                <div>
                  <p className="font-medium">Verification In Progress</p>
                  <p className="text-sm text-gray-500">Your documents are being verified</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <i className="fas fa-check text-gray-400"></i>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Final Approval</p>
                  <p className="text-sm text-gray-500">KYC verification completion</p>
                </div>
              </div>
            </div>
          </div>
          {/* Customer Support */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium mb-4">Customer Support</h3>
            <div className="mb-6">
              <p className="font-medium mb-1">Need Help?</p>
              <p className="text-sm text-gray-500">Contact our support team for assistance</p>
            </div>
            <button className="w-full py-3 bg-blue-700 text-white rounded-md font-medium hover:bg-blue-800 transition duration-200 !rounded-button whitespace-nowrap cursor-pointer">
              Contact Support
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
export default KycVerify;