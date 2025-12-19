'use client';

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";
import { useRouter } from "next/navigation";

export default function HelpPage() {
  const router = useRouter();
  const [expandedSection, setExpandedSection] = useState("insurance");
  const [selectedItem, setSelectedItem] = useState(null);

  const helpSections = [
    {
      id: "insurance",
      title: "Insurance",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 6V12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12V6L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      subItems: ["Policy Bond"]
    },
    {
      id: "activity-point",
      title: "Activity Point",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "update-account",
      title: "Update Account Details",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M19.4 15C19.1277 15.6171 18.7583 16.1757 18.3 16.65L19.5 18L18 19.5L16.65 18.3C16.1757 18.7583 15.6171 19.1277 15 19.4V21H13V19.4C12.3829 19.1277 11.8243 18.7583 11.35 18.3L10 19.5L8.5 18L9.7 16.65C9.24167 16.1757 8.87234 15.6171 8.6 15H7V13H8.6C8.87234 12.3829 9.24167 11.8243 9.7 11.35L8.5 10L10 8.5L11.35 9.7C11.8243 9.24167 12.3829 8.87234 13 8.6V7H15V8.6C15.6171 8.87234 16.1757 9.24167 16.65 9.7L18 8.5L19.5 10L18.3 11.35C18.7583 11.8243 19.1277 12.3829 19.4 13H21V15H19.4Z" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "posp-query",
      title: "POSP Query",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M9 2H7C5.89543 2 5 2.89543 5 4V20C5 21.1046 5.89543 22 7 22H17C18.1046 22 19 21.1046 19 20V4C19 2.89543 18.1046 2 17 2H15" stroke="currentColor" strokeWidth="2" />
          <rect x="9" y="2" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "pending-renewal",
      title: "Pending Renewal",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "claim",
      title: "Claim",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M9 2H7C5.89543 2 5 2.89543 5 4V20C5 21.1046 5.89543 22 7 22H17C18.1046 22 19 21.1046 19 20V4C19 2.89543 18.1046 2 17 2H15" stroke="currentColor" strokeWidth="2" />
          <rect x="9" y="2" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
          <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "something-else",
      title: "Something Else",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M12 4V20M20 12H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "endorsements",
      title: "Endorsements",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M9 2H7C5.89543 2 5 2.89543 5 4V20C5 21.1046 5.89543 22 7 22H17C18.1046 22 19 21.1046 19 20V4C19 2.89543 18.1046 2 17 2H15" stroke="currentColor" strokeWidth="2" />
          <rect x="9" y="2" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
          <path d="M9 10H15M9 14H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "contest-query",
      title: "Contest Query",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M8 21H16M12 3V21M12 3C10 3 9 4 9 6C9 8 10 9 12 9M12 3C14 3 15 4 15 6C15 8 14 9 12 9M12 9V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    },
    {
      id: "cancel-refund",
      title: "Cancel & Refund",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
          <path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12Z" stroke="currentColor" strokeWidth="2" />
          <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      subItems: ["Value 1", "Value 2", "Value 3"]
    }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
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
          <div className="max-w-7xl">
            {/* Page Title */}
            <h1 className="text-[24px] font-bold text-gray-900 mb-6">Help Center</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <div className="text-4xl font-bold text-[#2D3691] mb-2">01</div>
                <div className="text-sm text-gray-600">Total Tickets</div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <div className="text-4xl font-bold text-[#F97316] mb-2">01</div>
                <div className="text-sm text-gray-600">Pending Tickets</div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <div className="text-4xl font-bold text-[#10B981] mb-2">00</div>
                <div className="text-sm text-gray-600">Resolved Tickets</div>
              </div>
            </div>

            {/* Help Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sidebar - Help Categories */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  {helpSections.map((section) => (
                    <div key={section.id} className="border-b border-gray-200 last:border-b-0">
                      <button
                        onClick={() => toggleSection(section.id)}
                        className={`w-full flex items-center justify-between px-4 py-3 text-left  hover:bg-[#E6E6E6] transition ${expandedSection === section.id ? 'bg-gray-100' : ''
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-[#4F46E5]">{section.icon}</div>
                          <span className="text-sm font-medium text-gray-900">
                            {section.title}
                          </span>
                        </div>
                        {section.subItems.length > 0 && (
                          expandedSection === section.id ? (
                            <ChevronUp className="w-4 h-4 text-gray-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                          )
                        )}
                      </button>

                      {/* Sub Items */}
                      {expandedSection === section.id && section.subItems.length > 0 && (
                        <div className="bg-gray-50 ">
                          {section.subItems.map((subItem, index) => (
                            <button
                              key={index}
                              onClick={() => {
                                if (subItem === "Policy Bond") {
                                  router.push("/help/policy-bond");
                                } else {
                                  setSelectedItem(subItem);
                                }
                              }}
                              className="w-full px-4 py-2 pl-12 text-left text-[16px] font-regular text-gray-700 hover:bg-gray-100 transition"
                            >
                              {subItem}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Content - No Conversion Found */}
              <div className="lg:col-span-9">
                <div className="bg-white rounded-lg border border-gray-200 p-12 flex flex-col items-center justify-center min-h-[500px]">
                  {/* Illustration */}
                  <div className="mb-6">
                    <img src='/images/helpEmptyIcon.svg' alt="help-icon" className="w-48 h-48" />
                  </div>

                  <p className="text-base text-gray-600 font-medium">No Conversion Found</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
