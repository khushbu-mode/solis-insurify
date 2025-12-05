"use client";
import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useRouter } from "next/navigation";
import {
  useSubmitBankDetailsMutation,
  useUpdateBankDetailsMutation,
  useGetBankDetailsQuery,
} from "../../redux/api/agentApi";
import { useGetProfileAgentQuery } from "../../redux/api/profileApi";

export default function BankDetailsPage() {
  const router = useRouter();
  const { data: bankData, refetch: refetchBankData } = useGetBankDetailsQuery();
  const { data: profileData, refetch: refetchProfileData } = useGetProfileAgentQuery();
  const [submitBank, { isLoading: isSubmitting }] = useSubmitBankDetailsMutation();
  const [updateBank, { isLoading: isUpdating }] = useUpdateBankDetailsMutation();
  const existingBankDoc = bankData?.bankDocument || profileData?.bankDocument;
  const hasExistingDoc = Boolean(existingBankDoc);

  // Check if we're in edit mode (query parameter)
  const [isEditMode, setIsEditMode] = useState(false);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setIsEditMode(params.get('edit') === 'true');
    }
  }, []);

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
  const [uploadedFile, setUploadedFile] = useState(null); // File object
  const [uploadedFileName, setUploadedFileName] = useState(null);

  useEffect(() => {
    const source = bankData || profileData;
    if (!source) return;
    setForm({
      holderName: source.accountHolderName || "",
      bank: source.bankName || "",
      accountNumber: source.accountNumber || "",
      reAccountNumber: source.accountNumber || "",
      ifsc: source.ifscCode || "",
      city: source.branchAddress || "",
      chequeNumber: source.accountNumber || "",
    });
    if (existingBankDoc) {
      setUploadedFileName(existingBankDoc.split("/").pop() || "Existing document");
    }
  }, [bankData, profileData, existingBankDoc]);

  // HANDLE INPUT CHANGE
  const handleChange = (name, value) => {
    // Real-time validation to prevent invalid input
    switch (name) {
      case "holderName":
        // Only allow alphabets and spaces
        if (value === "" || /^[a-zA-Z\s]*$/.test(value)) {
          setForm((prev) => ({ ...prev, [name]: value }));
        }
        break;

      case "accountNumber":
        // Only allow digits, max 18 characters
        if (value === "" || (/^\d*$/.test(value) && value.length <= 18)) {
          setForm((prev) => ({ ...prev, [name]: value, reAccountNumber: value }));
        }
        break;

      case "reAccountNumber":
        // Only allow digits, max 18 characters
        if (value === "" || (/^\d*$/.test(value) && value.length <= 18)) {
          setForm((prev) => ({ ...prev, [name]: value }));
        }
        break;

      case "ifsc":
        // Convert to uppercase and allow only alphanumeric, max 11 characters
        const ifscValue = value.toUpperCase();
        if (value === "" || (/^[A-Z0-9]*$/.test(ifscValue) && ifscValue.length <= 11)) {
          setForm((prev) => ({ ...prev, [name]: ifscValue }));
        }
        break;

      case "chequeNumber":
        // Only allow digits (integers only)
        if (value === "" || /^\d*$/.test(value)) {
          setForm((prev) => ({ ...prev, [name]: value }));
          // Real-time validation for length
          if (value.length > 0 && (value.length < 8 || value.length > 18)) {
            setErrors((prev) => ({ ...prev, chequeNumber: "Should be between 8 to 18 digits." }));
          } else {
            setErrors((prev) => ({ ...prev, chequeNumber: "" }));
          }
        }
        return; // Return early to prevent clearing errors

      default:
        setForm((prev) => ({ ...prev, [name]: value }));
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error
  };

  // FILE UPLOAD
  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      // ❌ removed PDF restriction
      // ❌ removed 10 MB validation

      setUploadedFile(file);
      setUploadedFileName(file.name);
      setErrors((prev) => ({ ...prev, file: "" })); // clear error
    }
  };
  const removeFile = () => {
    setUploadedFile(null);
    setUploadedFileName(null);
  };

  // VALIDATION FUNCTION
  const validateForm = () => {
    let newErrors = {};

    // Account Holder Name validation - only alphabets and spaces
    if (!form.holderName.trim()) {
      newErrors.holderName = "Account Holder Name is required.";
    } else if (!/^[a-zA-Z\s]+$/.test(form.holderName)) {
      newErrors.holderName = "Account Holder Name should contain only alphabets.";
    } else if (form.holderName.trim().length < 3) {
      newErrors.holderName = "Account Holder Name should be at least 3 characters long.";
    }

    // Bank selection validation
    if (!form.bank) {
      newErrors.bank = "Please select a bank.";
    }

    // Account Number validation - only numbers, 8-18 digits
    if (!form.accountNumber.trim()) {
      newErrors.accountNumber = "Account Number is required.";
    } else if (!/^\d+$/.test(form.accountNumber)) {
      newErrors.accountNumber = "Account Number should contain only digits.";
    } else if (form.accountNumber.length < 8 || form.accountNumber.length > 18) {
      newErrors.accountNumber = "Account Number should be between 8 to 18 digits.";
    }

    // Re-type Account Number validation
    if (!form.reAccountNumber.trim()) {
      newErrors.reAccountNumber = "Please re-enter account number.";
    } else if (form.accountNumber && form.reAccountNumber && form.accountNumber !== form.reAccountNumber) {
      newErrors.reAccountNumber = "Account numbers do not match.";
    }

    // IFSC Code validation - format: 4 letters + 0 + 6 alphanumeric (e.g., SBIN0001234)
    if (!form.ifsc.trim()) {
      newErrors.ifsc = "IFSC Code is required.";
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(form.ifsc.toUpperCase())) {
      newErrors.ifsc = "IFSC Code should be 11 characters (e.g., SBIN0001234).";
    }

    // City/Branch Address validation - alphanumeric and special characters allowed
    if (!form.city.trim()) {
      newErrors.city = "Branch Address is required.";
    } else if (form.city.trim().length < 3) {
      newErrors.city = "Branch Address should be at least 3 characters long.";
    }

    // Cheque/Account Number validation for document - only numbers, 8-18 digits
    if (form.chequeNumber.trim()) {
      if (!/^\d+$/.test(form.chequeNumber)) {
        newErrors.chequeNumber = "Should contain only digits.";
      } else if (form.chequeNumber.length < 8 || form.chequeNumber.length > 18) {
        newErrors.chequeNumber = "Should be between 8 to 18 digits.";
      }
    }

    // File upload validation
    if (!uploadedFile && !hasExistingDoc) {
      newErrors.file = "Document upload is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT FORM
  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const fd = new FormData();
      fd.append("accountHolderName", form.holderName);
      fd.append("bankName", form.bank);
      fd.append("accountNumber", form.accountNumber);
      fd.append("ifscCode", form.ifsc);
      fd.append("branchAddress", form.city);
      if (uploadedFile) {
        fd.append("bankDocument", uploadedFile);
      }

      const hasExistingBankRecord =
        bankData?.bankName ||
        bankData?.accountNumber ||
        profileData?.bankName ||
        profileData?.accountNumber;

      if (hasExistingBankRecord) {
        await updateBank(fd).unwrap();
      } else {
        await submitBank(fd).unwrap();
      }

      // Refetch the data to get the latest updated information
      await Promise.all([refetchBankData(), refetchProfileData()]);

      router.push("/agent-profile");
    } catch (err) {
      console.error("Bank details submission failed", err);
      setErrors((prev) => ({ ...prev, submit: "Failed to submit bank details" }));
    }
  };

  return (
    <div className="max-w-8xl mx-auto px-6 py-10 mt-4">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-3 flex items-center gap-2">
        <Link
          href="/agent-profile"
          className="flex items-center gap-2 font-bold text-gray-800 hover:text-gray-600"
        >
          {/* Bold Back Arrow */}
          <span className="text-lg ">&larr;</span>
          Agent Profile
        </Link>
        <span className="text-gray-800 font-medium">/ Add Bank Details</span>
      </p>


      {/* Main Card */}
      <div className="bg-white shadow rounded-xl p-7">

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800">Bank Details</h2>
        <p className="text-gray-500 text-sm mt-1">
          {isEditMode
            ? "Please verify your identity to make changes to your bank information"
            : "Submitting correct bank details is important before carrying out any transactions on the platform."}
        </p>

        {/* Current Bank Details Section - Only in Edit Mode */}
        {isEditMode && (profileData?.bankName || bankData?.bankName) && (
          <div className="mt-6 mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-700">Current Bank Details</h3>
              {/* <span className="text-xs text-gray-500">
                Last Modified: {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
              </span> */}
            </div>

            {/* Bank Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Bank 1 */}
              <div className="border border-gray-200 rounded-lg p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {profileData?.bankName || bankData?.bankName || 'N/A'}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    Account ending in XXXXX{(profileData?.accountNumber || bankData?.accountNumber || '0000').slice(-4)}
                  </p>
                </div>
              </div>

              {/* Add more bank cards if needed */}
              {/* <div className="border border-gray-200 rounded-lg p-4 flex items-center gap-3 opacity-50">
                <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">ICICI Bank</p>
                  <p className="text-xs text-gray-500">Account ending in XXXXX6298</p>
                </div> */}
              {/* </div> */}

              {/* <div className="border border-gray-200 rounded-lg p-4 flex items-center gap-3 opacity-50">
                <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">HDFC Bank</p>
                  <p className="text-xs text-gray-500">Account ending in XXXXX6298</p>
                </div>
              </div> */}
            </div>
          </div>
        )}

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
              options={[
                "State Bank of India",
                "Bank of Baroda",
                "Bank of India",
                "Bank of Maharashtra",
                "Canara Bank",
                "Central Bank of India",
                "Indian Overseas Bank",
                "Indian Bank",
                "Punjab National Bank",
                "Union Bank of India",
                "Punjab & Sind Bank",
                "UCO Bank",
                "Axis Bank Limited",
                "Bandhan Bank Limited",
                "CSB Bank Limited",
                "City Union Bank Limited",
                "DCB Bank Limited",
                "Dhanlaxmi Bank Limited",
                "Federal Bank Limited",
                "HDFC Bank Limited",
                "ICICI Bank Limited",
                "IndusInd Bank Limited",
                "IDFC FIRST Bank Limited",
                "Jammu & Kashmir Bank Limited",
                "Karnataka Bank Limited",
                "Karur Vysya Bank Limited",
                "Kotak Mahindra Bank Limited",
                "Nainital Bank Limited",
                "RBL Bank Limited",
                "South Indian Bank Limited",
                "Tamilnad Mercantile Bank Limited",
                "YES Bank Limited",
                "IDBI Bank Limited",
                "Coastal Local Area Bank Ltd.",
                "Krishna Bhima Samruddhi Local Area Bank Limited",
                "AU Small Finance Bank Limited",
                "Capital Small Finance Bank Limited",
                "Equitas Small Finance Bank Limited",
                "ESAF Small Finance Bank Limited",
                "Suryoday Small Finance Bank Limited",
                "Ujjivan Small Finance Bank Limited",
                "Utkarsh Small Finance Bank Limited",
                "Jana Small Finance Bank Limited",
                "Shivalik Small Finance Bank Limited",
                "Unity Small Finance Bank Limited",
                "Airtel Payments Bank Limited",
                "India Post Payments Bank Limited",
                "Fino Payments Bank Limited",
                "Paytm Payments Bank Limited",
                "Jio Payments Bank Limited",
                "NSDL Payments Bank Limited",
                "AB Bank PLC",
                "American Express Banking Corporation",
                "Australia and New Zealand Banking Group Limited",
                "Bank of America",
                "Bank of Bahrain and Kuwait B.S.C.",
                "Bank of Ceylon",
                "Bank of Nova Scotia",
                "Bank of China Limited",
                "Barclays Bank Plc.",
                "BNP Paribas",
                "Citibank N.A.",
                "Cooperatieve Rabobank U.A.",
                "Credit Agricole Corporate and Investment Bank",
                "CTBC Bank Co., Limited",
                "DBS Bank India Limited",
                "Deutsche Bank A.G.",
                "Doha Bank Q.P.S.C",
                "Emirates NBD Bank P.J.S.C",
                "First Abu Dhabi Bank PJSC",
                "FirstRand Bank Limited",
                "Hong Kong and Shanghai Banking Corporation Limited",
                "Industrial and Commercial Bank of China Limited",
                "Industrial Bank of Korea",
                "J.P. Morgan Chase Bank N.A.",
                "JSC VTB Bank",
                "KEB Hana Bank",
                "Kookmin Bank",
                "Mashreqbank P.S.C",
                "Mizuho Bank Ltd.",
                "MUFG Bank, Ltd.",
                "NatWest Markets plc",
                "NongHyup Bank",
                "PT Bank Maybank Indonesia TBK",
                "Qatar National Bank (Q.P.S.C)",
                "SBM Bank (India) limited",
                "Sberbank",
                "Shinhan Bank",
                "Societe Generale",
                "Sonali Bank PLC",
                "Standard Chartered Bank",
                "Sumitomo Mitsui Banking Corporation",
              ]}
              value={form.bank}
              onChange={(e) => handleChange("bank", e.target.value)}
            />
            {errors.bank && <p className="text-red-500 text-xs">{errors.bank}</p>}
          </div>

          {/* ACCOUNT NUMBER */}
          <div className="md:col-span-2">
            <Input
              label="Account Number*"
              placeholder="Enter account number (8-18 digits)"
              value={form.accountNumber}
              onChange={(e) => handleChange("accountNumber", e.target.value)}
              maxLength={18}
            />
            {errors.accountNumber && <p className="text-red-500 text-xs mt-1">{errors.accountNumber}</p>}
            {!errors.accountNumber && form.accountNumber && (
              <p className="text-gray-500 text-xs mt-1">{form.accountNumber.length}/18 digits</p>
            )}
          </div>

          {/* RE-TYPE ACCOUNT NUMBER */}
          <div className="md:col-span-2">
            <Input
              label="Re-Type Account Number*"
              placeholder="Re-enter account number"
              value={form.reAccountNumber}
              onChange={(e) => handleChange("reAccountNumber", e.target.value)}
              maxLength={18}
            />
            {errors.reAccountNumber && <p className="text-red-500 text-xs">{errors.reAccountNumber}</p>}
          </div>

          {/* IFSC */}
          <div className="md:col-span-2">
            <Input
              label="IFSC Code*"
              placeholder="eg: SBIN0058662 (11 characters)"
              value={form.ifsc}
              onChange={(e) => handleChange("ifsc", e.target.value)}
              maxLength={11}
            />
            {errors.ifsc && <p className="text-red-500 text-xs">{errors.ifsc}</p>}
            {!errors.ifsc && form.ifsc && (
              <p className="text-gray-500 text-xs mt-1">{form.ifsc.length}/11 characters</p>
            )}
          </div>

          {/* CITY */}
          <div className="md:col-span-2">
            <Input
              label="Branch Address*"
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

          {existingBankDoc && (
            <p className="text-xs text-blue-700 mt-2">
              <a href={existingBankDoc} target="_blank" rel="noreferrer" className="underline">
                View existing document
              </a>
            </p>
          )}

          {/* Upload Row */}
          <div className="mt-3">
            <div className="flex items-center gap-2 border rounded-lg px-3 py-2 bg-white">
              <input
                type="text"
                placeholder="Enter account/cheque number "
                className="flex-1 text-sm border-none outline-none text-gray-700"
                value={form.chequeNumber}
                onChange={(e) => handleChange("chequeNumber", e.target.value)}
                maxLength={18}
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

            {/* Validation messages and character count */}
            {errors.chequeNumber && <p className="text-red-500 text-xs mt-1">{errors.chequeNumber}</p>}
            {!errors.chequeNumber && form.chequeNumber && (
              <p className="text-gray-500 text-xs mt-1">{form.chequeNumber.length}/18 digits</p>
            )}
          </div>

          {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file}</p>}

          {/* Uploaded File Chip */}
          {(uploadedFile || uploadedFileName) && (
            <div className="mt-3 inline-flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg">
              <span className="text-sm text-gray-700">{uploadedFileName}</span>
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
            disabled={isSubmitting || isUpdating}
          >
            {isSubmitting || isUpdating ? "Submitting..." : "Submit"}
          </button>
        </div>

      </div>
    </div>
  );
}

/* -------------------- Reusable Components -------------------- */

function Input({ label, placeholder, value, onChange, maxLength }) {
  return (
    <div>
      <label className="text-sm text-gray-700">{label}</label>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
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
        className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      >
        <option value="">-- Select Bank --</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
