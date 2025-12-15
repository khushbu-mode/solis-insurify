"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../../layouts/Header";

const PreviousPolicyDetails = () => {
  const router = useRouter();
  const [previousODCoverExpiryDate, setPreviousODCoverExpiryDate] = useState("25/04/21");
  const [policyExpiredMore90Days, setPolicyExpiredMore90Days] = useState(false);
  const [claimFiledLastYear, setClaimFiledLastYear] = useState("No");
  const [noClaimBonus, setNoClaimBonus] = useState("50");
  const [previousODCoverPolicyNumber, setPreviousODCoverPolicyNumber] = useState("");
  const [previousPolicyInsurer, setPreviousPolicyInsurer] = useState("Iffco Tokio");
  const [tpPolicyEndDate, setTpPolicyEndDate] = useState("25/04/21");
  const [tpPolicyInsurer, setTpPolicyInsurer] = useState("");
  const [tpPolicyNumber, setTpPolicyNumber] = useState("");

  const steps = [
    { number: 1, title: "Contact Details", completed: true, active: false },
    { number: 2, title: "Personal Details", completed: true, active: false },
    { number: 3, title: "Vehicle Details", completed: true, active: false },
    { number: 4, title: "Previous Policy Details", completed: false, active: true },
    { number: 5, title: "Payments", completed: false, active: false },
  ];

  const handleNext = () => {
    // Navigate to Payments page
    router.push("/checkout/payments");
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
                  <h2 className="text-[21px] font-mediums text-gray-900 mb-6">Previous Policy Details</h2>

                  {/* Previous OD Cover Expiry Date */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Previous OD Cover Expiry Date</label>
                    <input
                      type="text"
                      placeholder="dd/mm/yy"
                      value={previousODCoverExpiryDate}
                      onChange={(e) => setPreviousODCoverExpiryDate(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Policy expired more than 90 days ago */}
                  <div className="mb-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={policyExpiredMore90Days}
                        onChange={(e) => setPolicyExpiredMore90Days(e.target.checked)}
                        className="w-4 h-4 text-[#2D3691] border-gray-300 rounded focus:ring-[#2D3691]"
                      />
                      <span className="ml-2 text-sm text-gray-700">Policy expired more than 90 days ago</span>
                    </label>
                  </div>

                  {/* Did you file your claim last year? */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-3">Did you file your claim last year?</label>
                    <div className="flex gap-6">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="claimFiledLastYear"
                          value="No"
                          checked={claimFiledLastYear === "No"}
                          onChange={(e) => setClaimFiledLastYear(e.target.value)}
                          className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">No</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="claimFiledLastYear"
                          value="Yes"
                          checked={claimFiledLastYear === "Yes"}
                          onChange={(e) => setClaimFiledLastYear(e.target.value)}
                          className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">Yes</span>
                      </label>
                    </div>
                  </div>

                  {/* No Claim Bonus (NCB) on previous policy (%) */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">No Claim Bonus (NCB) on previous policy (%)</label>
                    <select
                      value={noClaimBonus}
                      onChange={(e) => setNoClaimBonus(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="0">0</option>
                      <option value="20">20</option>
                      <option value="25">25</option>
                      <option value="35">35</option>
                      <option value="45">45</option>
                      <option value="50">50</option>
                    </select>
                  </div>

                  {/* Previous OD Cover Policy Number */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Previous OD Cover Policy Number</label>
                    <input
                      type="text"
                      placeholder="Enter Policy Number"
                      value={previousODCoverPolicyNumber}
                      onChange={(e) => setPreviousODCoverPolicyNumber(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Previous Policy Insurer */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Previous Policy Insurer</label>
                    <select
                      value={previousPolicyInsurer}
                      onChange={(e) => setPreviousPolicyInsurer(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Iffco Tokio">Iffco Tokio</option>
                      <option value="HDFC ERGO">HDFC ERGO</option>
                      <option value="ICICI Lombard">ICICI Lombard</option>
                      <option value="Bajaj Allianz">Bajaj Allianz</option>
                      <option value="Tata AIG">Tata AIG</option>
                      <option value="Reliance General">Reliance General</option>
                      <option value="New India Assurance">New India Assurance</option>
                      <option value="United India Insurance">United India Insurance</option>
                      <option value="National Insurance">National Insurance</option>
                      <option value="Oriental Insurance">Oriental Insurance</option>
                    </select>
                  </div>

                  {/* TP Policy End Date */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">TP Policy End Date</label>
                    <input
                      type="text"
                      placeholder="dd/mm/yy"
                      value={tpPolicyEndDate}
                      onChange={(e) => setTpPolicyEndDate(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* TP Policy Insurer */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">TP Policy Insurer</label>
                    <select
                      value={tpPolicyInsurer}
                      onChange={(e) => setTpPolicyInsurer(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Insurer</option>
                      <option value="Iffco Tokio">Iffco Tokio</option>
                      <option value="HDFC ERGO">HDFC ERGO</option>
                      <option value="ICICI Lombard">ICICI Lombard</option>
                      <option value="Bajaj Allianz">Bajaj Allianz</option>
                      <option value="Tata AIG">Tata AIG</option>
                      <option value="Reliance General">Reliance General</option>
                      <option value="New India Assurance">New India Assurance</option>
                      <option value="United India Insurance">United India Insurance</option>
                      <option value="National Insurance">National Insurance</option>
                      <option value="Oriental Insurance">Oriental Insurance</option>
                    </select>
                  </div>

                  {/* TP Policy Number */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">TP Policy Number</label>
                    <input
                      type="text"
                      placeholder="Enter Policy Number"
                      value={tpPolicyNumber}
                      onChange={(e) => setTpPolicyNumber(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={handleNext}
                    className="w-full bg-[#2D3691] text-white py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Next
                  </button>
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

export default PreviousPolicyDetails;
