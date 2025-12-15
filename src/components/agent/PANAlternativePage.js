"use client";

import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import Header from "../layouts/Header";

const PANAlternativePage = ({ isOpen, onClose }) => {
  const [selectedOption, setSelectedOption] = useState("aadhar-otp");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      <div className="min-h-screen">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Back Button and Title */}
          <div className="mb-6 mt-15 border-b pb-4">
            <div className="flex items-center gap-1 text-gray-700 mb-0">
              <button
                onClick={onClose}
                className="hover:text-gray-900"
              >
                <ArrowLeft size={20} />
              </button>
              <h2 className="text-[24px] font-medium text-gray-900">
                Couldn't fetch details from PAN
              </h2>
            </div>
            <p className="text-gray-600 text-[16px] font-regular">
              Don't worry! You can still continue with one of the following options
            </p>
          </div>

          {/* Options Container */}
          <div className="max-w-2xl mx-auto border p-6 border-[#C3CED2] bg-[#FFFFFF] rounded-lg">
            {/* Aadhar and OTP based KYC Option */}
            <div
              className={`border-2 rounded-lg p-6 mb-4 cursor-pointer transition-all ${
                selectedOption === "aadhar-otp"
                  ? "border-[#2D3691] "
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
              onClick={() => setSelectedOption("aadhar-otp")}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <input
                    type="checkbox"
                    checked={selectedOption === "aadhar-otp"}
                    onChange={() => setSelectedOption("aadhar-otp")}
                    className="w-5 h-5 text-[#2D3691] border-gray-300 rounded focus:ring-[#2D3691]"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Aadhar and OTP based KYC
                  </h3>
                  <p className="text-sm text-gray-600">
                    Upload your Aadhar card on Digilocker and verify with an OTP received on your registered mobile number.
                  </p>
                </div>
              </div>
            </div>

            {/* Upload Document Option */}
            <div
              className={`border-2 rounded-lg p-6 mb-4 cursor-pointer transition-all ${
                selectedOption === "upload-document"
                  ? "border-[#2D3691] "
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
              onClick={() => setSelectedOption("upload-document")}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <input
                    type="checkbox"
                    checked={selectedOption === "upload-document"}
                    onChange={() => setSelectedOption("upload-document")}
                    className="w-5 h-5 text-[#2D3691] border-gray-300 rounded focus:ring-[#2D3691]"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Upload Document
                  </h3>
                  <p className="text-sm text-gray-600">
                    Select and upload any one document out of Aadhar Card/ Passport/ Driving Licence/ Voter ID.
                  </p>
                </div>
              </div>
            </div>

            {/* Warning Banner */}
            <div className="bg-[#FFF6D3]  rounded-lg p-4 mb-6">
              <p className="text-[14px] text-[#4D4D4D] font-regular">
                <span className="font-semibold">Important:</span> Uploading incorrect documents may affect claims & can lead to policy cancellations
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PANAlternativePage;
