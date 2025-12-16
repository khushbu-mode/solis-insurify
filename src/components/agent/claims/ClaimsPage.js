"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faPlus,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

const ClaimsPage = () => {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState("Active");
  const [searchQuery, setSearchQuery] = useState("");
  const [showClaimTypeModal, setShowClaimTypeModal] = useState(false);

  // Sample data - will be replaced with API data later
  const claimsData = {
    active: [],
    solved: [],
  };

  const handleRaiseNewClaim = () => {
    setShowClaimTypeModal(true);
  };

  const closeClaimTypeModal = () => {
    setShowClaimTypeModal(false);
  };

  const handleFileNewClaim = () => {
    setShowClaimTypeModal(false);
    router.push("/claim/select-policy");
  };

  const handleNeedHelp = () => {
    console.log("Need help in existing claim clicked");
    // Will navigate to help page or open help form
    setShowClaimTypeModal(false);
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
          <div className="max-w-6xl">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-[28px] font-medium text-gray-900">Claims</h1>
            </div>

            {/* Tabs and Actions Section */}
            <div className="flex items-center justify-between mb-6">
              {/* Tabs */}
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedTab("Active")}
                  className={`px-5 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                    selectedTab === "Active"
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-700 border border-[#C3CED2] hover:bg-gray-50"
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setSelectedTab("Solved")}
                  className={`px-5 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                    selectedTab === "Solved"
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-700 border border-[#C3CED2] hover:bg-gray-50"
                  }`}
                >
                  Solved
                </button>
              </div>

              {/* Search and Raise Claim Button */}
              <div className="flex items-center gap-4">
                {/* Search Input */}
                <div className="relative w-[350px]">
                  <FontAwesomeIcon
                    icon={faSearch}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 border border-[#C3CED2] bg-[#FFFFFF] rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Raise New Claim Button */}
                <button
                  onClick={handleRaiseNewClaim}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#2D3691] text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap"
                >
                  <FontAwesomeIcon icon={faPlus} className="text-sm" />
                  <span className="text-[15px]">Raise a New Claim</span>
                </button>
              </div>
            </div>

            {/* Active Claims Count */}
            <div className="mb-4">
              <p className="text-[15px] font-medium text-gray-900">
                No Active Claims (0)
              </p>
            </div>

            {/* Empty State */}
            <div className="bg-white rounded-lg border border-gray-300 p-12 flex flex-col items-center justify-center min-h-[400px]">
              {/* Empty State Icon */}
              <div className="mb-4">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="20"
                    y="25"
                    width="40"
                    height="30"
                    rx="2"
                    fill="#9CA3AF"
                  />
                  <rect
                    x="25"
                    y="20"
                    width="30"
                    height="5"
                    rx="1"
                    fill="#6B7280"
                  />
                  <circle cx="40" cy="35" r="3" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Empty State Text */}
              <p className="text-[16px] font-medium text-gray-900">
                No Claims raised
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Claim Type Selection Modal */}
      {showClaimTypeModal && (
        <div className="fixed inset-0 bg-gray-100 bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 relative shadow-lg">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-semibold text-gray-900">
                Select type of claim
              </h2>
              <button
                onClick={closeClaimTypeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FontAwesomeIcon icon={faTimes} className="text-lg" />
              </button>
            </div>

            {/* Claim Options */}
            <div className="space-y-3">
              {/* File a new claim */}
              <button
                onClick={handleFileNewClaim}
                className="w-full bg-[#FFFFFF] border-2 border-[#7F7F7F] rounded-lg p-5 flex items-center justify-between hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <span className="text-[24px] font-medium text-gray-900">
                  File a new claim
                </span>
                <div className="w-16 h-16 flex items-center justify-center">
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='25' r='10' fill='%23333'/%3E%3Cpath d='M40 35 Q50 38 60 35 L60 50 Q60 52 58 52 L42 52 Q40 52 40 50 Z' fill='%23666'/%3E%3Crect x='35' y='50' width='30' height='25' rx='2' fill='%233B5998'/%3E%3Crect x='40' y='55' width='20' height='15' rx='1' fill='%23999'/%3E%3Cpath d='M30 45 L35 50 L35 75 L30 70 Z' fill='%23DDA0A0'/%3E%3Cpath d='M70 45 L65 50 L65 75 L70 70 Z' fill='%23DDA0A0'/%3E%3Cline x1='42' y1='60' x2='47' y2='60' stroke='%23666' stroke-width='1'/%3E%3Cline x1='42' y1='65' x2='47' y2='65' stroke='%23666' stroke-width='1'/%3E%3C/svg%3E"
                    alt="File claim"
                    className="w-full h-full"
                  />
                </div>
              </button>

              {/* Need help in existing claim */}
              <button
                onClick={handleNeedHelp}
                className="w-full bg-white border-2 border-[#7F7F7F] rounded-lg p-5 flex items-center justify-between hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <span className="text-[24px] font-medium text-gray-900">
                  Need help in existing claim
                </span>
                <div className="w-16 h-16 flex items-center justify-center relative">
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='45' cy='25' r='10' fill='%23333'/%3E%3Cpath d='M35 35 Q45 38 55 35 L55 50 Q55 52 53 52 L37 52 Q35 52 35 50 Z' fill='%23666'/%3E%3Crect x='30' y='50' width='30' height='25' rx='2' fill='%233B5998'/%3E%3Cpath d='M25 45 L30 50 L30 75 L25 70 Z' fill='%23DDA0A0'/%3E%3Cpath d='M65 45 L60 50 L60 75 L65 70 Z' fill='%23DDA0A0'/%3E%3Ccircle cx='75' cy='25' r='12' fill='%23E8E8F0'/%3E%3Ctext x='75' y='33' text-anchor='middle' font-size='20' font-weight='bold' fill='%233B5998'%3E?%3C/text%3E%3C/svg%3E"
                    alt="Get help"
                    className="w-full h-full"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClaimsPage;
