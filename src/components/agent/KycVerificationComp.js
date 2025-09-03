// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
'use client';
import React, { useState } from 'react';
import KycUploadForm from './KycUploadForm';
import InnerCompHeader from "../agent/InnerCompHeader"


const KycVerificationComp = () => {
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
    <div className="min-h-screen bg-gray-100 flex justify-center mt-15">
      <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">

        <InnerCompHeader heading={"KYC Verification"} />
        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-4 px-4">

          {/* Left Column */}
          <div className="w-full md:w-2/5 space-y-2">
            {/* Activity History Card */}
            {/* Activity History Card */}
            <div className="w-full bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-[17px] font-semibold text-gray-800 mb-2">Activity History</h2>

              <div className="flex items-center justify-center h-40 rounded-xl bg-gray-50 border border-dashed border-gray-300">
                <span className="text-gray-400 text-sm font-medium">🚧 No Activites Yet</span>
              </div>
            </div>


            <div className="bg-white rounded-lg shadow-sm p-4 w-full max-w-lg border border-gray-200">
              <h2 className="text-base font-semibold text-gray-900 mb-1">Get Certified</h2>
              <p className="text-sm text-gray-600 mb-4">
                Complete POSP Certification now to become eligible to sell insurance
              </p>
              <button
                className="w-full py-2 px-4 bg-gray-300 mt-8 text-gray-600 text-sm font-medium rounded-md cursor-not-allowed"
                disabled
              >
                Start Certification
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full md:w-3/5 h-full">
            <KycUploadForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KycVerificationComp;
