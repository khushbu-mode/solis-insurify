import React from 'react';
import { Card, CardContent } from '../ui/Card';
import Image from 'next/image';
import { BarChart2, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import { useRouter } from 'next/navigation';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import { PieChart, Pie, Cell } from 'recharts';
import { useState, useRef, useEffect } from "react";


// ⭐ UPDATED STAT CARD (Only this changed)
const StatCard = ({ label, value, highlight, onClick }) => (
    <div
        className={`bg-white border border-gray-200 rounded-xl p-4 shadow-sm ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
        onClick={onClick}
    >
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
        <p className={`text-sm mt-1 ${highlight ? "text-red-600 font-medium" : "text-gray-600"}`}>
            {label}
        </p>
    </div>
);


const ActivityCard = ({ name, type, info, tag }) => (
    <div className="border-b py-3">
        <div className="flex justify-between items-center">
            <div>
                <p className="font-semibold text-sm">{name}</p>
                <p className="text-xs text-gray-500">{type} • {info}</p>
                <p className="text-sm text-gray-800 mt-1">Proposal in Progress</p>
            </div>
            <div className="text-xs text-white bg-gray-800 px-2 py-1 rounded-full mr-2">{tag}</div>
            <ArrowUpRight className="text-orange-500" />
        </div>
    </div>
);




const performanceData = [
    { month: 'Jan', premium: 12000 },
    { month: 'Feb', premium: 7000 },
    { month: 'Mar', premium: 50000 },
    { month: 'Apr', premium: 20000 },
    { month: 'May', premium: 2000 },
    { month: 'Jun', premium: 1000 },
    { month: 'Jul', premium: 1500 },
    { month: 'Aug', premium: 1800 },
    { month: 'Sep', premium: 1600 },
    { month: 'Oct', premium: 1700 },
    { month: 'Nov', premium: 1900 },
    { month: 'Dec', premium: 1750 }
];

const donutData = [
  { name: 'Life Insurance', value: 50, percent: 60, amount: '₹87', color: '#3b82f6' },
  { name: 'Motor Insurance', value: 40, percent: 50, amount: '₹80', color: '#f97316' },
  { name: 'Health Insurance', value: 50, percent: 60, amount: '₹87', color: '#10b981' },
  { name: 'Non-Motor Insurance', value: 30, percent: 10, amount: '₹10', color: '#facc15' },
  { name: 'Personal Accidental', value: 35, percent: 30, amount: '₹30', color: '#059669' },
  { name: 'Group Insurance', value: 20, percent: 40, amount: '₹60', color: '#a78bfa' },
];


const Dashboard = () => {
    const router = useRouter();
    const { data: profile } = useGetProfileAgentQuery();

    // Calendar States
    const [showCal, setShowCal] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [activeTab, setActiveTab] = useState("Recent");
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState("Feb");

    // Refs for click-outside detection
    const calendarRef = useRef(null);
    const monthDropdownRef = useRef(null);

    // Click-outside handler for calendar
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target)) {
                setShowCal(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Click-outside handler for month dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (monthDropdownRef.current && !monthDropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];

    const current = selectedDate || new Date();
    const year = current.getFullYear();
    const month = current.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startDay = new Date(year, month, 1).getDay();


    return (
        <div className="p-4 space-y-3 min-h-screen mt-15">

            <div className='flex justify-between'>
                <div className='flex items-center gap-3'>
                    <h2 className="text-lg font-semibold text-[#3D3D3D]">Current Month Overview</h2>

                    <span className="px-4 py-1 rounded-full text-xs font-medium bg-[#E8EAFF] text-[#4F46E5]">
                        Premium = In INR
                    </span>
                </div>

                {/* Date Picker */}
                <div className="flex items-center justify-end text-gray-700">
                    <div className="relative" ref={calendarRef}>
                        <div
                            className="px-3 py-2 pr-10 border border-gray-300 rounded-lg text-sm bg-white cursor-pointer flex items-center"
                            onClick={() => setShowCal(true)}
                        >
                            {selectedDate
                                ? `${months[selectedDate.getMonth()]} ${String(selectedDate.getDate()).padStart(2, "0")} ${selectedDate.getFullYear()}`
                                : "Choose date"}

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 absolute right-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"
                                />
                            </svg>
                        </div>

                        {showCal && (
                            <div className="absolute z-50 w-72 bg-white rounded-2xl shadow-xl p-4 top-14 border border-gray-200 right-0 translate-x-[-10px]">

                                <div className="flex justify-between items-center mb-4">
                                    <ChevronLeft
                                        className="cursor-pointer"
                                        onClick={() => setSelectedDate(new Date(year, month - 1, 1))}
                                    />
                                    <span className="font-semibold text-gray-700">
                                        {months[month]} {year}
                                    </span>
                                    <ChevronRight
                                        className="cursor-pointer"
                                        onClick={() => setSelectedDate(new Date(year, month + 1, 1))}
                                    />
                                </div>

                                <div className="grid grid-cols-7 text-center text-sm gap-y-2">
                                    {Array(startDay).fill(null).map((_, i) => (
                                        <div key={i}></div>
                                    ))}

                                    {Array.from({ length: daysInMonth }, (_, d) => d + 1).map((d) => (
                                        <div
                                            key={d}
                                            className={`py-2 cursor-pointer rounded-full ${
                                                selectedDate && selectedDate.getDate() === d
                                                    ? "bg-blue-600 text-white"
                                                    : "hover:bg-gray-100 text-gray-700"
                                            }`}
                                            onClick={() => setSelectedDate(new Date(year, month, d))}
                                        >
                                            {d}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-end gap-6 mt-4 text-sm">
                                    <button className="text-blue-600" onClick={() => setShowCal(false)}>Cancel</button>
                                    <button className="text-blue-600 font-semibold" onClick={() => setShowCal(false)}>Ok</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Current Month Overview */}
            <div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-5">
                    <StatCard label="Total Policy" value="10" onClick={() => router.push('/home/total-policy')} />
                    <StatCard label="Total Issued Policy" value="7" onClick={() => router.push('/home/total-issued-policy')} />
                    <StatCard label="Total Pending Policy" value="2" onClick={() => router.push('/home/total-panding-policy')} />
                    <StatCard label="Cancelled" value="1" highlight onClick={() => router.push('/home/cancelled')} />
                    <StatCard label="Issued Premium" value="2,00,000" onClick={() => router.push('/home/Issued-premium')} />
                </div>
            </div>

            {/* Business Overview */}
            <div>
                <h2 className="text-lg font-semibold mb-2 text-gray-700 mt-3">Business Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    <StatCard label="Total Policy -  Till Date" value="102" onClick={() => router.push('/home/business-total-policy')} />
                    <StatCard label="Total Issued Policy" value="99"  onClick={() => router.push('/home/business-issued-policy')} />
                    <StatCard label="Total Premium" value="3,00,000"  onClick={() => router.push('/home/business-premium')}/>
                    <StatCard label="Total Issued Premium" value="2,60,000" onClick={() => router.push('/home/business-issued-premium')}/>
                    <StatCard label="Total Cancel Premium" value="40,000" highlight onClick={() => router.push('/home/business-cancel-premium')}/>
                </div>
            </div>

           {/* Performance and Activity */}
<div className="grid grid-cols-1 lg:grid-cols-10 gap-6 mt-10">


  <div className="lg:col-span-6 flex flex-col">

    <h2 className="text-lg font-semibold text-gray-700 mb-2">
      Overall Performance
    </h2>

    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full">

      {/* ===== KPI Row + Dropdown ===== */}
      <div className="flex justify-between items-start mb-6">

        {/* KPIs */}
        <div className="flex items-start gap-10">
          {/* KPI 1 */}
          <div>
            <p className="text-3xl font-bold text-gray-900">1288</p>
            <p className="text-sm text-gray-500">No. of Policies</p>
            <p className="text-sm text-green-600 mt-2">
              ↑ <span className="font-medium">2.1%</span> vs last month
            </p>
          </div>

          {/* Divider */}
          <div className="h-12 w-px bg-gray-300"></div>

          {/* KPI 2 */}
          <div>
            <p className="text-3xl font-bold text-gray-900">50 k</p>
            <p className="text-sm text-gray-500">Total Premium</p>
          </div>
        </div>

        {/* Dropdown */}
        <div className="relative" ref={monthDropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="border border-gray-300 px-3 py-1.5 text-sm rounded-lg
            text-gray-700 bg-white shadow-sm min-w-[80px] flex justify-between items-center"
          >
            {selected}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 text-gray-600" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200
              rounded-xl shadow-md z-50 overflow-y-auto max-h-60">
              {["All Months", ...months].map((m, i) => (
                <div key={i}
                  className="px-4 py-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => {
                    setSelected(m.slice(0, 3));
                    setOpen(false);
                  }}
                >
                  {m.slice(0, 3)}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ===== BAR CHART ===== */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={performanceData} barSize={20}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="#E5E7EB" />
            <XAxis dataKey="month" axisLine={false} tickLine={false}
              tick={{ fontSize: 12, fill: "#6B7280" }} />
            <YAxis axisLine={false} tickLine={false}
              tick={{ fontSize: 12, fill: "#6B7280" }}
              tickFormatter={(v) => {
                if (v >= 100000) return v / 100000 + " L";
                if (v >= 1000) return v / 1000 + " k";
                return v;
              }}
            />
            <Tooltip cursor={{ fill: "#F2F4F7" }}
              formatter={(val) => `${val.toLocaleString()} INR`}
            />
            <Bar dataKey="premium" fill="#003B73" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  </div>


  {/* ================= RIGHT 40% : ACTIVITY ================= */}
  <div className="lg:col-span-4">
    <h2 className="text-lg font-semibold text-gray-700 mb-2">Activity</h2>

    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-[410px] flex flex-col">

      {/* ========== TABS (Equal Width) ========== */}
      <div className="flex w-full border-b mb-4 text-sm font-medium">

        {/* Recent */}
        <button
          className={`w-1/3 flex flex-col items-center gap-1 pb-2 ${
            activeTab === "Recent"
              ? "text-orange-500 border-b-2 border-orange-500"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("Recent")}
        >
          <div className={activeTab === "Recent" ? "[filter:invert(48%)_sepia(79%)_saturate(2476%)_hue-rotate(0deg)_brightness(98%)_contrast(104%)]" : "opacity-100"}>
            <Image src="/icons/recentIcon.svg" width={20} height={20} alt="Recent" />
          </div>
          <span>Recent</span>
        </button>

        {/* Leads */}
        <button
          className={`w-1/3 flex flex-col items-center gap-1 pb-2 ${
            activeTab === "Leads"
              ? "text-orange-500 border-b-2 border-orange-500"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("Leads")}
        >
          <div className={activeTab === "Leads" ? "[filter:invert(48%)_sepia(79%)_saturate(2476%)_hue-rotate(0deg)_brightness(98%)_contrast(104%)]" : "opacity-100"}>
            <Image src="/icons/leadIcon.svg" width={22} height={22} alt="Leads" />
          </div>
          <span>Leads</span>
        </button>

        {/* Claims */}
        <button
          className={`w-1/3 flex flex-col items-center gap-1 pb-2 ${
            activeTab === "Claims"
              ? "text-orange-500 border-b-2 border-orange-500"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("Claims")}
        >
          <div className={activeTab === "Claims" ? "[filter:invert(48%)_sepia(79%)_saturate(2476%)_hue-rotate(0deg)_brightness(98%)_contrast(104%)]" : "opacity-100"}>
            <Image src="/icons/clamIcon.svg" width={22} height={22} alt="Claims" />
          </div>
          <span>Claims</span>
        </button>

      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">

      {/* ==================== RECENT TAB ==================== */}
      {activeTab === "Recent" && (
        <>
          <div className="bg-[#F5F7FB] rounded-xl p-4 mb-4">
            <p className="text-base font-bold text-[16px] text-gray-900">New Policy Quoted</p>
            <div className="flex items-center text-gray-500 text-xs mt-1">
              <Image src="/icons/file.svg" width={14} height={14} alt="file" />
              <span className="ml-1">Car Insurance</span>
            </div>
            <p className="text-[12px] text-gray-700 mt-2">
              You generated a car insurance quote for  
              <span className="font-normal text-gray-900 text-[12px]"> “Ramesh Kumar”</span>
            </p>
          </div>

          <div className="bg-[#F5F7FB] rounded-xl p-4">
            <p className="text-base font-bold text-[16px] text-gray-900">Follow-Up Reminder</p>
            <div className="flex items-center text-gray-500 text-xs mt-1">
              <Image src="/icons/file.svg" width={14} height={14} alt="file" />
              <span className="ml-1">Health</span>
            </div>
            <p className="text-[12px] text-gray-700 mt-2">
              Call scheduled with Anita Sharma — 
              <span className="font-normal text-[12px] text-gray-900"> 4:30 PM today.</span>
            </p>
          </div>
        </>
      )}


      {/* ==================== LEADS TAB ==================== */}
      {activeTab === "Leads" && (
        <>
          {/* Lead Card 1 */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-base font-semibold text-gray-900">Rajat Singh</h3>
              <span className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-medium text-gray-700">
                Motor
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
              <div className="flex items-center gap-1">
                <Image src="/icons/file.svg" width={12} height={12} alt="insurance" />
                <span>Car Insurance</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Premium Due in 26 days</span>
              </div>
            </div>

            <p className="text-sm text-gray-700">Proposal in Progress</p>
          </div>

          {/* Lead Card 2 */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-3">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-base font-semibold text-gray-900">Rahul</h3>
              <span className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-medium text-gray-700">
                Health
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
              <div className="flex items-center gap-1">
                <Image src="/icons/file.svg" width={12} height={12} alt="insurance" />
                <span>Health</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Age 45</span>
              </div>
            </div>

            <p className="text-sm text-gray-700">Proposal in Progress</p>
          </div>

          {/* Lead Card 3 */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-base font-semibold text-gray-900">Vishal</h3>
              <span className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-medium text-gray-700">
                Life
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
              <div className="flex items-center gap-1">
                <Image src="/icons/file.svg" width={12} height={12} alt="insurance" />
                <span>Term Plan</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Age 45</span>
              </div>
            </div>

            <p className="text-sm text-gray-700">Proposal in Progress</p>
          </div>
        </>
      )}

      {/* ==================== CLAIMS TAB ==================== */}
      {activeTab === "Claims" && (
        <>
          <div className="bg-[#F5F7FB] rounded-xl p-4 mb-4">
            <p className="font-semibold text-gray-900">Rejected Claims</p>

            <div className="flex items-center text-gray-600 text-xs mt-1">
              <Image src="/icons/file.svg" width={14} height={14} alt="file" />
              <span>Car Insurance</span>
            </div>

            <p className="text-xs text-gray-700 mt-2">
              Claim <span className="font-semibold">#CLM2105</span> rejected due to missing documents.
            </p>
          </div>

          <div className="bg-[#F5F7FB] rounded-xl p-4">
            <p className="font-semibold text-gray-900">New Claim Filed</p>

            <div className="flex items-center text-gray-600 text-xs mt-1">
              <Image src="/icons/file.svg" width={14} height={14} alt="file" />
              <span>Health</span>
            </div>

            <p className="text-xs text-gray-700 mt-2">
              New health claim submitted for <span className="font-semibold">Sanjay Kumar</span>.
            </p>
          </div>
        </>
      )}

      </div> {/* End Scrollable Content Area */}

    </div>
  </div>


</div>



{/* Premium by Product Type and Quick Actions */}
<div className="mt-10">
  <div className="flex justify-between items-start gap-10">

    {/* Left: Premium by Product Type (60%) */}
    <div className="w-[63%]">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Premium by Product Type
      </h2>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-[380px]">
        <div className="flex items-start gap-8">
          {/* Donut Chart */}
          <div className="flex-shrink-0">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legends (vertical list) */}
          <div className="flex-1 flex flex-col gap-4">
            {donutData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                {/* Left: Circle + Text */}
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div>
                    <p className="text-sm text-gray-900 font-medium leading-tight">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 leading-tight">
                      {item.percent}% ({item.amount})
                    </p>
                  </div>
                </div>

                {/* Right: Value */}
                <span className="text-base text-gray-900 font-semibold">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Right: Quick Actions (40%) */}
    <div className="w-[41%]">
      <h2 className="text-lg font-semibold text-gray-900 mb-3 ">
        Quick Actions
      </h2>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 h-[380px]">
        <div className="flex flex-col gap-2.5 h-full justify-between">
          {/* Upcoming Premium Due */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 flex items-center justify-between cursor-pointer hover:shadow-md transition">
            <div>
              <p className="text-sm font-medium text-gray-900">Upcoming Premium Due</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">20</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-600"
            >
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>

          {/* Overdue Payments */}
          <div className="bg-pink-50 border border-pink-200 rounded-lg p-2 flex items-center justify-between cursor-pointer hover:shadow-md transition">
            <div>
              <p className="text-sm font-medium text-gray-900">Overdue Payments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">50</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-600"
            >
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>

          {/* Renewal Reminders */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-2 flex items-center justify-between cursor-pointer hover:shadow-md transition">
            <div>
              <p className="text-sm font-medium text-gray-900">Renewal Reminders</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">80</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-600"
            >
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>

          {/* Follow-up Tasks */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 flex items-center justify-between cursor-pointer hover:shadow-md transition">
            <div>
              <p className="text-sm font-medium text-gray-900">Follow-up Tasks</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">10</p>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-600"
            >
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>


        </div>
    );
};

export default Dashboard;
