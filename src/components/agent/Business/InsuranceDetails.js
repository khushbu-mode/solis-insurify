"use client";

import { useRouter } from "next/navigation";
import Header from "../../layouts/Header";
import Sidebar from "../../layouts/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCar,
  faDownload,
  faShareNodes,
  faCircleQuestion,
} from "@fortawesome/free-solid-svg-icons";

const InsuranceDetails = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleQuery = () => {
    console.log("Query clicked");
  };

  const handleDownload = () => {
    console.log("Download clicked");
  };

  const handleShare = () => {
    console.log("Share clicked");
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
              <h1 className="text-[24px] font-medium text-gray-900">Insurance Details</h1>
            </div>

            {/* Details Card */}
            <div className="bg-white rounded-lg border border-gray-300 p-5">
              {/* Header Section with Icon and Action Buttons */}
              <div className="flex items-start justify-between mb-6 pb-6 border-b border-gray-200">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faCar}
                    className="text-orange-500 text-xl"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleQuery}
                    className="flex items-center gap-2 px-4 py-2 border border-[#2D3691] text-[#2D3691] rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    <FontAwesomeIcon icon={faCircleQuestion} className="text-sm" />
                    <span className="text-sm font-medium">Query</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 border border-[#2D3691] text-[#2D3691] rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    <FontAwesomeIcon icon={faDownload} className="text-sm" />
                    <span className="text-sm font-medium">Download</span>
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 border border-[#2D3691] text-[#2D3691] rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    <FontAwesomeIcon icon={faShareNodes} className="text-sm" />
                    <span className="text-sm font-medium">Share</span>
                  </button>
                </div>
              </div>

              {/* Customer Name */}
              <h3 className="text-[18px] font-semibold text-gray-900 mb-6">
                Mr. Rahul Sharma
              </h3>

              {/* Details Grid */}
              <div className="space-y-4">
                {/* Bajaj / Amount */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">Bajaj</span>
                  <span className="text-[15px] font-extrabold text-[#2D3691]">₹ 10,000</span>
                </div>

                {/* Vehicle Details */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">Vehicle Details</span>
                  <span className="text-[15px] text-gray-900">DL-10-CQ-9644, Ertiga, Maruti</span>
                </div>

                {/* Status */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">Status</span>
                  <span className="text-[13px] font-medium text-green-600 bg-green-100 px-4 py-1.5 rounded">
                    Approved
                  </span>
                </div>

                {/* Policy Number */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">Policy Number</span>
                  <span className="text-[15px] text-gray-900">000000000000000000000</span>
                </div>

                {/* Policy Term */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">Policy Term</span>
                  <span className="text-[15px] text-gray-900">1 Years</span>
                </div>

                {/* Date Started */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">Date Started</span>
                  <span className="text-[15px] text-gray-900">03-12-24</span>
                </div>

                {/* End Date */}
                <div className="flex justify-between items-center py-1">
                  <span className="text-[15px] text-gray-700">End Date</span>
                  <span className="text-[15px] text-gray-900">02-12-25</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InsuranceDetails;
