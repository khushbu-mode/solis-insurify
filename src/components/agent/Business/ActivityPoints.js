"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faDownload,
  faCircleInfo,
  faTimes,
  faCheckCircle,
  faMoneyBill,
} from "@fortawesome/free-solid-svg-icons";

const ActivityPoints = () => {
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState("Apr 2025");
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedCycle, setSelectedCycle] = useState(null);

  const months = [
    "Apr 2025",
    "Mar 2025",
    "Feb 2025",
    "Jan 2025",
    "Dec 2024",
    "Nov 2024",
  ];

  // Sample data structure - will be replaced with API data later
  const cycleData = {
    "Apr 2025": {
      cycle1: {
        dateRange: "1 Apr - 15 Apr",
        status: "Processing",
        earnedPoints: 0,
        entries: [],
      },
      cycle2: {
        dateRange: "16 Apr - 30 Apr",
        status: "Not Started",
        earnedPoints: 0,
        entries: [],
      },
      totalEarning: 0,
    },
    "Mar 2025": {
      cycle1: {
        dateRange: "1 Mar - 15 Mar",
        status: "Processing",
        earnedPoints: 0,
        entries: [
          {
            name: "Mr. Rohit Agrwal",
            type: "FF_ST_n Adjustment",
            issuedDate: "3 Aug 2024",
            points: -2374,
            hasInfo: true,
          },
        ],
      },
      cycle2: {
        dateRange: "16 Apr - 30 Apr",
        status: "Not Started",
        earnedPoints: 0,
        entries: [],
      },
      totalEarning: -2374,
    },
  };

  // Get data for selected month or default to Apr 2025
  const currentData = cycleData[selectedMonth] || cycleData["Apr 2025"];

  const handleBack = () => {
    router.back();
  };

  const handleDownloadStatement = () => {
    console.log("Download Statement clicked");
    // API integration will be done later
  };

  const handleDetailsClick = (cycleNumber) => {
    setSelectedCycle(cycleNumber);
    setShowDetailsModal(true);
  };

  const closeModal = () => {
    setShowDetailsModal(false);
    setSelectedCycle(null);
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
              <h1 className="text-[24px] font-semibold text-gray-900">
                Activity Points
              </h1>
            </div>

            {/* Month Tabs */}
            <div className="flex gap-3 mb-6 overflow-x-auto">
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className={`px-4 py-2 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors ${
                    selectedMonth === month
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-700 border border-[#C3CED2]"
                  }`}
                >
                  {month}
                </button>
              ))}
            </div>

            {/* Cycles Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Cycle 1 */}
              <div className="bg-white rounded-lg border border-gray-300 p-5">
                {/* Cycle Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-[16px] font-semibold text-gray-900 mb-1">
                      Cycle 1
                    </h3>
                    <p className="text-[13px] text-gray-600">
                      {currentData.cycle1.dateRange} · {currentData.cycle1.status}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDetailsClick(1)}
                    className="text-[14px] text-[#FF6B35] font-medium hover:underline"
                  >
                    Details
                  </button>
                </div>

                {/* Earned Points */}
                <div className="mb-3">
                  <p className="text-[13px] text-gray-600 mb-1">Earned Points</p>
                  <p className="text-[32px] font-bold text-gray-900">
                    {currentData.cycle1.earnedPoints}
                  </p>
                </div>

                {/* Cycle 1 Entries */}
                {currentData.cycle1.entries.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {currentData.cycle1.entries.map((entry, index) => (
                      <div key={index} className="border-t pt-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[15px] font-medium text-gray-900">
                              {entry.name}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <p className="text-[13px] text-gray-500">
                                {entry.type}
                              </p>
                              {entry.hasInfo && (
                                <FontAwesomeIcon
                                  icon={faCircleInfo}
                                  className="text-[#FF6B35] text-xs"
                                />
                              )}
                            </div>
                            <p className="text-[12px] text-gray-400 mt-1">
                              Issued on {entry.issuedDate}
                            </p>
                          </div>
                          <p className="text-[18px] font-semibold text-gray-900">
                            {entry.points.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cycle 2 */}
              <div className="bg-white rounded-lg border border-gray-300 p-5">
                {/* Cycle Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-[16px] font-semibold text-gray-900 mb-1">
                      Cycle 2
                    </h3>
                    <p className="text-[13px] text-gray-600">
                      {currentData.cycle2.dateRange} · {currentData.cycle2.status}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDetailsClick(2)}
                    className="text-[14px] text-[#FF6B35] font-medium hover:underline"
                  >
                    Details
                  </button>
                </div>

                {/* Earned Points */}
                <div className="mb-3">
                  <p className="text-[13px] text-gray-600 mb-1">Earned Points</p>
                  <p className="text-[32px] font-bold text-gray-900">
                    {currentData.cycle2.earnedPoints}
                  </p>
                </div>

                {/* Cycle 2 Entries - Show message for Mar 2025 */}
                {currentData.cycle2.entries.length === 0 &&
                  selectedMonth === "Mar 2025" && (
                    <div className="mt-4 pt-3 border-t">
                      <p className="text-[14px] text-gray-500">
                        No entries found for this cycle
                      </p>
                    </div>
                  )}
              </div>
            </div>

            {/* Total Earning Section */}
            <div className="bg-[#F5F5F5] rounded-lg border border-gray-300 p-5 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-gray-900">
                  Total Earning this month
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-[32px] font-bold text-gray-900">
                    {currentData.totalEarning.toLocaleString()}
                  </span>
                  {selectedMonth === "Mar 2025" && (
                    <button
                      onClick={handleDownloadStatement}
                      className="flex items-center gap-2 px-4 py-2 border border-[#FF6B35] text-[#FF6B35] rounded-lg hover:bg-[#FF6B35] hover:text-white transition-colors"
                    >
                      <FontAwesomeIcon icon={faDownload} className="text-sm" />
                      <span className="text-[14px] font-medium">
                        Download Statement
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div className="bg-[#FFF9E6] border-l-4 border-[#FFB800] rounded-lg p-5">
              <h4 className="text-[15px] font-semibold text-gray-900 mb-3">
                Notes
              </h4>
              <ul className="space-y-2 text-[13px] text-gray-700">
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    You earn activity points for sales, quotes, and other
                    promotional activity.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    Tier bonuses will be automatically added once you cross tier
                    level.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>Download the statement for full calculation details.</span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    Your final points will be ready as per cycle. You will be
                    notified when it is ready.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>•</span>
                  <span>
                    In case you still have questions, please contact your RM.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </div>

      {/* Details Modal */}
      {showDetailsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-[20px] font-semibold text-gray-900">
                  Cycle {selectedCycle}
                </h2>
                <p className="text-[14px] text-gray-600 mt-1">
                  {selectedCycle === 1
                    ? currentData.cycle1.dateRange
                    : currentData.cycle2.dateRange}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[14px] text-gray-600">
                  {selectedCycle === 1
                    ? currentData.cycle1.earnedPoints
                    : currentData.cycle2.earnedPoints}{" "}
                  Points
                </p>
                <button
                  onClick={closeModal}
                  className="mt-2 text-gray-400 hover:text-gray-600"
                >
                  <FontAwesomeIcon icon={faTimes} className="text-xl" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Timeline */}
              <div className="flex items-center justify-between mb-8 relative">
                {/* Processing */}
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      selectedCycle === 1
                        ? "bg-gray-200"
                        : "bg-gray-200"
                    }`}
                  >
                    <div className="w-6 h-6 border-4 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <p className="text-[13px] font-medium text-gray-900 mt-2">
                    Processing
                  </p>
                </div>

                {/* Connector Line */}
                <div className="flex-1 h-0.5 bg-gray-300 -mx-2"></div>

                {/* Finalised */}
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      selectedMonth === "Mar 2025" && selectedCycle === 1
                        ? "bg-purple-200"
                        : "bg-gray-200"
                    }`}
                  >
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className={`text-2xl ${
                        selectedMonth === "Mar 2025" && selectedCycle === 1
                          ? "text-purple-600"
                          : "text-gray-400"
                      }`}
                    />
                  </div>
                  <p className="text-[13px] font-medium text-gray-900 mt-2">
                    Finalised
                  </p>
                </div>

                {/* Connector Line */}
                <div className="flex-1 h-0.5 bg-gray-300 -mx-2"></div>

                {/* Credited */}
                <div className="flex flex-col items-center flex-1">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={faMoneyBill}
                      className="text-2xl text-gray-400"
                    />
                  </div>
                  <p className="text-[13px] font-medium text-gray-900 mt-2">
                    Credited
                  </p>
                </div>
              </div>

              {/* Timeline Dates */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex-1 text-left">
                  <p className="text-[12px] text-gray-500">
                    To be finalized on
                  </p>
                  <p className="text-[14px] font-medium text-gray-900">
                    {selectedMonth === "Apr 2025" && selectedCycle === 1
                      ? "14 May 2025"
                      : selectedMonth === "Mar 2025" && selectedCycle === 1
                      ? "14 Apr 2025"
                      : "14 May 2025"}
                  </p>
                </div>
                <div className="flex-1"></div>
                <div className="flex-1 text-right">
                  <p className="text-[12px] text-gray-500">
                    To be Credited on
                  </p>
                  <p className="text-[14px] font-medium text-gray-900">
                    {selectedMonth === "Apr 2025" && selectedCycle === 1
                      ? "16 May 2025"
                      : selectedMonth === "Mar 2025" && selectedCycle === 1
                      ? "16 Apr 2025"
                      : "16 May 2025"}
                  </p>
                </div>
              </div>

              {/* Warning Note */}
              <div className="bg-[#FFF9E6] border-l-4 border-[#FFB800] rounded-lg p-4 mb-4">
                <div className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleInfo}
                    className="text-[#FFB800] text-lg mt-0.5"
                  />
                  <p className="text-[13px] text-gray-700">
                    Please note that the total activity points will change after
                    the cumulative standard deduction is calculated
                  </p>
                </div>
              </div>

              {/* Help Text */}
              <p className="text-[13px] text-gray-700">
                If you have any issues with the entries of this cycle, please
                contact the{" "}
                <span className="text-green-600 font-medium cursor-pointer hover:underline">
                  Help Center
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityPoints;
