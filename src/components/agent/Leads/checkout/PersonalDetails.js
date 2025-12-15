"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../../layouts/Header";

const PersonalDetails = () => {
  const router = useRouter();
  const [panNumber] = useState("GDFY04568");
  const [aadharNumber, setAadharNumber] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [occupation, setOccupation] = useState("");
  const [annualIncome, setAnnualIncome] = useState("");

  const steps = [
    { number: 1, title: "Contact Details", completed: true, active: false },
    { number: 2, title: "Personal Details", completed: false, active: true },
    { number: 3, title: "Vehicle Details", completed: false, active: false },
    { number: 4, title: "Previous Policy Details", completed: false, active: false },
    { number: 5, title: "Payments", completed: false, active: false },
  ];

  const handleNext = () => {
    // Navigate to Vehicle Details page
    router.push("/checkout/vahical-details");
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      <div className="min-h-screen">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8 mt-16">
          {/* Checkout Header */}
          <div className="mb-6">
            <h1 className="text-[24px] font-medium text-gray-900 mb-2">Checkout</h1>
            <p className="text-[16px] font-regular text-gray-600">
              Important: Refer to your RC and current policy copy to provide accurate data to ensure easier claim settlement process.
            </p>
          </div>

          <div className="flex gap-6">
            {/* Left Side - Steps and Form */}
            <div className="flex-1">
              <div className="flex gap-6">
                {/* Steps Sidebar */}
                <div className="w-64">
                  {steps.map((step, index) => (
                    <div key={step.number} className="relative mb-12 last:mb-0">
                      {/* Vertical Line - extends to next step */}
                      {index < steps.length - 1 && (
                        <div
                          className={`absolute left-0 top-5 w-0.5 h-[calc(100%+3rem)] ${
                            step.completed ? "bg-[#00A619]" : "bg-gray-300"
                          }`}
                        ></div>
                      )}

                      {/* Horizontal Line */}
                      <div className={`absolute left-0 top-5 w-6 h-0.5 ${
                        step.completed || step.active ? "bg-[#00A619]" : "bg-gray-300"
                      }`}></div>

                      <div className="flex items-center gap-4 pl-6">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                            step.completed
                              ? "bg-[#00A619] text-white"
                              : step.active
                              ? "bg-black text-white"
                              : "bg-[#E0E0E0] text-gray-400"
                          }`}
                        >
                          {step.completed ? "✓" : step.number}
                        </div>
                        <span
                          className={`text-[16px] ${
                            step.completed
                              ? "font-medium text-[#00A619]"
                              : step.active
                              ? "font-medium text-black"
                              : "text-[#BDBDBD]"
                          }`}
                        >
                          {step.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form Section */}
                <div className="flex-1 bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-[21px] font-mediums text-gray-900 mb-6">Personal Details</h2>

                  {/* PAN Number */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">PAN Number</label>
                    <input
                      type="text"
                      name="GDFY04568"
                      value={panNumber}
                      disabled
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md
               text-gray-700 bg-gray-100 cursor-not-allowed"                    />
                  </div>

                  {/* Aadhar Number */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Aadhar Number</label>
                    <input
                      type="text"
                      placeholder="Enter Aadhar Number"
                      value={aadharNumber}
                      onChange={(e) => setAadharNumber(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Marital Status */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Marital Status</label>
                    <select
                      value={maritalStatus}
                      onChange={(e) => setMaritalStatus(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Divorced">Divorced</option>
                      <option value="Widowed">Widowed</option>
                    </select>
                  </div>

                  {/* Occupation */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                    <select
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select</option>
                      <option value="Salaried">Salaried</option>
                      <option value="Self-Employed">Self-Employed</option>
                      <option value="Business">Business</option>
                      <option value="Professional">Professional</option>
                      <option value="Retired">Retired</option>
                      <option value="Student">Student</option>
                      <option value="Homemaker">Homemaker</option>
                    </select>
                  </div>

                  {/* Annual Income */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income</label>
                    <select
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select</option>
                      <option value="0-3">Less than 3 Lakhs</option>
                      <option value="3-5">3-5 Lakhs</option>
                      <option value="5-10">5-10 Lakhs</option>
                      <option value="10-20">10-20 Lakhs</option>
                      <option value="20+">Above 20 Lakhs</option>
                    </select>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="flex-1 bg-white text-gray-700 border border-gray-300 py-3 rounded-md font-medium hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex-1 bg-[#2D3691] text-white py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Order Summary */}
            <div className="w-96">
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden sticky top-24">
                <div className="flex items-start gap-3 p-5 border-b border-gray-100">
                  <div className="w-20 h-16 bg-white rounded flex items-center justify-center border border-gray-200">
                    <span className="text-2xl font-bold text-black">digit</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-gray-900 mb-0.5">Honda Activa 125</p>
                    <p className="text-[13px] text-gray-500">2021, Petrol, Smart</p>
                    <p className="text-[13px] text-gray-500">OBD2B BSVI (125 CC)</p>
                  </div>
                </div>

                <div className="p-5 space-y-3.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Order Id</span>
                    <span className="text-[14px] font-medium text-gray-900">MHL3LETYKET</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">IDV Amount</span>
                    <span className="text-[14px] font-medium text-gray-900">₹ 40,105</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Policy Type</span>
                    <span className="text-[14px] font-medium text-gray-900">1 Year old</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Add-ons</span>
                    <span className="text-[14px] font-medium text-gray-900">MHL3LETYKET</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">Digit CPA cover</span>
                    <span className="text-[14px] font-medium text-gray-900"></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-gray-600">GST Tax (@ 18%)</span>
                    <span className="text-[14px] font-medium text-gray-900">₹92</span>
                  </div>
                </div>

                <div className="bg-[#2D3691] text-white py-4 px-5 flex items-center justify-between">
                  <span className="text-[16px] font-medium">Total Premium</span>
                  <span className="text-[18px] font-bold">₹ 604</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
