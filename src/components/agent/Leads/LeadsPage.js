"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import contact from "../../../../public/icons/contact.svg";
import setReminder from "../../../../public/icons/setReminder.svg";
import SetReminderPopUp from './SetReminderPopUp';

const LeadsPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("All Leads");
  const [selectedFilters, setSelectedFilters] = useState({
    day: ['Today Leads'],
    smartFilters: ['All (Default Last Updated)', 'Renewable Due (Past Customers)', 'Closed'],
    productCategories: ['Bike', 'Commercial Vehicle', 'Health']
  });
  const [isReminderPopupOpen, setIsReminderPopupOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const handleSetReminder = (lead) => {
    setSelectedLead(lead);
    setIsReminderPopupOpen(true);
  };

  const handleViewLead = (lead) => {
    // Navigate to the lead details page with query params
    const params = new URLSearchParams({
      id: lead.id,
      name: lead.name,
      vehicleNumber: lead.vehicleNumber || '',
      vehicleInfo: lead.vehicleInfo || '',
      type: lead.type,
      icon: lead.icon,
      amount: lead.amount,
    });
    router.push(`/leads/leads-details?${params.toString()}`);
  };

  // Sample leads data
  const leadsData = [
    {
      id: 1,
      name: "Rahul Kumar",
      vehicleNumber: "HR26FD0285",
      vehicleInfo: "Honda Activa",
      type: "Bike Insurance",
      icon: "/icons/moto.svg",
      amount: "Rs. 450",
      status: null
    },
    {
      id: 2,
      name: "Savej Ansari",
      vehicleNumber: "DL01CS0285",
      vehicleInfo: "Hyundai Xcent",
      type: "Commercial Vehicle Insurance",
      icon: "/icons/auto.svg",
      amount: "Rs. 14,250",
      status: "Premium Due in 22 days",
      followUp: "Last Follow-up: 3 days before"
    },
    {
      id: 3,
      name: "Savej Ansari",
      age: "Male, 48 Age, 7 Lakhs Annual Income",
      type: "Term Insurance",
      icon: "/icons/term.svg",
      amount: "Rs. 32,450",
      status: "Premium Due in 22 days",
      followUp: "Last Follow-up: 3 days before"
    },
    {
      id: 4,
      name: "Shashi Jata",
      vehicleNumber: "DL01CS0285",
      vehicleInfo: "Maruti Baleno, RE AR CNG",
      type: "Commercial Vehicle Insurance",
      icon: "/icons/auto.svg",
      amount: "Rs. 22,856",
      status: null
    },
    {
      id: 5,
      name: "Jalvin Upadhyay",
      age: "Male, 48 Age, 7 Lakhs Annual Income",
      type: "Health Insurance",
      icon: "/icons/term.svg",
      amount: "Rs. 32,450",
      status: null
    },
    {
      id: 6,
      name: "Jalvin Upadhyay",
      vehicleNumber: "New Vehicle",
      vehicleInfo: "Maruti Baleno, RE AR CNG",
      type: "Car Insurance",
      icon: "/icons/auto.svg",
      amount: "Rs. 32,450",
      status: "Proposal in Progress"
    }
  ];

  const crmData = [
    {
      id: 1,
      name: "Savej Ansari",
      vehicleNumber: "DL01CS0285",
      vehicleInfo: "Hyundai Xcent",
      type: "4 Wheeler Vehicle Insurance",
      icon: "/icons/auto.svg",
      premiumDue: "Premium Due in 22 days",
      followUp: "Last Follow-up: 3 days Before"
    },
    {
      id: 2,
      name: "Rahul Pal",
      vehicleNumber: "DL01CS0285",
      vehicleInfo: "Hyundai Xcent",
      type: "Bike Insurance",
      icon: "/icons/moto.svg",
      premiumDue: null,
      followUp: null
    },
    {
      id: 3,
      name: "Jalvin Upadhyay",
      age: "Male, 48 Age, 7 Lakhs Annual Income",
      type: "Health Insurance",
      icon: "/icons/term.svg",
      premiumDue: null,
      followUp: null
    },
    {
      id: 4,
      name: "Jalvin Upadhyay",
      age: "Male, 48 Age, 7 Lakhs Annual Income",
      type: "Health Insurance",
      icon: "/icons/term.svg",
      premiumDue: null,
      followUp: null
    }
  ];

  const toggleFilter = (category, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const FilterCheckbox = ({ label, category, value, checked }) => (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => toggleFilter(category, value)}
        className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  );

  const LeadCard = ({ lead }) => (
    <div className="bg-white border border-gray-200 rounded-lg mb-3">
      {/* Top Half */}
      <div className="p-4 border-b border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <Image src={lead.icon} width={20} height={20} alt={lead.type} />
            <span className="text-sm font-medium text-gray-700">{lead.type}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleViewLead(lead)}
              className="text-xs text-[#54B0FF] border border-[#54B0FF] px-3 py-1 rounded hover:bg-blue-50"
            >
              View
            </button>
            <button className="text-xs text-[#00A619] border border-[#00A619] px-3 py-1 rounded hover:bg-green-50 flex items-center gap-1">
              <Image src={contact} width={12} height={12} alt='contact' />
              Contact
            </button>
            <button
              onClick={() => handleSetReminder(lead)}
              className="text-xs text-[#E0AF12] border border-[#E0AF12] px-3 py-1 rounded hover:bg-yellow-50 flex items-center gap-1"
            >
              <Image src={setReminder} width={12} height={12} alt='set-reminder' />
              Set Reminder
            </button>
          </div>
        </div>

        {/* Customer Info */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-base font-semibold text-gray-900">{lead.name}</h3>
            {lead.vehicleNumber && (
              <p className="text-sm text-gray-600">{lead.vehicleNumber}, {lead.vehicleInfo}</p>
            )}
            {lead.age && (
              <p className="text-sm text-gray-600">{lead.age}</p>
            )}
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{lead.amount}</p>
          </div>
        </div>
      </div>

      {/* Bottom Half - Status Footer */}
      {(lead.status || lead.followUp) && (
        <div className={`px-4 py-3 ${lead.status?.includes('Progress') ? 'bg-cyan-50' : 'bg-yellow-50'} rounded-b-lg flex justify-between items-center`}>
          {lead.status && (
            <span className="text-xs font-medium text-gray-700">{lead.status}</span>
          )}
          {lead.followUp && (
            <span className="text-xs text-gray-600">{lead.followUp}</span>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col h-screen  mt-16">
      {/* Top Header - Sticky */}
      <div className=" sticky top-16 z-20">
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">All Leads</h1>
        </div>
      </div>

      {/* Main Content Area with Two Columns */}
      <div className="flex flex-1 overflow-hidden gap-6 p-6">
        {/* Left Column - Filters Section */}
        <div className="w-80 bg-[#FFFFFF] border border-gray-200 rounded-lg overflow-y-auto h-full flex-shrink-0 scrollbar-hide">
          {/* Filters Header */}
          <div className="sticky top-0 bg-white z-10 px-6 py-3 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-base font-semibold text-gray-900">Filters</h2>
            <button className="text-sm text-blue-600 hover:underline">Reset</button>
          </div>
          <div className="p-6">
            {/* Day Filters */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Day</h3>
              <div className="space-y-2">
                <FilterCheckbox
                  label="Today Leads"
                  category="day"
                  value="Today Leads"
                  checked={selectedFilters.day.includes('Today Leads')}
                />
                <FilterCheckbox
                  label="Last 7 Days Leads"
                  category="day"
                  value="Last 7 Days Leads"
                  checked={selectedFilters.day.includes('Last 7 Days Leads')}
                />
              </div>
            </div>

            {/* Smart Filters */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Smart Filters</h3>
              <div className="space-y-2">
                <FilterCheckbox
                  label="All (Default Last Updated)"
                  category="smartFilters"
                  value="All (Default Last Updated)"
                  checked={selectedFilters.smartFilters.includes('All (Default Last Updated)')}
                />
                <FilterCheckbox
                  label="Created by Customers"
                  category="smartFilters"
                  value="Created by Customers"
                  checked={selectedFilters.smartFilters.includes('Created by Customers')}
                />
                <FilterCheckbox
                  label="Renewable Due (Past Customers)"
                  category="smartFilters"
                  value="Renewable Due (Past Customers)"
                  checked={selectedFilters.smartFilters.includes('Renewable Due (Past Customers)')}
                />
                <FilterCheckbox
                  label="Closed"
                  category="smartFilters"
                  value="Closed"
                  checked={selectedFilters.smartFilters.includes('Closed')}
                />
                <FilterCheckbox
                  label="Schedule Reminder"
                  category="smartFilters"
                  value="Schedule Reminder"
                  checked={selectedFilters.smartFilters.includes('Schedule Reminder')}
                />
                <FilterCheckbox
                  label="New Business Opportunity"
                  category="smartFilters"
                  value="New Business Opportunity"
                  checked={selectedFilters.smartFilters.includes('New Business Opportunity')}
                />
              </div>
            </div>

            {/* Product Categories */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Product Categories</h3>
              <div className="space-y-2">
                <FilterCheckbox
                  label="Bike"
                  category="productCategories"
                  value="Bike"
                  checked={selectedFilters.productCategories.includes('Bike')}
                />
                <FilterCheckbox
                  label="Car"
                  category="productCategories"
                  value="Car"
                  checked={selectedFilters.productCategories.includes('Car')}
                />
                <FilterCheckbox
                  label="Commercial Vehicle"
                  category="productCategories"
                  value="Commercial Vehicle"
                  checked={selectedFilters.productCategories.includes('Commercial Vehicle')}
                />
                <FilterCheckbox
                  label="Health"
                  category="productCategories"
                  value="Health"
                  checked={selectedFilters.productCategories.includes('Health')}
                />
                <FilterCheckbox
                  label="Life"
                  category="productCategories"
                  value="Life"
                  checked={selectedFilters.productCategories.includes('Life')}
                />
                <FilterCheckbox
                  label="Personal Accident"
                  category="productCategories"
                  value="Personal Accident"
                  checked={selectedFilters.productCategories.includes('Personal Accident')}
                />
                <FilterCheckbox
                  label="Fire"
                  category="productCategories"
                  value="Fire"
                  checked={selectedFilters.productCategories.includes('Fire')}
                />
                <FilterCheckbox
                  label="Business Loan"
                  category="productCategories"
                  value="Business Loan"
                  checked={selectedFilters.productCategories.includes('Business Loan')}
                />
                <FilterCheckbox
                  label="Active 360"
                  category="productCategories"
                  value="Active 360"
                  checked={selectedFilters.productCategories.includes('Active 360')}
                />
                <FilterCheckbox
                  label="Marine"
                  category="productCategories"
                  value="Marine"
                  checked={selectedFilters.productCategories.includes('Marine')}
                />
                <FilterCheckbox
                  label="Home secure"
                  category="productCategories"
                  value="Home secure"
                  checked={selectedFilters.productCategories.includes('Home secure')}
                />
                <FilterCheckbox
                  label="Credit Insurance"
                  category="productCategories"
                  value="Credit Insurance"
                  checked={selectedFilters.productCategories.includes('Credit Insurance')}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Content Section (All Leads or Customer CRM) */}
        <div className="flex-1 bg-white border border-gray-200 rounded-lg overflow-y-auto h-full scrollbar-hide">
          {/* Tabs Header - Sticky */}
          <div className="sticky top-0 bg-white z-10 border-b border-gray-200">
            <div className="flex">
              <button
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === "All Leads"
                    ? "text-orange-500 border-orange-500"
                    : "text-gray-600 border-transparent hover:text-gray-900"
                }`}
                onClick={() => setActiveTab("All Leads")}
              >
                All Leads
              </button>
              <button
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === "Customer CRM"
                    ? "text-orange-500 border-orange-500"
                    : "text-gray-600 border-transparent hover:text-gray-900"
                }`}
                onClick={() => setActiveTab("Customer CRM")}
              >
                Customer CRM
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "All Leads" ? (
              <div className="max-w-4xl">
                {leadsData.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} />
                ))}
              </div>
            ) : (
              <div>
              {/* Add Customer Button */}
              <div className="flex justify-end items-center mb-4">
                <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-50">
                  + Add a Customer
                </button>
              </div>

              {/* Customer Cards */}
              <div className="space-y-4 max-w-4xl">
                {crmData.map((customer) => (
                  <div key={customer.id} className="bg-white border border-gray-200 rounded-lg p-4">
                    {/* Header with icon and type */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Image src={customer.icon} width={24} height={24} alt={customer.type} />
                        <span className="text-sm font-medium text-gray-800">{customer.type}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewLead(customer)}
                          className="text-xs text-[#54B0FF] border border-[#54B0FF] px-3 py-1 rounded hover:bg-blue-50"
                        >
                          View
                        </button>
                        <button className="text-xs text-[#00A619] border border-[#00A619] px-3 py-1 rounded hover:bg-green-50 flex items-center gap-1">
                          <Image src={contact} width={12} height={12} alt='contact' />
                          Contact
                        </button>
                        <button
                          onClick={() => handleSetReminder(customer)}
                          className="text-xs text-[#E0AF12] border border-[#E0AF12] px-3 py-1 rounded hover:bg-yellow-50 flex items-center gap-1"
                        >
                          <Image src={setReminder} width={12} height={12} alt='set-reminder' />
                          Set Reminder
                        </button>
                      </div>
                    </div>

                    {/* Customer Name */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{customer.name}</h3>

                    {/* Customer Details */}
                    {customer.vehicleNumber && (
                      <p className="text-sm text-gray-600">{customer.vehicleNumber}, {customer.vehicleInfo}</p>
                    )}
                    {customer.age && (
                      <p className="text-sm text-gray-600">{customer.age}</p>
                    )}

                    {/* Status Footer */}
                    {customer.premiumDue && (
                      <div className="mt-4 pt-3 border-t bg-yellow-50 -mx-4 -mb-4 px-4 py-3 rounded-b-lg flex justify-between items-center">
                        <span className="text-sm font-medium text-yellow-800">{customer.premiumDue}</span>
                        {customer.followUp && (
                          <span className="text-sm text-gray-600">{customer.followUp}</span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            )}
          </div>
        </div>
      </div>

      {/* Set Reminder Popup */}
      <SetReminderPopUp
        isOpen={isReminderPopupOpen}
        onClose={() => setIsReminderPopupOpen(false)}
        customerName={selectedLead?.name}
        leadType={selectedLead?.type}
      />
    </div>
  );
};

export default LeadsPage;
