"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Header from "../layouts/Header";

const CustomerPhotoUpload = ({ isOpen, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  if (!isOpen) return null;

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBrowseClick = () => {
    document.getElementById('file-input').click();
  };

  const handleProceed = () => {
    if (selectedImage) {
      console.log("Proceeding with image:", selectedImage);
      // Handle image upload/verification logic here
    }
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

          {/* Upload Section */}
          <div className="max-w-2xl mx-auto">
            <div
              className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-12 text-center"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {previewUrl ? (
                <div className="flex flex-col items-center">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-w-full max-h-64 rounded-lg mb-4"
                  />
                  <button
                    onClick={handleBrowseClick}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Change Image
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  {/* Image Icon */}
                  <div className="mb-4">
                    <svg
                      className="w-16 h-16 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <p className="text-gray-600 mb-2">
                    Drop your image here, or{" "}
                    <button
                      onClick={handleBrowseClick}
                      className="text-blue-600 underline hover:text-blue-700"
                    >
                      browse
                    </button>
                  </p>

                  <p className="text-sm text-gray-500">
                    Supports: JPG, PNG, JPEG (Max 5MB)
                  </p>
                </div>
              )}

              {/* Hidden File Input */}
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {/* Proceed Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleProceed}
                disabled={!selectedImage}
                className={`px-8 py-3 rounded-lg font-medium transition-colors ${
                  selectedImage
                    ? "bg-[#2D3691] text-white hover:bg-indigo-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Proceed to verify
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPhotoUpload;
