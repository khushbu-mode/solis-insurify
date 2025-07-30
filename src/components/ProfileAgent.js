'use client'

import React, { useState } from 'react';
import { CheckCircle, Circle, Pencil, Phone, Settings, User } from "lucide-react";
import ActivityHistory from './agent/ActivityHistory';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';



const ProfileAgent = ({ profileData }) => {
  const router = useRouter();


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center mt-12">
      <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">
        {/* Header */}
        <div className="w-full border-b border-blue-500 py-2 mb-6 ">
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
                    <h2 className="text-xl font-bold text-gray-800">{profileData?.firstName}{"  "} {profileData?.lastName}</h2>
                    <p className="text-gray-600 text-sm">Agent ({profileData?.agentId})</p>
                  </div>
                </div>
                <button onClick={() => { router.push('/agent/edit-profile') }} className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer !rounded-button whitespace-nowrap">
                  <Pencil className='text-white' />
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
                <button onClick={() => { }} className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center
                
                 cursor-pointer !rounded-button whitespace-nowrap">
                  <Phone className='text-white' />
                </button>
              </div>
            </div>

            {/* Activity History Card */}
            <ActivityHistory />
          </div>

          {/* Right Column */}
          <div className="w-full md:w-3/5 h-full">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Bank Details */}
              <div className="border-b border-gray-100" onClick={() => { router.push('/agent/bank-details') }}>
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                    <User />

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
              <div className="border-b border-gray-100" onClick={() => { router.push('/agent/kyc-verification') }}>
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                    <User />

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
              <div className="border-b border-gray-100" onClick={() => { router.push('/agent/posp-certification') }}>
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                    <User />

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
              <div className="border-b border-gray-100" onClick={() => { router.push('/agent/edit-profile') }}>
                <div className="flex items-center p-4 cursor-pointer">
                  <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                    <User />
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
                  <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                    <Settings />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-medium">Settings</h3>
                    <p
                      className="text-gray-600 text-sm cursor-pointer"
                      onClick={() => router.push('/agent/login')}
                    >
                      Logout
                    </p>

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
