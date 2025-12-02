"use client";

import { BsDownload } from "react-icons/bs";
import { FiSearch, FiFilter, FiEye, FiChevronLeft, FiChevronRight, FiCalendar } from "react-icons/fi";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import Image from 'next/image';
import checkCircle from "../../../public/icons/checkCircle.svg"
import circleIcon from "../../../public/icons/circleIcon.svg"
import greenArrow from "../../../public/icons/greenArrow.svg"
import redArrow from "../../../public/icons/redArrow.svg"




// Custom Checkbox Component
const CustomCheckbox = ({ checked }) => {
  return (
    <div
      className={`w-5 h-5 rounded flex items-center justify-center cursor-pointer ${
        checked ? "bg-[#2D3691]" : "border-2 border-gray-300 bg-white"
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
  // ================= PAGE 1 =================
  { initials: "MJ", bgColor: "bg-orange-200", name: "Michael Jones", policy: "LIP-45672-B", type: "Life Insurance", company: "HDFC Life", status: "Issued", premium: "₹8,000", date: "May 15, 2025" },
  { initials: "JS", bgColor: "bg-green-200", name: "Jane Smith", policy: "LIP-45648-C", type: "Motor Insurance", company: "Axis Max Life Insurance", status: "Issued", premium: "₹5,000", date: "May 15, 2025" },
  { initials: "NC", bgColor: "bg-yellow-200", name: "Natalie Clark", policy: "LIP-45685-A", type: "Life Insurance", company: "ICICI Prudential Life", status: "Issued", premium: "₹7,500", date: "May 15, 2025" },
  { initials: "SH", bgColor: "bg-pink-200", name: "Sophia Hernandez", policy: "LIP-45472-B", type: "Non-Motor Insurance", company: "Kotak Life Insurance", status: "Issued", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "DH", bgColor: "bg-orange-300", name: "Daniel Hall", policy: "LIP-40072-C", type: "Health Insurance", company: "Aditya Birla", status: "Issued", premium: "₹9,500", date: "May 15, 2025" },
  { initials: "IA", bgColor: "bg-teal-200", name: "Isabella Anderson", policy: "LIP-35670-B", type: "Life Insurance", company: "TATA AIG", status: "Pending", premium: "₹8,500", date: "May 15, 2025" },
  { initials: "IA", bgColor: "bg-teal-200", name: "Isabella Anderson", policy: "LIP-35870-B", type: "Life Insurance", company: "TATA AIG", status: "Pending", premium: "₹8,500", date: "May 15, 2025" },
  { initials: "AJ", bgColor: "bg-blue-200", name: "Ava Jackson", policy: "LIP-45524-A", type: "Life Insurance", company: "SBI Life Insurance", status: "Cancelled", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "AJ", bgColor: "bg-red-200", name: "Ava Jackson", policy: "LIP-45524-A", type: "Life Insurance", company: "SBI Life Insurance", status: "Cancelled", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "NC", bgColor: "bg-blue-300", name: "Natalie Clark", policy: "LIP-45524-A", type: "Motor Insurance", company: "TATA AIG", status: "Cancelled", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "RT", bgColor: "bg-orange-200", name: "Richard Thompson", policy: "LIP-45524-A", type: "Personal Insurance", company: "SBI Life Insurance", status: "Issued", premium: "₹10,000", date: "May 15, 2025" },
  { initials: "MT", bgColor: "bg-orange-200", name: "Mia Taylor", policy: "LIP-45524-A", type: "Group Insurance", company: "SBI Life Insurance", status: "Issued", premium: "₹10,000", date: "May 15, 2025" },

  // ================= PAGE 2 (NEW DATA) =================
  { initials: "RB", bgColor: "bg-purple-200", name: "Ryan Brooks", policy: "LIP-50012-D", type: "Life Insurance", company: "HDFC Life", status: "Issued", premium: "₹9,200", date: "May 16, 2025" },
  { initials: "EK", bgColor: "bg-rose-200", name: "Emily King", policy: "LIP-42356-F", type: "Motor Insurance", company: "ICICI Prudential Life", status: "Pending", premium: "₹6,300", date: "May 16, 2025" },
  { initials: "OL", bgColor: "bg-blue-100", name: "Oliver Lee", policy: "LIP-49832-G", type: "Health Insurance", company: "Aditya Birla", status: "Issued", premium: "₹7,800", date: "May 17, 2025" },
  { initials: "CM", bgColor: "bg-green-100", name: "Chloe Martinez", policy: "LIP-41256-H", type: "Non-Motor Insurance", company: "Kotak Life Insurance", status: "Cancelled", premium: "₹9,900", date: "May 17, 2025" },
  { initials: "LM", bgColor: "bg-yellow-300", name: "Liam Morgan", policy: "LIP-49914-K", type: "Life Insurance", company: "TATA AIG", status: "Issued", premium: "₹8,700", date: "May 18, 2025" },
  { initials: "SG", bgColor: "bg-orange-100", name: "Sara Green", policy: "LIP-40329-L", type: "Motor Insurance", company: "SBI Life Insurance", status: "Pending", premium: "₹4,800", date: "May 18, 2025" },
  { initials: "KA", bgColor: "bg-red-100", name: "Kevin Adams", policy: "LIP-41092-M", type: "Personal Insurance", company: "Axis Max Life Insurance", status: "Issued", premium: "₹11,000", date: "May 19, 2025" },
  { initials: "HB", bgColor: "bg-teal-300", name: "Hannah Brown", policy: "LIP-46722-N", type: "Group Insurance", company: "HDFC Life", status: "Cancelled", premium: "₹8,200", date: "May 20, 2025" },
  { initials: "PW", bgColor: "bg-indigo-200", name: "Paul Wilson", policy: "LIP-47851-P", type: "Life Insurance", company: "ICICI Prudential Life", status: "Issued", premium: "₹9,400", date: "May 20, 2025" },
  { initials: "VS", bgColor: "bg-lime-200", name: "Victoria Scott", policy: "LIP-48812-Q", type: "Motor Insurance", company: "TATA AIG", status: "Pending", premium: "₹6,800", date: "May 21, 2025" },
  { initials: "AW", bgColor: "bg-purple-300", name: "Andrew White", policy: "LIP-42102-R", type: "Health Insurance", company: "Kotak Life Insurance", status: "Issued", premium: "₹10,200", date: "May 22, 2025" },
  { initials: "ES", bgColor: "bg-cyan-200", name: "Ella Sanders", policy: "LIP-49982-S", type: "Personal Insurance", company: "SBI Life Insurance", status: "Cancelled", premium: "₹7,300", date: "May 22, 2025" },
];

// Status badge colors
const statusColors = {
  Issued: "bg-green-100 text-green-700",
  Pending: "bg-orange-100 text-orange-600",
  Cancelled: "bg-gray-200 text-gray-600",
};

// Premium by Product Type Data for Donut Chart
const premiumData = [
  { name: 'Life Insurance', value: 60, percentage: '50', amount: '₹87 L', color: '#3b82f6' },
  { name: 'Motor Insurance', value: 50, percentage: '40', amount: '₹80 L', color: '#f97316' },
  { name: 'Health Insurance', value: 60, percentage: '50', amount: '₹87 L', color: '#10b981' },
  { name: 'Non-Motor Insurance', value: 10, percentage: '30', amount: '₹10 L', color: '#facc15' },
  { name: 'Personal Insurance', value: 30, percentage: '35', amount: '₹30 L', color: '#047857' },
  { name: 'Group Insurance', value: 40, percentage: '20', amount: '₹60 L', color: '#a78bfa' },
];

// =================== MAIN COMPONENT ===================
export default function BusinessIssuedPremium() {
  const router = useRouter();

  // Dropdown States
  const [showInsuranceDropdown, setShowInsuranceDropdown] = useState(false);
  const [showCompaniesDropdown, setShowCompaniesDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  // Refs for dropdowns
  const insuranceRef = useRef(null);
  const companiesRef = useRef(null);
  const statusRef = useRef(null);
  const calendarRef = useRef(null);

  // Options
  const insuranceOptions = ["Life Insurance", "Health Insurance", "Motor Insurance", "Group Insurance", "Personal Insurance", "Non-Motor Insurance"];
  const companyOptions = ["Axis Max Life Insurance", "SBI Life Insurance", "TATA AIG", "Kotak Life Insurance", "HDFC Life", "ICICI Prudential Life", "Aditya Birla"];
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
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

  // Filter data
  const filteredData = data.filter((item) => {
    const matchesInsurance =
      selectedInsurance.size === 0 ||
      Array.from(selectedInsurance).some((ins) => item.type.includes(ins));

    const matchesCompany =
      selectedCompanies.size === 0 || selectedCompanies.has(item.company);

    const matchesStatus =
      selectedStatus.size === 0 || selectedStatus.has(item.status);

    const matchesDate = !selectedDate || item.date === selectedDate;

    return matchesInsurance && matchesCompany && matchesStatus && matchesDate;
  });

  // Pagination
  const ITEMS_PER_PAGE = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedInsurance, selectedCompanies, selectedStatus]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Header + Export Button */}
      <div className="flex justify-between items-center mb-6 mt-10">
        <p className="text-sm text-gray-600">
          <span className="cursor-pointer hover:text-gray-900" onClick={() => router.push('/agent')}>Home</span> / <span className="text-gray-800 font-semibold">Total Premium</span>
        </p>

        <button className="flex items-center gap-2 bg-[#3D52D5] text-white px-4 py-2 rounded-md text-sm hover:bg-[#2d42c5] transition">
          <BsDownload size={16} />
          Export Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm text-gray-600">Total Premium Collected</p>
            <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center">
              <Image src={circleIcon} alt="circle-check" width={16} height={16} />
            </div>
          </div>
          <p className="text-2xl font-semibold text-gray-900">₹1,20,00,000</p>
          <p className="text-xs mt-1 flex items-center gap-1">
            <span className="text-green-600 flex items-center gap-1">
              <Image src={greenArrow} alt="green-arrow" width={12} height={12} />
              12%
            </span>
            <span className="text-gray-500">from last month</span>
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm text-gray-600">Issued Policies Premium</p>
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
              <Image src={checkCircle} alt="circle-check" width={16} height={16} />
            </div>
          </div>
          <p className="text-2xl font-semibold text-gray-900">₹1,00,00,000</p>
          <p className="text-xs mt-1 flex items-center gap-1">
            <span className="text-red-600 flex items-center gap-1">
              <Image src={redArrow} alt="red-arrow" width={12} height={12} />
              5%
            </span>
            <span className="text-gray-500">from last month</span>
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm text-gray-600">Pending Premium</p>
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
              <Image src={checkCircle} alt="circle-check" width={16} height={16} />
            </div>
          </div>
          <p className="text-2xl font-semibold text-gray-900">₹5,00,000</p>
          <p className="text-xs mt-1 flex items-center gap-1">
            <span className="text-red-600 flex items-center gap-1">
              <Image src={redArrow} alt="red-arrow" width={12} height={12} />
              5%
            </span>
            <span className="text-gray-500">from last month</span>
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm text-gray-600">Cancelled Premium</p>
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
              <Image src={checkCircle} alt="circle-check" width={16} height={16} />
            </div>
          </div>
          <p className="text-2xl font-semibold text-gray-900">₹5,00,000</p>
          <p className="text-xs mt-1 flex items-center gap-1">
            <span className="text-red-600 flex items-center gap-1">
              <Image src={redArrow} alt="red-arrow" width={12} height={12} />
              5%
            </span>
            <span className="text-gray-500">from last month</span>
          </p>
        </div>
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
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-300 rounded-lg shadow-lg z-[9999] max-h-80 overflow-y-auto">
                  <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50" onClick={toggleInsuranceSelectAll}>
                    <CustomCheckbox checked={selectedInsurance.size === insuranceOptions.length} />
                    <span className="text-sm text-gray-700">Select All</span>
                  </div>
                  <div className="border-t"></div>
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
                <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-300 rounded-lg shadow-lg z-[9999] max-h-80 overflow-y-auto">
                  <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50" onClick={toggleCompanySelectAll}>
                    <CustomCheckbox checked={selectedCompanies.size === companyOptions.length} />
                    <span className="text-sm text-gray-700">Select All</span>
                  </div>
                  <div className="border-t"></div>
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
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-[9999] max-h-80 overflow-y-auto">
                  <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50" onClick={toggleStatusSelectAll}>
                    <CustomCheckbox checked={selectedStatus.size === statusOptions.length} />
                    <span className="text-sm text-gray-700">Select All</span>
                  </div>
                  <div className="border-t"></div>
                  {statusOptions.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50"
                      onClick={() => toggleStatusOption(item)}
                    >
                      <CustomCheckbox checked={selectedStatus.has(item)} />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>


            <div className="relative" ref={calendarRef}>
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className="flex items-center justify-center border border-gray-300 px-3 py-2 rounded-md text-sm bg-white hover:bg-gray-50 text-black gap-2 min-w-[80px]"
              >
                <span className="font-medium">
                  {selectedDate ? selectedDate.split(',')[0].replace('May ', '') : 'All'}
                </span>
                <FiCalendar size={16} />
              </button>

              {showCalendar && (
                <div className="absolute right-0 mt-2 bg-white border border-gray-300 rounded-xl shadow-xl z-[9999] p-3 w-62">
                  <div className="flex items-center justify-between mb-3">
                    <button className="p-1 hover:bg-gray-100 rounded text-gray-700">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6"/>
                      </svg>
                    </button>
                    <span className="font-semibold text-gray-900 text-sm">April 2025</span>
                    <button className="p-1 hover:bg-gray-100 rounded text-gray-700">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6"/>
                      </svg>
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {/* Previous month days */}
                    <button className="h-8 text-xs text-gray-300">28</button>
                    <button className="h-8 text-xs text-gray-300">29</button>
                    <button className="h-8 text-xs text-gray-300">30</button>

                    {/* Current month days */}
                    {[...Array(30)].map((_, index) => {
                      const dayNum = index + 1;
                      const dateStr = `May ${dayNum < 10 ? '0' + dayNum : dayNum}, 2025`;
                      const isSelected = selectedDate === dateStr;

                      return (
                        <button
                          key={dayNum}
                          onClick={() => {
                            setSelectedDate(dateStr);
                          }}
                          className={`
                            h-8 text-xs rounded-md font-medium
                            ${isSelected ? 'bg-blue-500 text-white' : 'text-gray-900 hover:bg-gray-100'}
                          `}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t">
                    <button
                      onClick={() => {
                        setSelectedDate(null);
                        setShowCalendar(false);
                      }}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setShowCalendar(false)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      Ok
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* =================== TABLE =================== */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className=" text-left text-sm text-gray-600  bg-gray-100 border-b border-gray-50">
                <th className="py-3 px-4 font-medium">Customer Name</th>
                <th className="py-3 px-4 font-medium">Policy No.</th>
                <th className="py-3 px-4 font-medium">Insurance Type</th>
                <th className="py-3 px-4 font-medium">Company Name</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Premium (P/M)</th>
                <th className="py-3 px-4 font-medium">Issue Date</th>
                <th className="py-3 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 text-sm">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`${item.bgColor} w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-gray-800`}
                      >
                        {item.initials}
                      </div>
                      <span className="text-gray-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{item.policy}</td>
                  <td className="py-3 px-4 text-gray-700">{item.type}</td>
                  <td className="py-3 px-4 text-gray-700">{item.company}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusColors[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{item.premium}</td>
                  <td className="py-3 px-4 text-gray-700">{item.date}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <button
                        className="text-gray-600 hover:text-gray-900"
                        onClick={() => router.push('/home/policy-overview')}
                      >
                        <FiEye size={18} />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <BsDownload size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* =================== PAGINATION =================== */}
      <div className="flex justify-between items-center mt-4 px-4 pb-4 text-sm text-black">
        <p>
          Showing {Math.min(startIndex + ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length} results
        </p>

        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="border border-gray-300 rounded-md px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-black"
          >
            <FiChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded-md ${
                currentPage === page
                  ? "bg-orange-500 text-white"
                  : "border border-gray-300 hover:bg-gray-50 text-black"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="border border-gray-300 rounded-md px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-black"
          >
            <FiChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Premium by Product Type Chart */}
          <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Premium by Product Type</h3>
            <div className="flex items-center gap-16">
              <div className="w-52 h-52 relative flex-shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={premiumData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={95}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {premiumData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-gray-900">₹2.0 Cr</p>
                  <p className="text-sm text-gray-500 mt-1">Total Premium</p>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-x-24 gap-y-6">
                {premiumData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: item.color }}></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 font-medium">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.percentage}% ({item.amount})</p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold text-gray-900">{item.percentage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
    </div>
  );
}
