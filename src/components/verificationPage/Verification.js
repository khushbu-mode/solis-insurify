"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
export default function KycVerificationPage() {
    const router = useRouter();
  return (
    <div className="p-6 bg-[#F8F9FB] min-h-screen mt-6">

      {/* PAGE TITLE */}
 <h2 className="text-[20px] font-semibold text-[#1A1A1A] mt-4 mb-6 flex items-center justify-between">

  {/* LEFT SIDE – TITLE */}
  <div className="flex items-center gap-2">
    <span className="text-[22px] cursor-pointer"></span>
    KYC Verification
  </div>

  {/* RIGHT SIDE – BUTTONS */}
  <div className="flex items-center gap-4">

    {/* Go To Home */}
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
            <Image
              src="/images/bank.png"
              alt="User"
              width={52}
              height={52}
              className="rounded-full border border-gray-300"
            />

            <div>
              <p className="text-[16px] font-semibold text-[#1A1A1A]">
                John Doe
              </p>
              <p className="text-[13px] text-[#6B7280]">
                Agent (DP - 3421061)
              </p>
            </div>
          </div>

          {/* RIGHT SUBMITTED DATE */}
          <div className="text-right">
            <p className="text-[12px] text-[#9CA3AF]">Submitted On</p>
            <p className="text-[14px] text-[#374151] font-medium">
              09-Apr-2025
            </p>
          </div>
        </div>

        {/* CENTER SECTION — GIF + HEADING */}
        <div className="text-center mt-10 mb-5">
          <img
            src="/images/kycgif.gif"
            alt="KYC Completed"
            className="w-[120px] h-[110px] mx-auto"
          />
          <p className="text-[18px] text-[#16A34A] font-semibold mt-3">
            KYC Verification Completed
          </p>
        </div>
      </div>

      {/* ---------------- DOCUMENT CARDS (FIRST ROW) ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        
        <DocumentCard
          icon="/images/pan.png"
          title="PAN Card"
          status="Verified"
          number="BSWPS838AQ"
          verifiedOn="10-Apr-2025"
        />

        <DocumentCard
          icon="/images/adhar.png"
          title="Aadhaar Card"
          status="Verified"
          number="XXXX-XXXX-1254"
          submittedOn="10-Apr-2025"
        />

        <DocumentCard
          icon="/images/marksheet.png"
          title="Marksheet"
          status="Verified"
          registration="5013481"
          submittedOn="10-Apr-2025"
        />

      </div>

      {/* ---------------- DOCUMENT CARDS (SECOND ROW) ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

        <DocumentCard
          icon="/images/bank.png"
          title="Bank Details"
          status="Verified"
          fieldLabel1="Account/Cheque Number"
          fieldValue1="20022766298"
          verifiedOn="10-Apr-2025"
        />

        <DocumentCard
          icon="/images/documents.png"
          title="Other Documents"
          status="Verified"
          fieldLabel1="Driver License"
          fieldValue1="AED5013481CHD"
          submittedOn="10-Apr-2025"
        />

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
  fieldValue1
}) {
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

        <span className="px-3 py-[2px] text-[14px] bg-[#C8FACC] text-[#0F9D36] rounded-lg font-medium">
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

      {verifiedOn && (
        <FieldRow label="Verified On" value={verifiedOn} />
      )}

      {submittedOn && (
        <FieldRow label="Submitted On" value={submittedOn} />
      )}
    </div>
  );
}

/* ---------------- FIELD ROW ---------------- */

function FieldRow({ label, value }) {
  return (
    <div className="text-[16px] text-[#6B7280] mb-3 flex justify-between">
      <span>{label}:</span>
      <span className="text-[#1A1A1A] font-medium">{value}</span>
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
