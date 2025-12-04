"use client";

import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGetProfileAgentQuery } from "../../redux/api/profileApi";

export default function KycVerificationPage() {
  const router = useRouter();
  const {
    data: profileData,
    isLoading,
    error,
    refetch,
  } = useGetProfileAgentQuery();

  const safe = (val, fallback = "—") =>
    val || val === 0 ? val : fallback;

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? "—" : d.toLocaleDateString();
  };

  const maskAadhaar = (aadhaar) => {
    if (!aadhaar) return "—";
    const digits = String(aadhaar).replace(/\D/g, "");
    if (digits.length < 4) return digits;
    if (digits.length < 12) return `XXXX-XXXX-${digits.slice(-4)}`;
    return `XXXX-XXXX-${digits.slice(-4)}`;
  };

  const maskAccount = (acct) => {
    if (!acct) return "—";
    const str = String(acct);
    if (str.length <= 4) return str;
    return `${"X".repeat(Math.max(0, str.length - 4))}${str.slice(-4)}`;
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-[#F8F9FB] min-h-screen mt-6">
        <p className="text-gray-600">Loading verification details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-[#F8F9FB] min-h-screen mt-6">
        <p className="text-red-500 mb-2">Failed to load verification details.</p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-[#2D1E63] text-white rounded-md text-sm"
        >
          Retry
        </button>
      </div>
    );
  }

  const {
    firstName,
    lastName,
    agentId,
    kycStatus,
    accountNumber,
    bankName,
    ifscCode,
    branchAddress,
    bankDocument,
    panNumber,
    aadhaarNumber,
    documents,
    createdAt,
    marksheetUrl,
    profilePhoto,
    user,
  } = profileData || {};

  const fullName = `${safe(firstName, "")} ${safe(lastName, "")}`.trim() || "—";
  const avatar =
    profilePhoto ||
    documents?.profilePhoto ||
    "/images/bank.png";
  const submittedDate = formatDate(createdAt);
  const agentCode = safe(agentId, "—");
  const bankDocPresent = Boolean(bankDocument);
  const marksheetPresent = Boolean(marksheetUrl);
  const panPresent = Boolean(panNumber || documents?.panCard);
  const aadhaarPresent = Boolean(aadhaarNumber || documents?.aadhaarCardFront);
  const supportEmail = user?.email || profileData?.email || "support@solisinsurify.com";
  const supportPhone = user?.mobile || profileData?.mobile || "—";

  // Check if all documents are present
  const allDocsPresent = panPresent && aadhaarPresent && marksheetPresent && bankDocPresent;

  const compositeStatus = (hasDocs) => {
    // If document is not present, show IN_PROGRESS
    if (!hasDocs) return "InProgress";

    const status = kycStatus || "SUBMITTED";
    // Map SUBMITTED to Verified for display
    if (status.toUpperCase() === "SUBMITTED") return "Verified";
    return status;
  };

  return (
    <div className="p-6 bg-[#F8F9FB] min-h-screen mt-6">

      {/* PAGE TITLE */}
      <h2 className="text-[20px] font-semibold text-[#1A1A1A] mt-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[22px] cursor-pointer"></span>
          KYC Verification
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/agent-profile")}
            className="text-[14px] text-[#2563EB] font-medium hover:underline"
          >
            Go to Home
          </button>
        </div>
      </h2>

      {/* ---------------- TOP UNIFIED CONTAINER ---------------- */}
      <div className="bg-white rounded-[16px] border border-[#E5E7EB] p-6">

        {/* TOP ROW */}
        <div className="flex justify-between items-center">

          {/* LEFT PROFILE */}
          <div className="flex items-center gap-4">
            <img
              src={avatar}
              alt="User"
              width={52}
              height={52}
              className="rounded-full border border-gray-300 object-cover w-[52px] h-[52px]"
            />

            <div>
              <p className="text-[16px] font-semibold text-[#1A1A1A]">
                {fullName}
              </p>
              <p className="text-[13px] text-[#6B7280]">
                Agent ({agentCode})
              </p>
            </div>
          </div>

          {/* RIGHT SUBMITTED DATE */}
          <div className="text-right">
            <p className="text-[12px] text-[#9CA3AF]">Submitted On</p>
            <p className="text-[14px] text-[#374151] font-medium">
              {submittedDate}
            </p>
          </div>
        </div>

        {/* CENTER SECTION — GIF + HEADING */}
        <div className="text-center mt-10 mb-5">
          {(kycStatus === "InProgress" || kycStatus === "In Progress" || !allDocsPresent) ? (
            <>
              <p className="text-[20px] font-semibold mt-3 text-black">
                KYC Verification is <span className="text-[#F97316]">In Progress</span>
              </p>
              <p className="text-[14px] text-[#6B7280] mt-2">
                Your documents are being reviewed by our team. This process typically takes 24-48 hours.
              </p>
              <div className="flex items-center justify-center gap-2 mt-4 bg-[#EAEBF4] rounded-lg text-[#000000] px-4 py-2 inline-flex">
                <svg className="w-5 h-5 text-[#1C1B1F ]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-[13px] text-[#000000] font-medium">
                  Estimated completion time: 24 hours
                </span>
              </div>
            </>
          ) : (
            <>
              <img
                src="/images/kycgif.gif"
                alt="KYC Completed"
                className="w-[120px] h-[110px] mx-auto"
              />
              <p className="text-[18px] text-[#16A34A] font-semibold mt-3">
                {kycStatus && kycStatus.toUpperCase() === "SUBMITTED" ? "KYC Verification VERIFIED" :
                 kycStatus ? `KYC Verification ${kycStatus}` : "KYC Verification VERIFIED"}
              </p>
            </>
          )}
        </div>
      </div>

      {/* ---------------- DOCUMENT CARDS (FIRST ROW) ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        
        <DocumentCard
          icon="/images/pan.png"
          title="PAN Card"
          status={compositeStatus(panPresent)}
          number={safe(panNumber)}
          submittedOn={submittedDate}
        />

        <DocumentCard
          icon="/images/adhar.png"
          title="Aadhaar Card"
          status={compositeStatus(aadhaarPresent)}
          number={maskAadhaar(aadhaarNumber)}
          submittedOn={submittedDate}
        />

        <DocumentCard
          icon="/images/marksheet.png"
          title="Marksheet"
          status={compositeStatus(marksheetPresent)}
          registration={marksheetPresent ? "Uploaded" : "Not uploaded"}
          submittedOn={marksheetPresent ? submittedDate : "10-Apr-2025"}
        />

      </div>

      {/* ---------------- DOCUMENT CARDS (SECOND ROW) ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

        <DocumentCard
          icon="/images/bank.png"
          title="Bank Details"
          status={compositeStatus(bankDocPresent)}
          fieldLabel1="Bank"
          fieldValue1={safe(bankName)}
          fieldLabel2="Account/Cheque Number"
          fieldValue2={maskAccount(accountNumber)}
          submittedOn={bankDocPresent ? submittedDate : "—"}
        />

        {/* <DocumentCard
          icon="/images/documents.png"
          title="Other Documents"
          status={compositeStatus(documents?.profilePhoto)}
          fieldLabel1="Profile Photo"
          fieldValue1={documents?.profilePhoto ? "Uploaded" : "Not uploaded"}
          submittedOn={submittedDate}
        /> */}

      </div>

      {/* ---------------- BOTTOM BOXES ---------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

        {/* ---------------- VERIFICATION PROCESS ---------------- */}
        <div className="bg-white border border-[#E5E7EB] rounded-[16px] p-6">
          <h3 className="text-[16px] font-semibold text-[#1A1A1A] mb-6">
            Verification Process
          </h3>

          <ProcessItem
            title="Documents Submission"
            text="All required documents have been submitted"
          />

          <ProcessItem
            title="Verification In Progress"
            text="Your documents are being verified"
          />

          <ProcessItem
            title="Final Approval"
            text="KYC verification completion"
          />
        </div>

        {/* ---------------- CUSTOMER SUPPORT ---------------- */}
        <div className="bg-white border border-[#E5E7EB] rounded-[16px] p-6">
          <h3 className="text-[16px] font-semibold text-[#1A1A1A] mb-4">
            Customer Support
          </h3>

          <p className="text-[14px] text-[#6B7280] mb-1">
            Need help? Contact our support team at
          </p>

          <p className="text-[14px] text-[#2563EB] font-medium">
      support@solisinsurify.com or +91 98989476000
          </p>

          <button className="w-full border border-[#2E3A91] text-[#2E3A91] py-2.5 rounded-lg text-[14px] font-medium hover:bg-blue-50 transition mt-4">
            Contact Support
          </button>
        </div>

      </div>


    </div>
  );
}

/* ---------------- DOCUMENT CARD COMPONENT ---------------- */

function DocumentCard({
  icon,
  title,
  status,
  number,
  registration,
  verifiedOn,
  submittedOn,
  fieldLabel1,
  fieldValue1,
  fieldLabel2,
  fieldValue2,
}) {
  // Determine badge color based on status
  const getStatusStyle = (status) => {
    const statusUpper = status?.toUpperCase() || "";

    if (statusUpper === "VERIFIED" || statusUpper === "VERIFIED" || statusUpper === "APPROVED") {
      return "bg-[#D1FAE5] text-[#059669]"; // Green
    } else if (statusUpper === "IN_PROGRESS" || statusUpper === "IN PROGRESS" || statusUpper === "INPROGRESS") {
      return "bg-[#FFEFE7] text-[#F26422]"; // Orange
    } else if (statusUpper === "REJECTED" || statusUpper === "FAILED") {
      return "bg-[#FEE2E2] text-[#DC2626]"; // Red
    } else if (statusUpper === "PENDING") {
      return "bg-[#FEF3C7] text-[#CA8A04]"; // Yellow
    }
    return "bg-[#D1FAE5] text-[#059669]"; // Default green
  };

  return (
    <div className="bg-white border rounded-[16px] p-5 shadow-sm">

      {/* HEADER: ICON + TITLE + STATUS */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <img src={icon} alt="doc-icon" className="w-6 h-6" />
          <p className="text-[14px] font-semibold text-[#1A1A1A]">
            {title}
          </p>
        </div>

        <span className={`px-3 py-[2px] text-[12px] rounded-lg font-medium ${getStatusStyle(status)}`}>
          {status}
        </span>
      </div>

      {/* FIELDS */}
      {number && (
        <FieldRow label="Number" value={number} />
      )}

      {registration && (
        <FieldRow label="Registration No." value={registration} />
      )}

      {fieldLabel1 && (
        <FieldRow label={fieldLabel1} value={fieldValue1} />
      )}

      {fieldLabel2 && (
        <FieldRow label={fieldLabel2} value={fieldValue2} />
      )}

      {verifiedOn && (
        <FieldRow label="Verified On" value={verifiedOn} />
      )}

      {submittedOn && !verifiedOn && (
        <FieldRow
          label={
            status?.toUpperCase() === "VERIFIED" || status?.toUpperCase() === "APPROVED" || status?.toUpperCase() === "REJECTED"
              ? "Verified On"
              : "Submitted On"
          }
          value={submittedOn}
        />
      )}
    </div>
  );
}

/* ---------------- FIELD ROW ---------------- */

function FieldRow({ label, value }) {
  return (
    <div className="text-[14px] text-[#6B7280] mb-3 flex justify-between">
      <span>{label}:</span>
      <span className="text-[#1A1A1A] text-[13px] font-medium">{value}</span>
    </div>
  );
}

/* ---------------- PROCESS ITEM ---------------- */

function ProcessItem({ title, text }) {
  return (
    <div className="flex gap-3 items-start mb-5">
      <CheckCircle className="text-[#22C55E]" size={22} />
      <div>
        <p className="text-[14px] text-[#1A1A1A] font-medium">{title}</p>
        <p className="text-[13px] text-[#6B7280]">{text}</p>
      </div>
    </div>
  );
}
