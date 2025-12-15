"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import DeleteReminderPopup from "./DeleteReminderPopup";
import SetReminderPopUp from "./SetReminderPopUp"; // ⭐ ADD THIS

const LeadDetailsView = ({ lead, onClose }) => {
  const router = useRouter();

  const [reminders, setReminders] = useState([
    {
      id: 1,
      text: "Meet Client @ 10:20 am, 14 May",
      type: "meet-client",
    },
    {
      id: 2,
      text: "Receive Document @ 12:40 pm, 16 May",
      type: "collect-documents",
    },
  ]);

  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [reminderToDelete, setReminderToDelete] = useState(null);

  // ⭐ Add Reminder Popup State
  const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);

  const handleDeleteClick = (reminder) => {
    setReminderToDelete(reminder);
    setIsDeletePopupOpen(true);
  };

  const handleConfirmDelete = () => {
    if (reminderToDelete) {
      setReminders(reminders.filter((reminder) => reminder.id !== reminderToDelete.id));
    }
    setIsDeletePopupOpen(false);
    setReminderToDelete(null);
  };

  const handleCancelDelete = () => {
    setIsDeletePopupOpen(false);
    setReminderToDelete(null);
  };

  // ⭐ OPEN Add Reminder Popup
  const handleAddReminder = () => {
    setIsAddPopupOpen(true);
  };

  // ⭐ Add reminder from popup
  const handleReminderSubmit = (newReminderText) => {
    const newReminder = {
      id: Date.now(),
      text: newReminderText,
      type: "custom",
    };

    setReminders([...reminders, newReminder]);
    setIsAddPopupOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex justify-center pt-24 px-4 pb-16 overflow-y-auto scrollbar-hide">
      <div className="w-full max-w-[750px]">
        
        {/* Header */}
        <div className="mb-8 pb-4 border-b border-gray-300">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-gray-800 hover:text-gray-900"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-[24px] font-medium">All Leads</span>
          </button>
        </div>

        {/* Lead Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Image src={lead?.icon || "/icons/auto.svg"} width={20} height={20} alt="lead-icon" />
              <span className="text-base font-normal text-gray-700">{lead?.type || "Car"}</span>
            </div>

            <span className="bg-[#FFF3C2] text-[#FF9500] text-xs font-medium px-3 py-1.5 rounded">
              Premium Due in 34 Days
            </span>
          </div>

          {/* Customer Details */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-[20px] font-medium text-gray-900 mb-2">
                {lead?.name || "Rahul Kumar"}
              </h2>
              <p className="text-sm text-gray-600">
                {lead?.vehicleInfo
                  ? `Bike Insurance: ${lead.vehicleNumber}, ${lead.vehicleInfo}`
                  : "Bike Insurance: HR26EN0281, Honda Activa 125"}
              </p>
            </div>

            <div className="text-[20px] font-medium text-gray-900">
              {lead?.amount || "480"}
            </div>
          </div>

          <button
            onClick={() => router.push("/agent/motor-quotes")}
            className="w-[200px] bg-[#2D3691] text-white py-3 rounded-md font-medium hover:bg-indigo-800 transition-colors text-base"
          >
            View Quotes
          </button>
        </div>

        {/* Set Reminder Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[20px] font-medium text-gray-900">Set Reminder</h3>

            <button
              onClick={handleAddReminder}
              className="text-[#2D3691] border border-[#2D3691] px-5 py-2.5 rounded-md text-sm font-medium hover:bg-indigo-50 transition-colors"
            >
              Add Reminder
            </button>
          </div>

          <div className="space-y-3">
            {reminders.map((reminder, index) => (
              <div
                key={reminder.id}
                className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0..." clipRule="evenodd" />
                  </svg>

                  <span className="text-sm text-gray-800">
                    <span className="font-medium">Reminder {index + 1}:</span>{" "}
                    <span className="font-normal">{reminder.text}</span>
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteClick(reminder)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l..." />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Help & Support */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[20px] font-medium text-gray-900">Help & Support</h3>
            <button className="text-[#2D3691] border border-[#2D3691] px-5 py-2.5 rounded-md text-sm font-medium hover:bg-indigo-50">
              Chat with us
            </button>
          </div>
        </div>
      </div>

      {/* Delete Reminder Popup */}
      <DeleteReminderPopup
        isOpen={isDeletePopupOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        reminderText={reminderToDelete?.text}
      />

      {/* ⭐ Add Reminder Popup */}
      <SetReminderPopUp
        isOpen={isAddPopupOpen}
        onClose={() => setIsAddPopupOpen(false)}
        onSubmit={handleReminderSubmit}
      />
    </div>
  );
};

export default LeadDetailsView;
