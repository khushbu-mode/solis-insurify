// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { CheckCircle, Circle } from "lucide-react";


const ProfileAgent = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const activities = [
    {
      date: "05-01-2025",
      time: "10:00 AM",
      title: "Fill Details",
      message: "You have successfully done",
      completed: true,
    },
    {
      date: "05-01-2025",
      time: "10:10 AM",
      title: "Bank Details",
      message: "You have submit the bank details successfully",
      completed: true,
    },
    {
      date: "05-01-2025",
      time: "10:10 AM",
      title: "KYC Document",
      message: "Document pending kindly upload your KYC Document",
      completed: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">
        {/* Header */}
        <div className="w-full border-b border-blue-500 py-4 mb-6">
          <h1 className="text-2xl font-semibold text-gray-800 px-4">Profile</h1>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-4 px-4">
          {/* Left Column */}
          <div className="w-full md:w-2/5 space-y-2">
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
                <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center
                
                 cursor-pointer !rounded-button whitespace-nowrap">
                  <i className="fas fa-phone-alt text-white"></i>
                </button>
              </div>
            </div>

            {/* Activity History Card */}
            <div className="w-full  bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-[17px] font-semibold text-gray-800 mb-4">Activity History</h2>

              {activities.map((item, index) => (
                <div key={index} className="flex items-start gap-3 mb-4">
                  <div className="pt-1">
                    {item.completed ? (
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                      </svg>
                    )}
                  </div>

                  <div className="flex-1 grid grid-cols-10 gap-4 pb-3 border-b border-gray-200">
                    {/* Left Side - 3/10 (~30%) */}
                    <div className="col-span-3">
                      <div className="text-sm text-orange-500 leading-none">{item.date}</div>
                      <div className="text-sm text-gray-400 mb-1">{item.time}</div>
                    </div>

                    {/* Right Side - 7/10 (~70%) */}
                    <div className="col-span-7">
                      <div className="text-sm font-semibold text-gray-800">{item.title}</div>
                      <div className="text-xs text-gray-600">{item.message}</div>
                    </div>
                  </div>


                </div>
              ))}

              <button className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 text-sm text-gray-500 border border-gray-300 bg-gray-100 rounded-xl hover:bg-gray-200 transition">
                <span className="text-lg font-bold">+</span>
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
