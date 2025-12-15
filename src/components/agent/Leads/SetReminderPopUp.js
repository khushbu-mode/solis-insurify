"use client";

import { useState } from "react";
import { X } from "lucide-react";

const SetReminderPopUp = ({ isOpen, onClose, customerName, leadType }) => {
  const [reminderType, setReminderType] = useState("");
  const [reminderDate, setReminderDate] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [customReminderText, setCustomReminderText] = useState("");

  if (!isOpen) return null;

  const reminderOptions = [
    { value: "meet-client", label: "Meet Client" },
    { value: "call-client", label: "Call Client" },
    { value: "collect-documents", label: "Collect Documents" },
    { value: "custom", label: "Custom" }
  ];

  const handleSelectOption = (value) => {
    setReminderType(value);
    setIsDropdownOpen(false);
  };

  const handleSetReminder = () => {
    // Handle reminder submission logic here
    console.log({
      customerName,
      leadType,
      reminderType,
      customReminderText: reminderType === "custom" ? customReminderText : null,
      reminderDate,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-[533px] max-w-2xl h-[600px] mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-semibold text-gray-900">
            Set Reminder for Follow-Up
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Customer Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer Name
            </label>
            <input
              type="text"
              value={customerName || "Rajat Kumar"}
              disabled
              className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-500 cursor-not-allowed"
            />
          </div>

          {/* Lead Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lead Type
            </label>
            <input
              type="text"
              value={leadType || "2 Wheeler Insurance"}
              disabled
              className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-500 cursor-not-allowed"
            />
          </div>

          {/* Reminder Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reminder Type
            </label>
            <div className="relative">
              {/* Main Dropdown/Input Container */}
              <div className="w-full bg-white border border-gray-300 rounded-lg">
                {/* Dropdown Button */}
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full px-4 py-3 text-left text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer flex items-center justify-between"
                >
                  <span className={reminderType ? "text-gray-900" : "text-gray-400"}>
                    {reminderType ? reminderOptions.find(opt => opt.value === reminderType)?.label : "Select"}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Custom Input - Shows inside when Custom is selected */}
                {reminderType === "custom" && (
                  <div className="px-4 pb-3">
                    <input
                      type="text"
                      value={customReminderText}
                      onChange={(e) => setCustomReminderText(e.target.value)}
                      placeholder="Enter Custom"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              {/* Dropdown Options */}
              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
                  {reminderOptions.map((option) => (
                    <div
                      key={option.value}
                      onClick={() => handleSelectOption(option.value)}
                      className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 border-b last:border-b-0 transition-colors"
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Reminder Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reminder Date
            </label>
            <input
              type="date"
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
              placeholder="dd/mm/yyyy"
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-center gap-4 p-6 border-t">
          <button
            onClick={onClose}
            className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSetReminder}
            className="px-8 py-3 bg-indigo-700 text-white rounded-lg font-medium hover:bg-indigo-800 transition-colors"
          >
            Set Reminder
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetReminderPopUp;
