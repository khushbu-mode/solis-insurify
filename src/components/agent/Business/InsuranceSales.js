"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faSearch,
  faChevronDown,
  faCar,
  faHeartbeat,
} from "@fortawesome/free-solid-svg-icons";

const InsuranceSales = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const salesData = [
    {
      id: 1,
      icon: faCar,
      customerName: "Mr. Rahul Sharma",
      policyType: "Bajaj",
      vehicleDetails: "DL AB 4567 KIA Sonet",
      amount: "₹ 10,000",
      status: "Approved",
      date: "1 day ago",
    },
    {
      id: 2,
      icon: faHeartbeat,
      customerName: "Mr. Manoj Kumar",
      policyType: "MAX&UPA+HEALTH",
      vehicleDetails: "Niva|Rupa Aspire",
      amount: "₹ 10,000",
      status: "Approved",
      date: "1 day ago",
    },
    {
      id: 3,
      icon: faCar,
      customerName: "Mr. pankaj Sharma",
      policyType: "Bajaj",
      vehicleDetails: "DL AB 4567 KIA Sonet",
      amount: "₹ 10,000",
      status: "Approved",
      date: "1 day ago",
    },
  ];

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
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
              <h1 className="text-[24px] font-medium text-gray-900">Insurance sale</h1>
            </div>

            {/* Search and Filter Section */}
            <div className="flex gap-4 mb-6">
              {/* Search Input */}
              <div className="flex-1 relative bg-[#FFFFFF]">
                <FontAwesomeIcon
                  icon={faSearch}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 border border-[#C3CED2] rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Category Dropdown */}
              <div className="relative w-48 bg-[#FFFFFF]">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border border-[#C3CED2] rounded-lg text-[15px] text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer bg-white"
                  style={{
                    backgroundImage: 'none'
                  }}
                >
                  <option value="" className="py-3 px-4 border-b border-gray-200">Category</option>
                  <option value="life" className="py-3 px-4 border-b border-gray-200">Life</option>
                  <option value="health" className="py-3 px-4 border-b border-gray-200">Health</option>
                  <option value="motor" className="py-3 px-4 border-b border-gray-200">Motor</option>
                  <option value="non-motor" className="py-3 px-4 border-b border-gray-200">Non-Motor</option>
                  <option value="group" className="py-3 px-4">Group</option>
                </select>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"
                />
              </div>
            </div>

            {/* Sales List */}
            <div className="space-y-4">
              {salesData.map((sale) => (
                <div
                  key={sale.id}
                  className="bg-white rounded-lg border border-gray-300 p-5"
                >
                  {/* Header with Icon and Date with Arrow */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={sale.icon}
                        className="text-orange-500 text-lg"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">{sale.date}</span>
                      <button
                        onClick={() => router.push("/business/insurance-details")}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6 12L10 8L6 4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Customer Name */}
                  <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                    {sale.customerName}
                  </h3>

                  {/* Details Grid */}
                  <div className="space-y-2">
                    {/* Policy Type / Amount */}
                    <div className="flex justify-between items-center">
                      <span className="text-[14px] text-gray-700">{sale.policyType}</span>
                      <span className="text-[14px] font-semibold text-gray-900">
                        {sale.amount}
                      </span>
                    </div>

                    {/* Vehicle Details */}
                    <div className="flex justify-between items-center">
                      <span className="text-[14px] text-gray-600">Vehicle Details</span>
                      <span className="text-[14px] text-gray-900">{sale.vehicleDetails}</span>
                    </div>

                    {/* Status */}
                    <div className="flex justify-between items-center">
                      <span className="text-[14px] text-gray-600">Status</span>
                      <span className="text-[13px] font-medium text-green-600 bg-green-50 px-3 py-1 rounded">
                        {sale.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InsuranceSales;
