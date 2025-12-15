"use client";

import { X } from "lucide-react";

const VehicleDetailsPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-[750px] h-[645px] max-w-[95%] max-h-[95%] mx-4 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <h2 className="text-[24px] font-medium text-gray-900">
            Vehicle Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-3 gap-y-6 divide-x divide-gray-300">
            {/* Column 1 */}
            <div className="pr-6 space-y-3">
              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Registration Number</label>
                <p className="text-[18px] font-medium text-[#333333]">DL5SAK9294</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">RTO</label>
                <p className="text-[18px] font-medium text-[#333333]">DL05</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Registration Date</label>
                <p className="text-[18px] font-medium text-[#333333]">01/02/2013</p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="px-6 space-y-4">
              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Make & Model</label>
                <p className="text-[18px] font-medium text-[#333333]">Hero MotoCorp Passion pro</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Manufacturing Year</label>
                <p className="text-[18px] font-medium text-[#333333]">2013</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Fuel Type</label>
                <p className="text-[18px] font-medium text-[#333333]">Petrol</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Cubic Capacity</label>
                <p className="text-[18px] font-medium text-[#333333]">97CC</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Vehicle</label>
                <p className="text-[18px] font-medium text-[#333333]">Bike</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Variant</label>
                <p className="text-[18px] font-medium text-[#333333]">
                  Kick Start Disc Brake spoke wheel (97CC)
                </p>
              </div>
            </div>

            {/* Column 3 */}
            <div className="pl-6 space-y-4">
              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Policy expiry date:</label>
                <p className="text-[18px] font-medium text-[#333333]">25/12/2024</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Previous Policy Type</label>
                <p className="text-[18px] font-medium text-[#333333]">Comprehensive</p>
              </div>

              <div>
                <label className="block text-[14px] font-regular text-[#666666] mb-1">Policy Type</label>
                <p className="text-[18px] font-medium text-[#333333]">Comprehensive</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 mb-10 ">
          <button className="bg-[#2D3691] text-white px-8 py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors">
            Modify
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailsPopup;
