"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Header from "../layouts/Header";
import ContactDetails from "./Leads/checkout/ContactDetails";

const CustomerPhotoConfirm = ({ isOpen, onClose, photoUrl, onEdit, onConfirm }) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setIsCheckoutOpen(true);
    if (onConfirm) onConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      <div className="min-h-screen">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Back Button and Title */}
          <div className="mb-6 mt-15 border-b pb-4">
            <div className="flex items-center gap-2 text-gray-700 mb-2">
              <button
                onClick={onClose}
                className="hover:text-gray-900"
              >
                <ArrowLeft size={20} />
              </button>
              <h2 className="text-[24px] font-medium text-gray-900">
                Provide Customer Photo
              </h2>
            </div>
            <p className="text-gray-600 text-[16px] font-regular">
              Please upload customer's photo for verification.
            </p>
          </div>

          {/* Confirmation Section */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Photo Section */}
              <div className="p-8 flex justify-center bg-white">
                <img
                  src={photoUrl}
                  alt="Customer"
                  className="w-auto h-48 object-contain rounded-lg"
                />
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200"></div>

              {/* Customer Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[16px] text-gray-600">Name</span>
                  <span className="text-[16px] font-medium text-gray-900">Rishabh Gupta</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[16px] text-gray-600">Date of Birth</span>
                  <span className="text-[16px] font-medium text-gray-900">24/12/97</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={handleConfirm}
                className="bg-[#2D3691] text-white px-12 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Confirm
              </button>
              <button
                onClick={onEdit}
                className="bg-white text-gray-700 border border-gray-300 px-12 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Page */}
      <ContactDetails
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
};

export default CustomerPhotoConfirm;
