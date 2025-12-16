"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faSearch,
  faCar,
} from "@fortawesome/free-solid-svg-icons";

const SelectPolicy = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPolicyId, setExpandedPolicyId] = useState(null);

  // Sample data - will be replaced with API data later
  const policies = [
    {
      id: 1,
      name: "Mr.Rohit",
      insuranceType: "SBIG",
      policyNumber: "DL 10 4567 | KIA Sonet",
      premium: "₹ 10,000",
      fullPolicyNumber: "POPMCAR0010127330",
      dateStarted: "03-12-24",
      endDate: "02-12-25",
    },
    {
      id: 2,
      name: "Mr.Pankaj",
      insuranceType: "Bajaj",
      policyNumber: "DL AB 4567 | KIA Sonet",
      premium: "₹ 15,000",
      fullPolicyNumber: "BAJAJ00201234567",
      dateStarted: "05-01-24",
      endDate: "04-01-25",
    },
    {
      id: 3,
      name: "Mr.Paul",
      insuranceType: "MEXABUPAHEALTH",
      policyNumber: "Niva Bupa Health",
      premium: "₹ 14,000",
      fullPolicyNumber: "NIVA00301273300",
      dateStarted: "10-03-24",
      endDate: "09-03-25",
    },
    {
      id: 4,
      name: "Mr.Neeraj",
      insuranceType: "Bajaj",
      policyNumber: "DL AB 4567 | KIA Sonet",
      premium: "₹ 11,000",
      fullPolicyNumber: "BAJAJ00401234567",
      dateStarted: "15-02-24",
      endDate: "14-02-25",
    },
    {
      id: 5,
      name: "Mr.Ankit",
      insuranceType: "MEXABUPAHEALTH",
      policyNumber: "Niva Bupa Health",
      premium: "₹ 9,000",
      fullPolicyNumber: "NIVA00501273300",
      dateStarted: "20-04-24",
      endDate: "19-04-25",
    },
    {
      id: 6,
      name: "Mr.Puneet",
      insuranceType: "Bajaj",
      policyNumber: "DL AB 4567 | KIA Sonet",
      premium: "₹ 10,000",
      fullPolicyNumber: "BAJAJ00601234567",
      dateStarted: "25-05-24",
      endDate: "24-05-25",
    },
    {
      id: 7,
      name: "Mr.Puneet",
      insuranceType: "Bajaj",
      policyNumber: "DL AB 4567 | KIA Sonet",
      premium: "₹ 10,000",
      fullPolicyNumber: "BAJAJ00701234567",
      dateStarted: "30-06-24",
      endDate: "29-06-25",
    },
    {
      id: 8,
      name: "Mr.Puneet",
      insuranceType: "Bajaj",
      policyNumber: "DL AB 4567 | KIA Sonet",
      premium: "₹ 10,000",
      fullPolicyNumber: "BAJAJ00801234567",
      dateStarted: "05-07-24",
      endDate: "04-07-25",
    },
  ];

  const handleBack = () => {
    router.back();
  };

  const handlePolicyClick = (policyId) => {
    setExpandedPolicyId(expandedPolicyId === policyId ? null : policyId);
  };

  const handleRaiseClaim = (policy) => {
    console.log("Raise claim for:", policy);
    router.push("/claim/claim-form");
  };

  const filteredPolicies = policies.filter(
    (policy) =>
      policy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.policyNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Header />

      {/* Main Layout */}
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 ml-0 lg:ml-64 p-6">
          <div className="max-w-5xl">
            {/* Page Header with Back Button */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={handleBack}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-gray-700" />
              </button>
              <h1 className="text-[24px] font-medium text-gray-900">
                Select a Policy
              </h1>
            </div>

            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <FontAwesomeIcon
                  icon={faSearch}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                />
                <input
                  type="text"
                  placeholder="Search by name / policy no."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-[#C3CED2] bg-white rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Policy List */}
            <div className="space-y-3">
              {filteredPolicies.map((policy) => (
                <div key={policy.id} className="bg-white border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => handlePolicyClick(policy.id)}
                    className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-all text-left"
                  >
                    {/* Left Section - Icon and Name */}
                    <div className="flex items-center gap-3 w-[180px] flex-shrink-0">
                      {/* Car Icon */}
                      <div className="w-10 h-10 bg-[#FFE5D9] rounded-lg flex items-center justify-center flex-shrink-0">
                        <FontAwesomeIcon
                          icon={faCar}
                          className="text-[#FF6B35] text-lg"
                        />
                      </div>

                      {/* Name */}
                      <h3 className="text-[16px] font-semibold text-gray-900">
                        {policy.name}
                      </h3>
                    </div>

                    {/* Middle Section - Policy Details */}
                    <div className="flex-1 flex items-center justify-center">
                      <div>
                        <p className="text-[14px] font-medium text-gray-700 leading-tight">
                          {policy.insuranceType}
                        </p>
                        <p className="text-[13px] text-gray-600 leading-tight">
                          {policy.policyNumber}
                        </p>
                      </div>
                    </div>

                    {/* Right Section - Premium */}
                    <div className="text-right w-[150px] flex-shrink-0">
                      <p className="text-[18px] font-semibold text-gray-900">
                        {policy.premium}
                      </p>
                    </div>
                  </button>

                  {/* Expanded Details */}
                  {expandedPolicyId === policy.id && (
                    <div className="  px-3 py-3 bg-[#FFFFFF]">
                      <div className="flex items-start justify-between">
                        {/* Left Section - Empty Spacer for Alignment */}
                        <div className="w-[180px] flex-shrink-0"></div>

                        {/* Middle Section - Policy Details */}
                        <div className="flex-1 flex items-start justify-center">
                          <div className="space-y-1 text-start">
                            <p className="text-[14px] text-gray-600">Policy Number</p>
                            <p className="text-[14px] font-semibold text-gray-900 mb-2">{policy.fullPolicyNumber}</p>
                            <p className="text-[14px] text-gray-600">
                              Date Started: <span className="font-medium text-gray-900">{policy.dateStarted}</span>
                            </p>
                            <p className="text-[14px] text-gray-600">
                              End Date: <span className="font-medium text-gray-900">{policy.endDate}</span>
                            </p>
                          </div>
                        </div>

                        {/* Right Section - Button */}
                        <div className="w-[150px] flex-shrink-0 flex justify-end items-start">
                          <button
                            onClick={() => handleRaiseClaim(policy)}
                            className="px-6 py-2 bg-[#2D3691] text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors text-[14px]"
                          >
                            Raise a Claim
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredPolicies.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-300 p-12 flex flex-col items-center justify-center min-h-[300px]">
                <p className="text-[16px] text-gray-600">
                  No policies found matching your search
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SelectPolicy;
