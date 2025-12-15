"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Header from "../layouts/Header";
import PANAlternativePage from "./PANAlternativePage";
import CustomerPhotoUpload from "./CustomerPhotoUpload";

const KYCPage = ({ isOpen, onClose }) => {
  const [vehicleBelongTo, setVehicleBelongTo] = useState("individual");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [isPANAlternativeOpen, setIsPANAlternativeOpen] = useState(false);
  const [isCustomerPhotoOpen, setIsCustomerPhotoOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      <div className="min-h-screen">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-center gap-6">
            {/* Left Form Section */}
            <div className="w-[500px]">
              {/* Back Button and Title */}
              <div className="mb-6 mt-15 border-b pb-4">
                <div className="flex items-center gap-2 text-gray-700 mb-4">
                  <button
                    onClick={onClose}
                    className="hover:text-gray-900"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Know Your Customer
                  </h2>
                </div>
                <p className="text-gray-600 text-sm">
                  To complete the purchase, we need the following customer details.
                </p>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                {/* Warning Banner */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start justify-between">
                  <p className="text-sm text-gray-700">
                    Effective Jan 1, 2023 submission of KYC documents of proposer is mandatory for all customers as per IRDAI guidelines
                  </p>
                  <button className="text-orange-600 text-sm font-medium whitespace-nowrap ml-4">
                    Learn More
                  </button>
                </div>

                {/* Vehicle Belong To */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Vehicle Belong to
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="vehicleBelongTo"
                        value="individual"
                        checked={vehicleBelongTo === "individual"}
                        onChange={(e) => setVehicleBelongTo(e.target.value)}
                        className="w-5 h-5 text-orange-500 border-gray-300 focus:ring-orange-500"
                      />
                      <span className={`ml-2 text-base ${vehicleBelongTo === "individual" ? "text-orange-500 font-medium" : "text-gray-700"}`}>
                        Individual
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="vehicleBelongTo"
                        value="company"
                        checked={vehicleBelongTo === "company"}
                        onChange={(e) => setVehicleBelongTo(e.target.value)}
                        className="w-5 h-5 text-orange-500 border-gray-300 focus:ring-orange-500"
                      />
                      <span className={`ml-2 text-base ${vehicleBelongTo === "company" ? "text-orange-500 font-medium" : "text-gray-700"}`}>
                        Company
                      </span>
                    </label>
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth (as per PAN card)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="dd/mm/yyyy"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </div>

                {/* PAN Number */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      PAN Number
                    </label>
                    <button
                      onClick={() => setIsPANAlternativeOpen(true)}
                      className="text-blue-600 text-sm hover:underline"
                    >
                      PAN Number not Available?
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter PAN Number"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Next Button */}
                <button
                  onClick={() => setIsCustomerPhotoOpen(true)}
                  className="w-[306px] bg-[#2D3691] text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>

            {/* Right Documents Section */}
            <div className="h-[300px] w-[300px] mt-43">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Documents required for KYC
                </h3>

                {/* Mandatory Documents */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-700 mb-3">
                    Mandatory Documents
                  </p>
                  <div className="flex gap-6 mb-4">
                    <div className="flex-1 bg-orange-50 border-2 border-orange-200 rounded-lg p-2 flex flex-col items-center justify-center h-24">
                      <div className="w-12 h-12">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <circle cx="50" cy="35" r="15" fill="#FF6B35" />
                          <path d="M 30 65 Q 50 55 70 65 L 70 80 Q 50 90 30 80 Z" fill="#FF6B35" />
                          <text x="50" y="95" fontSize="12" textAnchor="middle" fill="#FF6B35" fontWeight="bold">AADHAAR</text>
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 bg-blue-50 border-2 border-blue-200 rounded-lg p-2 flex flex-col items-center justify-center h-24">
                      <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                        <svg className="w-10 h-10" viewBox="0 0 100 100">
                          <rect x="10" y="20" width="80" height="60" rx="4" fill="#3B82F6" />
                          <rect x="15" y="25" width="30" height="25" fill="#DBEAFE" />
                          <line x1="50" y1="30" x2="80" y2="30" stroke="#DBEAFE" strokeWidth="2" />
                          <line x1="50" y1="40" x2="80" y2="40" stroke="#DBEAFE" strokeWidth="2" />
                          <circle cx="30" cy="65" r="8" fill="#DBEAFE" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">
                    If mandatory documents aren't available, any one of the documents given below would be needed
                  </p>
                </div>

                {/* Optional Documents */}
                <div className="flex gap-4">
                  <div className="flex-1 bg-orange-50 border border-orange-200 rounded-lg p-2 flex flex-col items-center h-16">
                    <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                      <svg className="w-6 h-6" viewBox="0 0 100 100">
                        <rect x="20" y="15" width="60" height="70" rx="2" fill="#FF6B35" />
                        <rect x="25" y="25" width="20" height="25" fill="#FFF" />
                        <line x1="50" y1="28" x2="70" y2="28" stroke="#FFF" strokeWidth="2" />
                        <line x1="50" y1="35" x2="70" y2="35" stroke="#FFF" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 bg-red-50 border border-red-200 rounded-lg p-2 flex flex-col items-center h-16">
                    <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                      <svg className="w-6 h-6" viewBox="0 0 100 100">
                        <rect x="25" y="20" width="50" height="60" rx="2" fill="#EF4444" />
                        <circle cx="50" cy="40" r="8" fill="#FFF" />
                        <rect x="35" y="52" width="30" height="3" fill="#FFF" />
                        <rect x="35" y="60" width="30" height="3" fill="#FFF" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 bg-blue-50 border border-blue-200 rounded-lg p-2 flex flex-col items-center h-16">
                    <div className="w-10 h-10 bg-blue-900 rounded flex items-center justify-center">
                      <svg className="w-6 h-6" viewBox="0 0 100 100">
                        <rect x="30" y="25" width="40" height="50" rx="2" fill="#1E40AF" />
                        <circle cx="50" cy="45" r="8" fill="#FFD700" />
                        <text x="50" y="68" fontSize="8" textAnchor="middle" fill="#FFD700" fontWeight="bold">PASSPORT</text>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PAN Alternative Page */}
      <PANAlternativePage
        isOpen={isPANAlternativeOpen}
        onClose={() => setIsPANAlternativeOpen(false)}
      />

      {/* Customer Photo Upload Page */}
      <CustomerPhotoUpload
        isOpen={isCustomerPhotoOpen}
        onClose={() => setIsCustomerPhotoOpen(false)}
      />
    </div>
  );
};

export default KYCPage;
