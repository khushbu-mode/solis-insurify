'use client';

import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";
import Link from "next/link";

// Custom Video Play Icon Component (matching LearnPage)
const VideoPlayIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:opacity-80" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" fill="none"/>
    <circle cx="12" cy="5" r="1.5" fill="#EF4444"/>
    <path d="M10 9L16 12L10 15V9Z" fill="#EF4444"/>
  </svg>
);

// Custom PDF Icon Component
const PDFIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:opacity-80" viewBox="0 0 24 24" fill="none">
    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 2V8H20" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 18V12" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 15H15" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ULIPPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [ulipData, setUlipData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock data for now - Replace with API call later
  const mockData = [
    {
      id: 1,
      companyName: "Max Bupa",
      companyLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      agentName: "Max Bupa",
      agentLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      videoUrl: "#",
      pdfUrl: "#"
    },
    {
      id: 2,
      companyName: "Max Bupa",
      companyLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      agentName: "Max Bupa",
      agentLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      videoUrl: "#",
      pdfUrl: "#"
    },
    {
      id: 3,
      companyName: "Max Bupa",
      companyLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      agentName: "Max Bupa",
      agentLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      videoUrl: "#",
      pdfUrl: "#"
    },
    {
      id: 4,
      companyName: "Max Bupa",
      companyLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      agentName: "Max Bupa",
      agentLogo: "https://via.placeholder.com/40/0066CC/FFFFFF?text=MB",
      videoUrl: "#",
      pdfUrl: "#"
    },
  ];

  // Fetch ULIP data from API
  useEffect(() => {
    fetchULIPData();
  }, []);

  const fetchULIPData = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      // const response = await fetch('/api/learn/ulip');
      // const data = await response.json();
      // setUlipData(data);

      // For now, use mock data
      setTimeout(() => {
        setUlipData(mockData);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching ULIP data:', error);
      setUlipData(mockData);
      setLoading(false);
    }
  };

  // Filter data based on search query
  const filteredData = ulipData.filter(item =>
    item.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.agentName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleVideoClick = (videoUrl) => {
    // TODO: Implement video modal or redirect
    console.log('Play video:', videoUrl);
  };

  const handlePDFClick = (pdfUrl) => {
    // TODO: Implement PDF viewer or download
    console.log('Open PDF:', pdfUrl);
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
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Link href="/learn" className="hover:text-blue-600 transition">
                Life
              </Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">ULIP</span>
            </div>

            {/* ULIP Section */}
            <div className="bg-[#F8F9FA] rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-[20px] font-semibold text-gray-900">ULIP</h1>

                {/* Search Bar */}
                <div className="relative w-96">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-black" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                  />
                </div>
              </div>

              {/* Loading State */}
              {loading ? (
                <div className="text-center py-12 text-gray-500">Loading...</div>
              ) : (
                /* Grid Layout - 2 columns with exact dimensions */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredData.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-md flex items-center justify-between"
                      style={{ width: '564px', height: '40px' }}
                    >
                      {/* Left Side - Company Logo and Name */}
                      <div className="flex items-center gap-2 pl-3">
                        <div className="w-8 h-8 bg-white flex items-center justify-center overflow-hidden">
                          <img
                            src={item.companyLogo}
                            alt={item.companyName}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.src = "https://via.placeholder.com/32/0066CC/FFFFFF?text=MB";
                            }}
                          />
                        </div>
                        <span className="text-sm text-gray-900">
                          {item.companyName}
                        </span>
                      </div>

                      {/* Right Side - Agent and Icons */}
                      <div className="flex items-center gap-3 pr-3">
                        {/* Agent Info */}
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-white flex items-center justify-center overflow-hidden">
                            <img
                              src={item.agentLogo}
                              alt={item.agentName}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.target.src = "https://via.placeholder.com/32/0066CC/FFFFFF?text=MB";
                              }}
                            />
                          </div>
                          {/* <span className="text-sm text-gray-900">
                            {item.agentName}
                          </span> */}
                        </div>

                        {/* Action Icons */}
                        <div className="flex gap-3 items-center">
                          <button
                            onClick={() => handleVideoClick(item.videoUrl)}
                            className="hover:scale-110 transition-transform"
                            aria-label="Play video"
                          >
                            <VideoPlayIcon />
                          </button>
                          <button
                            onClick={() => handlePDFClick(item.pdfUrl)}
                            className="hover:scale-110 transition-transform"
                            aria-label="View PDF"
                          >
                            <PDFIcon />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* No Results */}
              {!loading && filteredData.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No results found for "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
