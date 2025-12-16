"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

const PerformanceReport = () => {
  const router = useRouter();
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("Apr 2025");
  const [selectedFilter, setSelectedFilter] = useState("Submitted");
  const [selectedCategory, setSelectedCategory] = useState("Category");

  const timePeriods = ["Apr 2025", "Mar 2025", "This Quarter", "Last Quarter"];

  // Sample data - will be replaced with API data later
  const reportData = {
    totalPolicy: 0,
    totalPremium: 0,
    quotesAndSales: {
      last7Days: {
        quote: 1,
        sales: 0,
      },
      last30Days: {
        quote: 1,
        sales: 0,
      },
      last90Days: {
        quote: 1,
        sales: 0,
      },
    },
    policySold: {
      pending: 0,
      issued: 0,
      canceled: 0,
    },
  };

  const handleBack = () => {
    router.back();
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
              <h1 className="text-[24px] font-medium text-gray-900">
                Performance Report
              </h1>
            </div>

            {/* Filters Section */}
            <div className="flex items-center justify-between mb-6">
              {/* Time Period Filters */}
              <div className="flex gap-3">
                {timePeriods.map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedTimePeriod(period)}
                    className={`px-4 py-2 rounded-lg text-[14px] font-medium whitespace-nowrap transition-colors ${
                      selectedTimePeriod === period
                        ? "bg-[#FF6B35] text-white"
                        : "bg-white text-gray-700 border border-[#C3CED2] hover:bg-gray-50"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>

              {/* Category Dropdown */}
              <div className="relative w-[180px] bg-white">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-[#C3CED2] rounded-lg text-[14px] text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer bg-white"
                >
                  <option value="Category">Category</option>
                  <option value="Life">Life</option>
                  <option value="Health">Health</option>
                  <option value="Motor">Motor</option>
                  <option value="Non-Motor">Non-Motor</option>
                  <option value="Group">Group</option>
                </select>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"
                />
              </div>
            </div>

            {/* Submitted/Issued Filter */}
            <div className="flex gap-4 mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="filter"
                  value="Submitted"
                  checked={selectedFilter === "Submitted"}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35]"
                />
                <span className="text-[15px] text-gray-900">Submitted</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="filter"
                  value="Issued"
                  checked={selectedFilter === "Issued"}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35]"
                />
                <span className="text-[15px] text-gray-900">Issued</span>
              </label>
            </div>

            {/* Total Policy and Premium */}
            <div className="grid grid-cols-2 gap-4 mb-6 ">
              <div className="bg-white rounded-lg border border-gray-300 p-5 flex items-center justify-between">
                <p className="text-[16px] text-gray-600 mb-2">Total POLICY</p>
                <p className="text-[32px] font-bold text-gray-900">
                  {reportData.totalPolicy}
                </p>
              </div>
              <div className="bg-white rounded-lg border border-gray-300 p-5 flex items-center justify-between">
                <p className="text-[16px] text-gray-600 mb-2">Total Premium</p>
                <p className="text-[32px] font-bold text-gray-900">
                  ₹ {reportData.totalPremium}
                </p>
              </div>
            </div>

            {/* Quotes & Sales Overview */}
            <div className="bg-white rounded-lg border border-gray-300 p-6 mb-6">
              <h2 className="text-[20px] font-medium text-gray-900 border-b border-gray-300 p-3 mb-4">
                Quotes & Sales Overview
              </h2>

              <div className="grid grid-cols-3 gap-4">
                {/* Last 7 Days */}
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <div className="bg-[#C8C8DC] p-4">
                    <p className="text-[15px] font-medium text-gray-700">
                      Last 7 Days
                    </p>
                  </div>
                  <div className="bg-white p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[14px] text-gray-600 mb-2">Quote</p>
                        <p className="text-[32px] font-bold text-gray-900">
                          {reportData.quotesAndSales.last7Days.quote}
                        </p>
                      </div>
                      <div>
                        <p className="text-[14px] text-gray-600 mb-2">Sales</p>
                        <p className="text-[32px] font-bold text-gray-900">
                          {reportData.quotesAndSales.last7Days.sales}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Last 30 Days */}
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <div className="bg-[#B8B8D4] p-4">
                    <p className="text-[15px] font-medium text-gray-700">
                      Last 30 Days
                    </p>
                  </div>
                  <div className="bg-white p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[14px] text-gray-600 mb-2">Quote</p>
                        <p className="text-[32px] font-bold text-gray-900">
                          {reportData.quotesAndSales.last30Days.quote}
                        </p>
                      </div>
                      <div>
                        <p className="text-[14px] text-gray-600 mb-2">Sales</p>
                        <p className="text-[32px] font-bold text-gray-900">
                          {reportData.quotesAndSales.last30Days.sales}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Last 90 Days */}
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <div className="bg-[#C8C8DC] p-4">
                    <p className="text-[15px] font-medium text-gray-700">
                      Last 90 Days
                    </p>
                  </div>
                  <div className="bg-white p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[14px] text-gray-600 mb-2">Quote</p>
                        <p className="text-[32px] font-bold text-gray-900">
                          {reportData.quotesAndSales.last90Days.quote}
                        </p>
                      </div>
                      <div>
                        <p className="text-[14px] text-gray-600 mb-2">Sales</p>
                        <p className="text-[32px] font-bold text-gray-900">
                          {reportData.quotesAndSales.last90Days.sales}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Policy Sold */}
            <div className="bg-white rounded-lg border border-gray-300 p-6">
              <h2 className="text-[20px] font-medium text-gray-900 mb-4">
                Policy Sold
              </h2>

              <div className="grid grid-cols-3 gap-4">
                {/* Pending */}
                <div className="bg-[#FFDDD0] rounded-lg p-5 flex items-center justify-between">
                  <p className="text-[14px] font-medium text-gray-700">
                    Pending
                  </p>
                  <p className="text-[32px] font-bold text-gray-900">
                    {reportData.policySold.pending}
                  </p>
                </div>

                {/* Issued */}
                <div className="bg-[#C8C8DC] rounded-lg p-5 flex items-center justify-between">
                  <p className="text-[14px] font-medium text-gray-700">
                    Issued
                  </p>
                  <p className="text-[32px] font-bold text-gray-900">
                    {reportData.policySold.issued}
                  </p>
                </div>

                {/* Canceled */}
                <div className="bg-[#FFDDD0] rounded-lg p-5 flex items-center justify-between">
                  <p className="text-[14px] font-medium text-gray-700">
                    Canceled
                  </p>
                  <p className="text-[32px] font-bold text-gray-900">
                    {reportData.policySold.canceled}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PerformanceReport;
