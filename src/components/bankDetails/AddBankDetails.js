"use client";
import { useState } from "react";
import { Upload } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BankDetailsPage() {
  const router = useRouter();

  // FORM STATES
  const [form, setForm] = useState({
    holderName: "",
    bank: "",
    accountNumber: "",
    reAccountNumber: "",
    ifsc: "",
    city: "",
    chequeNumber: "",
  });

  const [errors, setErrors] = useState({});
  const [uploadedFile, setUploadedFile] = useState(null);

  // HANDLE INPUT CHANGE
  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error
  };

  // FILE UPLOAD
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file.name);
  };

  const removeFile = () => setUploadedFile(null);

  // VALIDATION FUNCTION
  const validateForm = () => {
    let newErrors = {};

    if (!form.holderName.trim()) newErrors.holderName = "Account Holder Name is required.";
    if (!form.bank) newErrors.bank = "Please select a bank.";
    if (!form.accountNumber.trim()) newErrors.accountNumber = "Account Number is required.";
    if (!form.reAccountNumber.trim()) newErrors.reAccountNumber = "Please re-enter account number.";

    if (form.accountNumber && form.reAccountNumber && form.accountNumber !== form.reAccountNumber) {
      newErrors.reAccountNumber = "Account numbers do not match.";
    }

    if (!form.ifsc.trim()) newErrors.ifsc = "IFSC Code is required.";
    if (!form.city.trim()) newErrors.city = "City is required.";

    if (!uploadedFile) newErrors.file = "Document upload is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT FORM
  const handleSubmit = () => {
    if (!validateForm()) return;

    console.log("Form Submitted Successfully:", form, uploadedFile);
    router.push("/agent-profile");
  };

  return (
    <div className="max-w-8xl mx-auto px-6 py-10 mt-16">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-3">
        <Link href="/agent-profile" className="hover:underline">
          Agent Profile
        </Link>{" "}
        / <span className="text-gray-800 font-medium">Add Bank Details</span>
      </p>

      {/* Main Card */}
      <div className="bg-white shadow rounded-xl p-7">

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800">Bank Details</h2>
        <p className="text-gray-500 text-sm mt-1">
          Submitting correct bank details is important before carrying out any transactions on the platform.
        </p>

        {/* Form */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-3xl">

          {/* ACCOUNT HOLDER NAME */}
          <div className="md:col-span-2">
            <Input
              label="Account Holder Name*"
              placeholder="Enter name"
              value={form.holderName}
              onChange={(e) => handleChange("holderName", e.target.value)}
            />
            {errors.holderName && <p className="text-red-500 text-xs">{errors.holderName}</p>}
          </div>

          {/* BANK */}
          <div className="md:col-span-2">
            <Select
              label="Select Bank*"
              options={["State Bank Of India", "HDFC Bank", "ICICI Bank"]}
              value={form.bank}
              onChange={(e) => handleChange("bank", e.target.value)}
            />
            {errors.bank && <p className="text-red-500 text-xs">{errors.bank}</p>}
          </div>

          {/* ACCOUNT NUMBER */}
          <div className="md:col-span-2">
            <Input
              label="Account Number*"
              placeholder="Enter account number"
              value={form.accountNumber}
              onChange={(e) => handleChange("accountNumber", e.target.value)}
            />
            {errors.accountNumber && <p className="text-red-500 text-xs">{errors.accountNumber}</p>}
          </div>

          {/* RE-TYPE ACCOUNT NUMBER */}
          <div className="md:col-span-2">
            <Input
              label="Re-Type Account Number*"
              placeholder="Enter account number"
              value={form.reAccountNumber}
              onChange={(e) => handleChange("reAccountNumber", e.target.value)}
            />
            {errors.reAccountNumber && <p className="text-red-500 text-xs">{errors.reAccountNumber}</p>}
          </div>

          {/* IFSC */}
          <div className="md:col-span-2">
            <Input
              label="IFSC Code*"
              placeholder="eg: SBIN0058662"
              value={form.ifsc}
              onChange={(e) => handleChange("ifsc", e.target.value)}
            />
            {errors.ifsc && <p className="text-red-500 text-xs">{errors.ifsc}</p>}
          </div>

          {/* CITY */}
          <div className="md:col-span-2">
            <Input
              label="City Address*"
              placeholder="eg: Phase 7 Gurgaon"
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
            />
            {errors.city && <p className="text-red-500 text-xs">{errors.city}</p>}
          </div>
        </div>

        {/* Upload Section */}
        <h3 className="text-gray-800 mt-10 font-medium">Upload Documents</h3>
        <p className="text-sm text-gray-500 -mt-1 mb-4">
          Please verify your identity to make changes to your bank information
        </p>

        <div className="border rounded-xl p-4 bg-white w-3xl">

          {/* Header */}
          <p className="text-sm font-medium text-gray-800 flex items-center gap-2">
            Cancel Cheque / Bank Passbook / Bank Statement*
          </p>
          <p className="text-[11px] text-gray-500 mt-1">(PDF max size 10MB)</p>

          {/* Upload Row */}
          <div className="mt-3 flex items-center gap-2 border rounded-lg px-3 py-2 bg-white">
            <input
              type="text"
              placeholder="Enter account/cheque number"
              className="flex-1 text-sm border-none outline-none text-gray-700"
              value={form.chequeNumber}
              onChange={(e) => handleChange("chequeNumber", e.target.value)}
            />

            <button className="text-xs px-3 py-2 rounded-lg border border-[#2E2E8F] text-[#2E2E8F] flex items-center gap-1">
              Digi Locker
            </button>

            <label className="cursor-pointer text-xs px-4 py-2 rounded-lg bg-[#2E2E8F] text-white flex items-center gap-2">
              Upload
              <Upload size={14} />
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file}</p>}

          {/* Uploaded File Chip */}
          {uploadedFile && (
            <div className="mt-3 inline-flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg">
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
        <div className="flex gap-4 mt-10">
          <button
            className="bg-gray-100 text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-200"
            onClick={() => router.push("/agent-profile")}
          >
            Cancel
          </button>

          <button
            className="bg-[#2E2E8F] text-white px-8 py-2 rounded-lg hover:bg-[#25257a]"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>

      </div>
    </div>
  );
}

/* -------------------- Reusable Components -------------------- */

function Input({ label, placeholder, value, onChange }) {
  return (
    <div>
      <label className="text-sm text-gray-700">{label}</label>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700"
      />
    </div>
  );
}

function Select({ label, options, value, onChange }) {
  return (
    <div>
      <label className="text-sm text-gray-700">{label}</label>
      <select
        value={value}
        onChange={onChange}
        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700"
      >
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
