'use client';

import React, { useState } from "react";
import { Share2, FileText, Heart, Activity, Car, Users, UserCircle, Umbrella, Calendar } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";
import Link from "next/link";
import ShareModal from "./ShareModal";

// Custom Video Play Icon Component
const VideoPlayIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:opacity-80" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="5" r="1.5" fill="#EF4444"/>
    <path d="M10 9L16 12L10 15V9Z" fill="#EF4444"/>
  </svg>
);

export default function LearnPage() {
  const [selectedMonth, setSelectedMonth] = useState("April 2025");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareLink, setShareLink] = useState("");

  const handleShareClick = (itemName) => {
    // Generate or set the video link
    const link = `https://example.com/videos/${itemName.replace(/\s+/g, '-').toLowerCase()}`;
    setShareLink(link);
    setIsShareModalOpen(true);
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
          <div className="max-w-7xl space-y-6">
            {/* Page Title */}
            <h1 className="text-[24px] font-semibold text-gray-900">Latest Updates</h1>

            {/* Latest Updates */}
            <section className="bg-white rounded-lg border border-dashed border-gray-300 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-[16px] text-gray-900">New Product PDFs</h2>
                <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-1.5 cursor-pointer hover:bg-gray-50">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-700">{selectedMonth}</span>
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { name: "Term Insurance Guide", bgColor: "bg-gray-50" },
                  { name: "Health Insurance Update", bgColor: "bg-gray-50" }
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center px-4 py-3 ${item.bgColor} rounded-md`}
                  >
                    <span className="text-sm text-gray-800">{item.name}</span>
                    <div className="flex gap-4">
                      <Share2
                        className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600"
                        onClick={() => handleShareClick(item.name)}
                      />
                      <FileText className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-600" />
                      <VideoPlayIcon />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Insurance Section Title */}
            <h2 className="text-[20px] font-semibold text-gray-900">Insurance</h2>

            {/* Insurance Cards Row 1 */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Life Insurance */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-6 h-6 text-red-500" />
                  <h3 className="font-semibold text-[16px] text-gray-900">Life</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <Link href="/learn/ulip" className="hover:text-blue-600 cursor-pointer">
                      ULIP <span className="text-gray-400 text-xs">(Unit Linked insurance Plan )</span>
                    </Link>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Participating Plans <span className="text-gray-400 text-xs">(Bonus Plans)</span></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Child Plan</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Retirement</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Term- Plan</span>
                  </li>
                </ul>
              </div>

              {/* Health Insurance */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-6 h-6 text-teal-500" />
                  <h3 className="font-semibold text-[16px] text-gray-900">Health</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Health (Port Business)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Health (New Business)</span>
                  </li>
                </ul>
              </div>

              {/* Motor Insurance */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Car className="w-6 h-6 text-blue-600" />
                  <h3 className="font-semibold text-[16px] text-gray-900">Motor</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>2 Wheeler</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>4 Wheeler</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Commercial</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Insurance Cards Row 2 */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Group Insurance */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                  <h3 className="font-semibold text-[16px] text-gray-900">Group</h3>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Term life</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Term life</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Health</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Health</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Personal Accidental</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Top-up health</span>
                  </div>
                </div>
              </div>


              {/* Personal Accidental */}
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <UserCircle className="w-6 h-6 text-blue-500" />
                  <h3 className="font-semibold text-[16px] text-gray-900">Personal Accidental</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-gray-400">›</span>
                    <span>Personal Accidental</span>
                  </li>
                </ul>
              </div>
            </section>


            {/* Non Motor */}
            <section className="bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Umbrella className="w-6 h-6 text-red-500" />
                <h2 className="font-semibold text-[16px] text-gray-900">Non-Motor</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-2.5 text-sm text-gray-700">
                {[
                  "Fire",
                  "Jewelry shop Insurance",
                  "STFI",
                  "Agriculture Pump set policy",
                  "Multimedia liability insurance",
                  "Marine",
                  "Shop Insurance",
                  "Earthquake, Volcanic activity",
                  "Contractor all risk insurance",
                  "Kidnap/Ransom & extortion...",
                  "Home secure",
                  "Errors & Omissions",
                  "Leg tunnel work",
                  "Erection all risk insurance",
                  "Delay in startup insurance...",
                  "Credit Insurance",
                  "Boilers & machinery",
                  "Coverage for valuable doc...",
                  "Plant glass insurance policy",
                  "Crop insurance policy",
                  "Cyber Risk Insurance",
                  "Workmen's compensation",
                  "Contractor Plant in Machine...",
                  "Fidelity insurance",
                  "Art Insurance Policy",
                  "Professional indemnity",
                  "Cattle Insurance",
                  "Public liability insurance",
                  "Mutual fund asserts insura...",
                  "Farmer package policy"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-gray-400 mt-0.5">›</span>
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </section>


            {/* Resources */}
            <h2 className="text-[20px] font-semibold text-gray-900">Resources</h2>
            <section className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-[16px] text-gray-900 mb-1">IC 38 Book</div>
                  <div className="text-sm text-gray-500">
                    Updated & approved by Insurance Institute of India
                  </div>
                </div>
                <button className="bg-[#E86A33] text-white px-8 py-2.5 rounded-md text-sm font-medium hover:bg-[#d65f2e] transition">
                  Download
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        videoLink={shareLink}
      />
    </div>
  );
}
