"use client";
import { useState } from "react";
import { Upload } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BankDetailsPage() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const router = useRouter();

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file.name);
  };

  const removeFile = () => setUploadedFile(null);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 mt-20">
      
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-3">
        Agent Profile / <span className="text-gray-800 font-medium">Add Bank Details</span>
      </p>

      {/* Main Card */}
      <div className="bg-white shadow-sm rounded-xl p-7">

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800">Bank Details</h2>
        <p className="text-gray-500 text-sm mt-1">
          Submitting correct bank details is important before carrying out any transactions
          on the platform.
        </p>

        {/* Form */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">

          <Input label="Account Holder Name*" placeholder="John Doe" className="md:col-span-2" />

          <Select label="Select Bank*" options={["State Bank Of India", "HDFC Bank", "ICICI Bank"]} className="md:col-span-2"/>

          <Input label="Account Number*" placeholder="20022722693" className="md:col-span-2"/>

          <Input label="Re-Type Account Number*" placeholder="200227266298" className="md:col-span-2"/>

          <Input label="IFSC Code*" placeholder="SBIN0058662" className="md:col-span-2"/>

          <Input
            label="City Address*"
            placeholder="Phase 7 Gurgaon"
            className="md:col-span-2"
          />
        </div>

        {/* Upload Section */}
        <h3 className="text-gray-800 mt-10 font-medium">Upload Documents</h3>
        <p className="text-sm text-gray-500 -mt-1 mb-4">
          Please verify your identity to make changes to your bank information
        </p>

        <div className="border rounded-lg p-4 bg-white">
          <p className="text-gray-700 font-medium mb-1">
            Cancel Cheque / Bank Passbook / Bank Statement
          </p>
          <p className="text-xs text-gray-500 -mt-1">
            (PDF maximum file size allowed is 10MB)
          </p>

          {/* Upload Row */}
          <div className="flex items-center gap-3 mt-3">
            <input
              type="text"
              placeholder="Enter account/cheque number"
              className="border border-gray-300 px-3 py-2 rounded-lg text-sm w-full text-gray-700"
            />

            <button className="text-xs text-blue-600 font-medium border px-3 py-1 rounded-lg border-blue-600">
              Digi Locker
            </button>

            <label className="cursor-pointer flex items-center gap-2 border border-blue-600 text-blue-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-50">
              <Upload size={16} />
              Upload
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          {/* Uploaded file */}
          {uploadedFile && (
            <div className="flex items-center gap-2 mt-3 bg-gray-100 px-3 py-1 rounded-lg w-max">
              <span className="text-sm text-gray-700">{uploadedFile}</span>
              <button
                onClick={removeFile}
                className="text-gray-500 hover:text-red-500 text-sm"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Buttons */}
       <div className="flex justify-end gap-4 mt-10">
  <button
    className="bg-gray-100 text-gray-600 px-6 py-2 rounded-lg"
    onClick={() => router.push("/agent-profile")}
  >
    Cancel
  </button>

  <button
    className="bg-[#2E2E8F] text-white px-8 py-2 rounded-lg hover:bg-blue-900"
    onClick={() => router.push("/agent-profile")}
  >
    Submit
  </button>
</div>

      </div>
    </div>
  );
}

/* -------------------- Reusable Components -------------------- */

function Input({ label, placeholder, className }) {
  return (
    <div className={className}>
      <label className="text-sm text-gray-700">{label}</label>
      <input
        placeholder={placeholder}
        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700"
      />
    </div>
  );
}

function Select({ label, options, className }) {
  return (
    <div className={className}>
      <label className="text-sm text-gray-700">{label}</label>
      <select className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700">
        <option value="">Select</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

