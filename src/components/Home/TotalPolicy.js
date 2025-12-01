"use client";

import Image from "next/image";
import { BsDownload } from "react-icons/bs";
import { FiSearch, FiFilter, FiEye } from "react-icons/fi";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// Custom Checkbox Component
const CustomCheckbox = ({ checked }) => {
  return (
    <div
      className={`w-5 h-5 rounded flex items-center justify-center cursor-pointer ${
        checked ? "bg-[#5B21B6]" : "border-2 border-gray-300 bg-white"
      }`}
    >
      {checked && (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </div>
  );
};

// =================== DUMMY DATA ===================
const data = [
  { initials: "MJ", bgColor: "bg-orange-200", name: "Michael Jones", policy: "LIP-45672-B", type: "Life Insurance", company: "HDFC Life", status: "Issued", premium: "₹8,000", date: "May 15, 2025" },
  { initials: "JS", bgColor: "bg-green-200", name: "Jane Smith", policy: "LIP-45648-C", type: "Motor", company: "Axis Max Life Insurance", status: "Issued", premium: "₹5,000", date: "May 15, 2025" },
  { initials: "NC", bgColor: "bg-yellow-200", name: "Natalie Clark", policy: "LIP-45685-A", type: "Life Insurance", company: "ICICI Prudential Life", status: "Issued", premium: "₹7,500", date: "May 15, 2025" },
  { initials: "SH", bgColor: "bg-pink-200", name: "Sophia Hernandez", policy: "LIP-45472-B", type: "Life Insurance", company: "Kotak Life Insurance", status: "Issued", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "DH", bgColor: "bg-orange-300", name: "Daniel Hall", policy: "LIP-40072-C", type: "Life Insurance", company: "Aditya Birla", status: "Issued", premium: "₹9,500", date: "May 15, 2025" },
  { initials: "IA", bgColor: "bg-teal-200", name: "Isabella Anderson", policy: "LIP-35670-B", type: "Life Insurance", company: "TATA AIG", status: "Pending", premium: "₹8,500", date: "May 15, 2025" },
  { initials: "IA", bgColor: "bg-teal-200", name: "Isabella Anderson", policy: "LIP-35870-B", type: "Life Insurance", company: "TATA AIG", status: "Pending", premium: "₹8,500", date: "May 15, 2025" },
  { initials: "AJ", bgColor: "bg-blue-200", name: "Ava Jackson", policy: "LIP-45524-A", type: "Life Insurance", company: "SBI Life Insurance", status: "Cancelled", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "AJ", bgColor: "bg-red-200", name: "Ava Jackson", policy: "LIP-45524-A", type: "Life Insurance", company: "SBI Life Insurance", status: "Cancelled", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "NC", bgColor: "bg-blue-300", name: "Natalie Clark", policy: "LIP-45524-A", type: "Motor", company: "TATA AIG", status: "Cancelled", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "RT", bgColor: "bg-orange-200", name: "Richard Thompson", policy: "LIP-45524-A", type: "Life Insurance", company: "SBI Life Insurance", status: "Issued", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "MT", bgColor: "bg-orange-200", name: "Mia Taylor", policy: "LIP-45524-A", type: "Life Insurance", company: "SBI Life Insurance", status: "Issued", premium: "₹10,000", date: "May 15, 2025" },
  // Page 2 Data
  { initials: "JD", bgColor: "bg-purple-200", name: "John Doe", policy: "LIP-45625-A", type: "Health", company: "HDFC Life", status: "Issued", premium: "₹12,000", date: "May 16, 2025" },
  { initials: "EM", bgColor: "bg-indigo-200", name: "Emily Miller", policy: "LIP-45626-B", type: "Life Insurance", company: "Axis Max Life Insurance", status: "Issued", premium: "₹9,000", date: "May 16, 2025" },
  { initials: "RW", bgColor: "bg-cyan-200", name: "Robert Wilson", policy: "LIP-45627-C", type: "Motor", company: "SBI Life Insurance", status: "Pending", premium: "₹6,500", date: "May 16, 2025" },
  { initials: "SM", bgColor: "bg-lime-200", name: "Sarah Martinez", policy: "LIP-45628-D", type: "Life Insurance", company: "TATA AIG", status: "Issued", premium: "₹11,000", date: "May 16, 2025" },
  { initials: "DT", bgColor: "bg-amber-200", name: "David Thompson", policy: "LIP-45629-E", type: "Group", company: "Kotak Life Insurance", status: "Issued", premium: "₹15,000", date: "May 16, 2025" },
  { initials: "LG", bgColor: "bg-rose-200", name: "Lisa Garcia", policy: "LIP-45630-F", type: "Personal", company: "HDFC Life", status: "Pending", premium: "₹7,800", date: "May 16, 2025" },
  { initials: "JL", bgColor: "bg-violet-200", name: "James Lee", policy: "LIP-45631-G", type: "Non-Motor", company: "ICICI Prudential Life", status: "Issued", premium: "₹13,500", date: "May 16, 2025" },
  { initials: "MB", bgColor: "bg-fuchsia-200", name: "Mary Brown", policy: "LIP-45632-H", type: "Life Insurance", company: "Axis Max Life Insurance", status: "Cancelled", premium: "₹8,200", date: "May 16, 2025" },
];

// Status badge colors
const statusColors = {
  Issued: "bg-green-100 text-green-700",
  Pending: "bg-orange-100 text-orange-600",
  Cancelled: "bg-gray-200 text-gray-600",
};

// =================== MAIN COMPONENT ===================
export default function TotalPolicy() {
  const router = useRouter();

  // Dropdown States
  const [showInsuranceDropdown, setShowInsuranceDropdown] = useState(false);
  const [showCompaniesDropdown, setShowCompaniesDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Refs for dropdowns
  const insuranceRef = useRef(null);
  const companiesRef = useRef(null);
  const statusRef = useRef(null);

  // Options
  const insuranceOptions = ["Life", "Health", "Motor", "Group", "Personal", "Non-Motor"];
  const companyOptions = ["Axis Max Life Insurance", "SBI Life Insurance", "TATA AIG", "Kotak Life Insurance"];
  const statusOptions = ["Issued", "Pending", "Cancelled"];

  // Selected States - Start with empty sets (nothing selected)
  const [selectedInsurance, setSelectedInsurance] = useState(new Set());
  const [selectedCompanies, setSelectedCompanies] = useState(new Set());
  const [selectedStatus, setSelectedStatus] = useState(new Set());

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (insuranceRef.current && !insuranceRef.current.contains(event.target)) {
        setShowInsuranceDropdown(false);
      }
      if (companiesRef.current && !companiesRef.current.contains(event.target)) {
        setShowCompaniesDropdown(false);
      }
      if (statusRef.current && !statusRef.current.contains(event.target)) {
        setShowStatusDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Pagination Logic
  const ITEMS_PER_PAGE = 12;
  const [currentPage, setCurrentPage] = useState(1);

  // Filter data based on selections
  const filteredData = data.filter((item) => {
    // Insurance Type Filter
    const insuranceMatch = selectedInsurance.size === 0 ||
      Array.from(selectedInsurance).some(type => item.type.includes(type));

    // Company Filter
    const companyMatch = selectedCompanies.size === 0 ||
      Array.from(selectedCompanies).some(company => item.company.includes(company));

    // Status Filter
    const statusMatch = selectedStatus.size === 0 ||
      selectedStatus.has(item.status);

    return insuranceMatch && companyMatch && statusMatch;
  });

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Toggle Functions for Insurance
  const toggleInsuranceOption = (item) => {
    const updated = new Set(selectedInsurance);
    updated.has(item) ? updated.delete(item) : updated.add(item);
    setSelectedInsurance(updated);
  };

  const toggleInsuranceSelectAll = () => {
    if (selectedInsurance.size === insuranceOptions.length) {
      setSelectedInsurance(new Set());
    } else {
      setSelectedInsurance(new Set(insuranceOptions));
    }
  };

  // Toggle Functions for Companies
  const toggleCompanyOption = (item) => {
    const updated = new Set(selectedCompanies);
    updated.has(item) ? updated.delete(item) : updated.add(item);
    setSelectedCompanies(updated);
  };

  const toggleCompanySelectAll = () => {
    if (selectedCompanies.size === companyOptions.length) {
      setSelectedCompanies(new Set());
    } else {
      setSelectedCompanies(new Set(companyOptions));
    }
  };

  // Toggle Functions for Status
  const toggleStatusOption = (item) => {
    const updated = new Set(selectedStatus);
    updated.has(item) ? updated.delete(item) : updated.add(item);
    setSelectedStatus(updated);
  };

  const toggleStatusSelectAll = () => {
    if (selectedStatus.size === statusOptions.length) {
      setSelectedStatus(new Set());
    } else {
      setSelectedStatus(new Set(statusOptions));
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Header + Export Button */}
      <div className="flex justify-between items-center mb-6 mt-10">
        <p className="text-sm text-gray-600">
          <span className="cursor-pointer hover:text-gray-900" onClick={() => router.push('/agent')}>Home</span> / <span className="text-gray-800 font-semibold">Total Policy</span>
        </p>

        <button className="flex items-center gap-2 bg-[#3D52D5] text-white px-4 py-2 rounded-md text-sm hover:bg-[#2d42c5] transition">
          <Image src="/icons/export.svg" width={16} height={16} alt="export" />
          Export Data
        </button>
      </div>

      {/* CARD */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">

        {/* Top Bar - Search and Filters */}
        <div className="flex justify-between items-center p-4 border-b overflow-visible">

          {/* Search */}
          <div className="flex border border-gray-300 rounded-md overflow-hidden bg-white w-[400px]">
            <div className="flex items-center px-3 text-gray-500">
              <FiSearch size={18} />
            </div>
            <input type="text" placeholder="Search by policy or company" className="flex-1 px-3 py-2 text-sm outline-none text-black" />
            <button className="bg-[#3D52D5] text-white px-6 py-2 text-sm hover:bg-[#2d42c5]">Search</button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">

            {/* =================== INSURANCE TYPE DROPDOWN =================== */}
            <div className="relative" ref={insuranceRef}>
              <button
                onClick={() => setShowInsuranceDropdown(!showInsuranceDropdown)}
                className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-md text-sm bg-white hover:bg-gray-50 min-w-[150px] max-w-[200px]"
              >
                <FiFilter size={14} className="flex-shrink-0 text-gray-900" />
                <span className="truncate text-gray-900">
                  {selectedInsurance.size > 0
                    ? Array.from(selectedInsurance).join(", ")
                    : "Insurance Type"}
                </span>
              </button>

              {showInsuranceDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-300 rounded-lg shadow-lg z-20">

                  {/* Select All */}
                  <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50" onClick={toggleInsuranceSelectAll}>
                    <CustomCheckbox checked={selectedInsurance.size === insuranceOptions.length} />
                    <span className="text-sm text-gray-700">Select All</span>
                  </div>

                  <div className="border-t"></div>

                  {/* Options */}
                  {insuranceOptions.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50"
                      onClick={() => toggleInsuranceOption(item)}
                    >
                      <CustomCheckbox checked={selectedInsurance.has(item)} />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* =================== ALL COMPANIES DROPDOWN =================== */}
            <div className="relative" ref={companiesRef}>
              <button
                onClick={() => setShowCompaniesDropdown(!showCompaniesDropdown)}
                className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-md text-sm bg-white hover:bg-gray-50 min-w-[150px] max-w-[200px]"
              >
                <FiFilter size={14} className="flex-shrink-0 text-gray-900" />
                <span className="truncate text-gray-900">
                  {selectedCompanies.size > 0
                    ? Array.from(selectedCompanies).map(c => c.replace(" Insurance", "")).join(", ")
                    : "All Companies"}
                </span>
              </button>

              {showCompaniesDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-300 rounded-lg shadow-lg z-20">

                  {/* Select All */}
                  <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50" onClick={toggleCompanySelectAll}>
                    <CustomCheckbox checked={selectedCompanies.size === companyOptions.length} />
                    <span className="text-sm text-gray-700">Select All</span>
                  </div>

                  <div className="border-t"></div>

                  {/* Options */}
                  {companyOptions.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50"
                      onClick={() => toggleCompanyOption(item)}
                    >
                      <CustomCheckbox checked={selectedCompanies.has(item)} />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* =================== ALL STATUS DROPDOWN =================== */}
            <div className="relative" ref={statusRef}>
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-md text-sm bg-white hover:bg-gray-50 min-w-[120px] max-w-[180px]"
              >
                <FiFilter size={14} className="flex-shrink-0 text-gray-900" />
                <span className="truncate text-gray-900">
                  {selectedStatus.size > 0
                    ? Array.from(selectedStatus).join(", ")
                    : "All Status"}
                </span>
              </button>

              {showStatusDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-300 rounded-lg shadow-lg z-20">

                  {/* All Status Header */}
                  <div className="px-4 py-3 border-b">
                    <span className="text-sm text-gray-700 font-medium">All Status</span>
                  </div>

                  {/* Options - No checkboxes for status */}
                  {statusOptions.map((item, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 cursor-pointer hover:bg-gray-50"
                      onClick={() => toggleStatusOption(item)}
                    >
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* =================== TABLE =================== */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Customer Name</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Policy No.</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Insurance Type</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Company Name</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Status</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Premium (P/M)</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Issue Date</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-700">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {currentData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${item.bgColor} flex items-center justify-center font-semibold text-xs text-gray-800`}>
                        {item.initials}
                      </div>
                      <span className="text-sm text-gray-800">{item.name}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-sm text-gray-700">{item.policy}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{item.type}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{item.company}</td>

                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-sm text-gray-700">{item.premium}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{item.date}</td>

                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <FiEye
                        size={18}
                        className="cursor-pointer text-gray-600 hover:text-gray-900"
                        onClick={() => router.push('/home/policy-overview')}
                      />
                      <BsDownload size={18} className="cursor-pointer text-gray-600 hover:text-gray-900" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* =================== PAGINATION =================== */}
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        <p>
          Showing {Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length} results
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="border border-gray-300 rounded-md px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            {"<"}
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-md border ${
                currentPage === i + 1
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white border-gray-300 hover:bg-gray-50"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="border border-gray-300 rounded-md px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            {">"}
          </button>
        </div>
      </div>
    </div>
  );
}
