"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function KycVerificationPage() {
  return (
    <div className="p-6">

      {/* Back + Title */}
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        KYC Verification
      </h2>

      {/* Top Profile Box */}
      <div className="bg-white rounded-xl shadow-sm p-6 flex justify-between items-center border">
        <div className="flex items-center gap-4">
          <Image
            src="/images/profile-avatar.png"
            width={50}
            height={50}
            alt="User"
            className="rounded-full"
          />

          <div>
            <h3 className="text-lg font-semibold text-gray-800">John Doe</h3>
            <p className="text-sm text-gray-500">Agent (DP - 3421061)</p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-400">Submitted On</p>
          <p className="text-sm font-medium text-gray-700">09-Apr-2025</p>
        </div>
      </div>

      {/* VERIFICATION COMPLETED */}
      <div className="text-center mt-10 mb-6">
        <Image
          src="/images/kyc-done.png"
          width={100}
          height={100}
          alt="Success"
          className="mx-auto"
        />
        <p className="text-green-600 font-semibold text-lg mt-3">
          KYC Verification Completed
        </p>
      </div>

      {/* DOCUMENT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

        <DocumentCard
          title="PAN Card"
          status="Verified"
          number="BSWPS838AQ"
          verifiedOn="10-Apr-2025"
        />

        <DocumentCard
          title="Aadhaar Card"
          status="Verified"
          number="XXXX-XXXX-1254"
          submittedOn="10-Apr-2025"
        />

        <DocumentCard
          title="Marksheet"
          status="Verified"
          registration="5013481"
          submittedOn="10-Apr-2025"
        />

      </div>

      {/* SECOND ROW DOCUMENT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <DocumentCard
          title="Bank Details"
          status="Verified"
          number="XXXXXX2693"
          verifiedOn="10-Apr-2025"
        />
      </div>

      {/* BOTTOM SECTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">

        {/* VERIFICATION PROCESS */}
        <div className="bg-white border rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 text-md mb-4">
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

        {/* CUSTOMER SUPPORT */}
        <div className="bg-white border rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 text-md mb-2">
            Customer Support
          </h3>

          <p className="text-sm text-gray-500 mb-3">
            Need help? Contact our support team at
          </p>

          <p className="text-sm text-blue-600 font-medium">
            support@solisinsurify.com
          </p>

          <p className="text-sm text-blue-600 font-medium mb-4">
            +91 98989476000
          </p>

          <button className="border px-5 py-2 rounded-lg text-sm text-blue-600 hover:bg-blue-50">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function DocumentCard({
  title,
  status,
  number,
  verifiedOn,
  submittedOn,
  registration,
}) {
  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <p className="font-semibold text-gray-800 text-sm">{title}</p>

        <span className="px-3 py-1 bg-green-100 text-green-600 rounded-lg text-xs">
          {status}
        </span>
      </div>

      {/* Details */}
      {number && (
        <p className="text-sm text-gray-500 mb-1">
          Number <span className="text-gray-800 ml-1">{number}</span>
        </p>
      )}

      {registration && (
        <p className="text-sm text-gray-500 mb-1">
          Registration No.{" "}
          <span className="text-gray-800 ml-1">{registration}</span>
        </p>
      )}

      {verifiedOn && (
        <p className="text-sm text-gray-500">
          Verified On{" "}
          <span className="text-gray-800 ml-1">{verifiedOn}</span>
        </p>
      )}

      {submittedOn && (
        <p className="text-sm text-gray-500">
          Submitted On{" "}
          <span className="text-gray-800 ml-1">{submittedOn}</span>
        </p>
      )}
    </div>
  );
}

function ProcessItem({ title, text }) {
  return (
    <div className="flex gap-3 items-start mb-4">
      <CheckCircle className="text-green-600" size={20} />
      <div>
        <p className="font-medium text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">{text}</p>
      </div>
    </div>
  );
}
