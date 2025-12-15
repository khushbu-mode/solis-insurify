"use client";

import { X } from "lucide-react";

const ActivityPointSheet = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const activityPointsGroups = [
    {
      items: [
        { plan: "Baja Allianz + Digit CPA", points: 354 },
        { plan: "Bajaj Allianz", points: 337 },
      ]
    },
    {
      items: [
        { plan: "Digit General Insurance + Digit CPA", points: 314 },
      ]
    },
    {
      items: [
        { plan: "Reliance", points: 204 },
      ]
    },
    {
      items: [
        { plan: "Cholamandalam MS + Digit CPA", points: 126 },
        { plan: "Cholamandalam MS", points: 51 },
      ]
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center bg-black justify-center x  bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-[530px] max-w-[80%] mx-4 h-[630px]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Activity Point Sheet
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Table Header */}
          <div className="flex items-center justify-between mb-4 pb-2  border-gray-200">
            <h3 className="text-base font-medium text-gray-700">Quote Plan</h3>
            <h3 className="text-base font-medium text-gray-700">Points</h3>
          </div>

          {/* Table Rows */}
          <div className="space-y-3">
            {activityPointsGroups.map((group, groupIndex) => (
              <div
                key={groupIndex}
                className="rounded-lg bg-[#E8E9F3] overflow-hidden py-2"
              >
                {group.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between py-2 px-4"
                  >
                    <p className="text-[18px] font-medium text-[#000000]">{item.plan}</p>
                    <p className="text-[18px] font-semibold text-[#000000]">{item.points}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Activity points are subject to change. Please recheck before you submit the proposal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityPointSheet;
