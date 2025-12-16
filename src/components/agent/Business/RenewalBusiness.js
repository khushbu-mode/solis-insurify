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
} from "@fortawesome/free-solid-svg-icons";

const RenewalBusiness = () => {
  const router = useRouter();
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("April");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [includesNCB, setIncludesNCB] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const handleRenewNow = () => {
    console.log("Renew Now clicked");
  };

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
              <h1 className="text-[24px] font-semibold text-gray-900">My Renewals</h1>
            </div>

            {/* Search and Renew Section */}
            <div className="flex gap-4 mb-6 max-w-[660px]">
              {/* Search Input */}
              <div className="flex-1 relative bg-[#FFFFFF]">
                <FontAwesomeIcon
                  icon={faSearch}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                />
                <input
                  type="text"
                  placeholder="Enter Registration Number(Eg: MH12NA123)"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-[#C3CED2] rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Renew Now Button */}
              <button
                onClick={handleRenewNow}
                className="px-8 py-3 bg-[#2D3691] text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap"
              >
                Renew Now
              </button>
            </div>

            {/* Filters Section */}
            <div className="flex gap-4 mb-6 max-w-[660px]">
              {/* Month Dropdown */}
              <div className="relative w-[210px] bg-[#FFFFFF]">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full px-4 py-3 border border-[#C3CED2] rounded-lg text-[15px] text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer bg-white"
                >
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"
                />
              </div>

              {/* Category Dropdown */}
              <div className="relative w-[210px] bg-[#FFFFFF]">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-[#C3CED2] rounded-lg text-[15px] text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer bg-white"
                >
                  <option value="">Category</option>
                  <option value="life">Life</option>
                  <option value="health">Health</option>
                  <option value="motor">Motor</option>
                  <option value="non-motor">Non-Motor</option>
                  <option value="group">Group</option>
                </select>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"
                />
              </div>

              {/* Includes NCB Button */}
              <button
                onClick={() => setIncludesNCB(!includesNCB)}
                className={`w-[210px] flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors ${
                  includesNCB
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-white text-gray-700 border border-[#C3CED2]'
                }`}
              >
                <span className="text-[15px]">Includes NCB</span>
                <img
                  src="/icons/settingIcon.svg"
                  alt="setting-icon"
                  className="w-4 h-4"
                  style={{ filter: includesNCB ? 'brightness(0) invert(1)' : 'none' }}
                />
              </button>
            </div>

            {/* Renewed Policies Section */}
            <div className="bg-white rounded-lg border border-gray-300 mb-4 max-w-[660px]">
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50">
                <span className="text-[15px] font-medium text-gray-900">Renewed Policies (0)</span>
                <div className="flex items-center gap-4">
                  <span className="text-[14px] text-gray-600">Total Premium: ₹0</span>
                  <FontAwesomeIcon icon={faChevronDown} className="text-gray-400 text-sm" />
                </div>
              </div>
            </div>

            {/* Expiring Soon Section */}
            <div className="bg-white rounded-lg border border-gray-300 max-w-[660px]">
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50">
                <span className="text-[15px] font-medium text-gray-900">Expiring Soon (0)</span>
                <div className="flex items-center gap-4">
                  <span className="text-[14px] text-gray-600">Total Premium: ₹0</span>
                  <FontAwesomeIcon icon={faChevronDown} className="text-gray-400 text-sm" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RenewalBusiness;
