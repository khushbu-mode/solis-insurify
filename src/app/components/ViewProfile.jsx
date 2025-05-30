'use client';

import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from 'axios';
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useEffect, useState } from 'react';

const ViewProfile = ({ profileData }) => {
  const [activeTab, setActiveTab] = useState('home');

  console.log('profileData', profileData);


  return (
    <div className=" min-h-screen">
      <div className="">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Agent Profile</h1>

        {/* Profile Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                <img src="https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20male%20insurance%20agent%20in%20business%20attire%2C%20smiling%20confidently%2C%20neutral%20background%2C%20high%20quality%20portrait%2C%20realistic%2C%20professional%20lighting&width=64&height=64&seq=3&orientation=squarish"
                  alt="John Doe" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                <div className="bg-gray-200 rounded-full p-1">
                  <i className="fas fa-check text-gray-600 text-xs"></i>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">{profileData?.name}</h2>
              <p className="text-gray-600">Agent Code: {profileData?.temp_id}</p>
            </div>

            <div className="ml-6 bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">
              Verified
            </div>

          </div>

          <div className="grid grid-cols-4 gap-6">
            <div>
              <p className="text-gray-500 mb-1">Mobile No.</p>
              <p className="text-gray-800">{profileData?.phone}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1">Email</p>
              <p className="text-gray-800">{profileData?.email}</p>
            </div>

            <div>
              <p className="text-gray-500 mb-1 flex items-center">
                Manager Name
              </p>
              {profileData?.manager_name || (
                <div className="text-gray-500">
                  Not assigned yet
                  <FontAwesomeIcon icon={faInfoCircle} className="ml-2 text-gray-300" title="No manager assigned" />
                </div>
              )}
            </div>
            <div>
              <p className="text-gray-500 mb-1">Refer and Earn</p>
              <div className="flex items-center">
                <div className="flex items-center mr-4">
                  <i className="fas fa-bullseye text-gray-500 mr-1"></i>
                  <span className="text-gray-800">0</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-coins text-gray-500 mr-1"></i>
                  <span className="text-gray-800">0</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-gray-800 font-medium mb-4">Address</h3>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <p className="text-gray-500 mb-1">Address 1</p>
                <p className="text-gray-800">{profileData?.address_line_1 || ""}</p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">Address 2</p>
                <p className="text-gray-800">{profileData?.address_line_2 || ""}</p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">Pincode</p>
                <p className="text-gray-800">{profileData?.postal_code || ""}</p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">City</p>
                <p className="text-gray-800">{profileData?.city || ""}</p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">District</p>
                <p className="text-gray-800">{profileData?.district || ""}</p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">State</p>
                <p className="text-gray-800">{profileData?.state || ""}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Details and Refer Cards */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-gray-800 font-medium mb-4">Bank Details</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-university text-gray-500"></i>
                </div>
                <div>
                  <p className="text-gray-800 font-medium">SBI Bank<span className="text-red-500">*</span></p>
                  <p className="text-gray-600 text-sm">{profileData?.bank?.bank_name || ""}</p>
                </div>
              </div>

              <div className="flex items-center">
                <button className="bg-gray-200 text-gray-700 px-4 py-1 rounded-md text-sm !rounded-button whitespace-nowrap cursor-pointer">Edit</button>
                <i className="fas fa-chevron-right text-gray-400 ml-4"></i>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-gray-800 font-medium mb-4">Refer and Earn Points</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-user text-gray-500"></i>
                </div>
                <div>
                  <p className="text-gray-800 font-medium">Referral Code: AA524</p>
                  <p className="text-gray-600 text-sm">Points: 0</p>
                </div>
              </div>

              <div className="flex items-center">
                <button className="bg-orange-500 text-white px-4 py-1 rounded-md text-sm !rounded-button whitespace-nowrap cursor-pointer">Share</button>
                <i className="fas fa-chevron-right text-gray-400 ml-4"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Training Section */}
        <div className="mb-6">
          <h3 className="text-gray-800 font-medium mb-4">Training</h3>

          <div className="grid grid-cols-2 gap-6">
            {/* Life Training Process */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h4 className="text-gray-800 font-medium mb-4">Life Training Process</h4>

              <div className="mb-6">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">Training Materials</p>
                      <p className="text-gray-600 text-sm">Complete the required training modules</p>
                    </div>
                  </div>
                  <span className="text-orange-500 text-sm">Pending</span>
                </div>

                <button className="bg-indigo-700 text-white px-4 py-2 rounded-md mt-2 flex items-center !rounded-button whitespace-nowrap cursor-pointer">
                  Start Exam
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>

              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-pen text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">Final Exam</p>
                      <p className="text-gray-600 text-sm">Complete the required life training modules first</p>
                    </div>
                  </div>
                  <span className="text-orange-500 text-sm">Pending</span>
                </div>

                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md mt-2 flex items-center !rounded-button whitespace-nowrap cursor-pointer">
                  Start Exam
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>

            {/* General Training Process */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h4 className="text-gray-800 font-medium mb-4">General Training Process</h4>

              <div className="mb-6">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-clock text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">Training Materials</p>
                      <p className="text-gray-600 text-sm">Complete the required training modules</p>
                    </div>
                  </div>
                  <span className="text-orange-500 text-sm">Pending</span>
                </div>

                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md mt-2 flex items-center justify-center w-full !rounded-button whitespace-nowrap cursor-pointer">
                  Download Certificate
                  <i className="fas fa-download ml-2"></i>
                </button>
              </div>

              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-pen text-white text-sm"></i>
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">Final Exam</p>
                      <p className="text-gray-600 text-sm">Complete the required life training modules first</p>
                    </div>
                  </div>
                  <span className="text-orange-500 text-sm">Pending</span>
                </div>

                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md mt-2 flex items-center !rounded-button whitespace-nowrap cursor-pointer">
                  Start Exam
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ViewProfile;
