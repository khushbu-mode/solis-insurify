// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';

const ProfileAgent = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">
        {/* Header */}
        <div className="w-full border-b border-blue-500 py-4 mb-6">
          <h1 className="text-2xl font-semibold text-gray-800 px-4">Profile</h1>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-6 px-4">
          {/* Left Column */}
          <div className="w-full md:w-2/5 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img 
                      src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20an%20Indian%20man%20in%20business%20attire%20with%20a%20friendly%20smile%2C%20professional%20lighting%2C%20neutral%20background%2C%20high%20quality%20portrait%20photograph&width=100&height=100&seq=1&orientation=squarish" 
                      alt="Profile" 
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">Tarun Kumar</h2>
                    <p className="text-gray-600 text-sm">Agent (ID - 3421061)</p>
                  </div>
                </div>
                <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer !rounded-button whitespace-nowrap">
                  <i className="fas fa-pencil-alt text-white"></i>
                </button>
              </div>
            </div>

            {/* Relationship Manager Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">Relationship Manager</h2>
                  <p className="text-gray-600">Rahul Sharma</p>
                </div>
                <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer !rounded-button whitespace-nowrap">
                  <i className="fas fa-phone-alt text-white"></i>
                </button>
              </div>
            </div>

            {/* Activity History Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Activity History</h2>
              
              <div className="space-y-6">
                {/* Activity Item 1 */}
                <div className="flex">
                  <div className="mr-4 flex flex-col items-center">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-orange-500"></i>
                    </div>
                    <div className="h-full w-0.5 bg-gray-200 my-1"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-orange-500 font-medium">05-01-2025</p>
                    <p className="text-gray-500 text-sm">10:00 AM</p>
                    <div className="mt-1">
                      <h3 className="text-gray-800 font-medium">Fill Details</h3>
                      <p className="text-gray-600 text-sm">You have successfully done</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <button className="text-blue-500 cursor-pointer !rounded-button whitespace-nowrap">
                      <i className="fas fa-plus-circle"></i>
                    </button>
                  </div>
                </div>

                {/* Activity Item 2 */}
                <div className="flex">
                  <div className="mr-4 flex flex-col items-center">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <i className="fas fa-check text-orange-500"></i>
                    </div>
                    <div className="h-full w-0.5 bg-gray-200 my-1"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-orange-500 font-medium">05-01-2025</p>
                    <p className="text-gray-500 text-sm">10:10 AM</p>
                    <div className="mt-1">
                      <h3 className="text-gray-800 font-medium">Bank Details</h3>
                      <p className="text-gray-600 text-sm">You have submit the bank details successfully</p>
                    </div>
                  </div>
                </div>

                {/* Activity Item 3 */}
                <div className="flex">
                  <div className="mr-4 flex flex-col items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <i className="fas fa-circle text-gray-400 text-xs"></i>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-orange-500 font-medium">05-01-2025</p>
                    <p className="text-gray-500 text-sm">10:10 AM</p>
                    <div className="mt-1">
                      <h3 className="text-gray-800 font-medium">KYC Document</h3>
                      <p className="text-gray-600 text-sm">Document pending kindly upload your KYC Document</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="mt-6 w-full py-3 bg-gray-300 text-gray-700 rounded-md flex items-center justify-center cursor-pointer !rounded-button whitespace-nowrap">
                <i className="fas fa-plus mr-2"></i>
                Start Selling
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full md:w-3/5">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Bank Details */}
              <div className="border-b border-gray-100">
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-user text-gray-500"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium">Bank Details</h3>
                    <p className="text-gray-600 text-sm">Banking Accounts</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">Verified</span>
                    <i className="fas fa-chevron-right text-gray-400"></i>
                  </div>
                </div>
              </div>

              {/* KYC Documents */}
              <div className="border-b border-gray-100">
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-id-card text-gray-500"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium">KYC Documents</h3>
                    <p className="text-gray-600 text-sm">KYC Document</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="bg-gray-300 text-gray-700 text-xs px-3 py-1 rounded-full">Pending</span>
                    <i className="fas fa-chevron-right text-gray-400"></i>
                  </div>
                </div>
              </div>

              {/* POSP Certification */}
              <div className="border-b border-gray-100">
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-certificate text-gray-500"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium">POSP Certification</h3>
                    <p className="text-gray-600 text-sm">Training and certification</p>
                  </div>
                  <div>
                    <i className="fas fa-chevron-right text-gray-400"></i>
                  </div>
                </div>
              </div>

              {/* Edit Profile */}
              <div className="border-b border-gray-100">
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-user-edit text-gray-500"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium">Edit Profile</h3>
                    <p className="text-gray-600 text-sm">Change how your customer see you</p>
                  </div>
                  <div>
                    <i className="fas fa-chevron-right text-gray-400"></i>
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div>
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-cog text-gray-500"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium">Settings</h3>
                    <p className="text-gray-600 text-sm">Logout</p>
                  </div>
                  <div>
                    <i className="fas fa-chevron-right text-gray-400"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileAgent;
