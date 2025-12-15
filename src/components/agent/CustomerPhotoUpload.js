"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Header from "../layouts/Header";
import CustomerPhotoConfirm from "./CustomerPhotoConfirm";

const CustomerPhotoUpload = ({ isOpen, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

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
      setIsConfirmOpen(true);
    }
  };

  const handleConfirm = () => {
    console.log("Confirmed with image:", selectedImage);
    // Handle final confirmation logic here
  };

  const handleEdit = () => {
    setIsConfirmOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      <div className="min-h-screen">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Back Button and Title */}
          <div className="mb-6 mt-15 border-b pb-3">
            <div className="flex items-center gap-2 text-gray-700 mb-0">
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
            <p className="text-gray-600 text-[16px] font-regular ml-8">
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
                    className="w-auto h-64 object-contain rounded-lg"
                  />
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

            {/* Buttons - Show only when image is selected */}
            {previewUrl && (
              <div className="mt-6 flex justify-center gap-4">
                <button
                  onClick={handleProceed}
                  className="bg-[#2D3691] text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Proceed to verify
                </button>
                <button
                  onClick={handleBrowseClick}
                  className="bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Change Photo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Customer Photo Confirm Page */}
      <CustomerPhotoConfirm
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        photoUrl={previewUrl}
        onEdit={handleEdit}
        onConfirm={handleConfirm}
      />
    </div>
  );
};

export default CustomerPhotoUpload;
