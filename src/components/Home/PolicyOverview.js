"use client";

import { BsDownload } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { FiEye } from "react-icons/fi";
import Image from 'next/image';
import kycIcon from "../../../public/icons/kycIcon.svg"
import policyIcon from "../../../public/icons/policyIcon.svg"
import { faChevronDown, faBell, faArrowLeft, faShare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Header from "../../components/layouts/Header"



// Dummy data
const policyData = {
  provider: "SBI Life Insurance",
  providerLogo: "SBI",
  status: "Active",
  policyNumber: "LIP-78554-A",
  policyType: "Standard",
  issueDate: "20-06-2024",
  expiryDate: "20-06-2050",
  premiumAmount: "₹ 1,200",
  deathCover: "₹ 10 Lacs",
  ptd: "₹ 5 Lacs",
  ppd: "₹ 3 Lacs",
  coverageType: "Individual",
  cashlessHospital: "Available",
  amountCoveredByRider: "₹ 10,000",
  addOns: "Medical Expenses Reimbursement,  Ambulance   \n Charges, Air Ambulance Cover"
};

const paymentHistory = [
  { date: "15 May 2025", amount: "₹ 1,000/yr", method: "___ ___ ___ ", status: "Pending" },
  { date: "15 Apr 2024", amount: "₹ 1,000/yr", method: "Credit Card (Visa  \n**********9876", status: "Paid" },
  { date: "15 Apr 2023", amount: "₹ 1,000/yr", method: "Credit Card (Visa  \n**********9876", status: "Paid" },
  { date: "15 Apr 2022", amount: "₹ 1,000/yr", method: "Credit Card (Visa  \n**********9876", status: "Paid" },
  { date: "15 Apr 2021", amount: "₹ 8,960/yr", method: "Credit Card (Visa  \n**********9876", status: "Paid" }
];

const coverageDetails = [
  { item: "Accidental Death", amount: "₹ 10 Lacs", notes: "100% of sum insured" },
  { item: "Permanent Total Disability (PTD)", amount: "₹ 3 Lacs", notes: "100% payout" },
  { item: "Permanent Partial Disability (PPD)", amount: "₹ 5 Lacs", notes: "Up to 100 weeks (varies)" },
  { item: "Accidental Hospitalization Cover", amount: "₹ 2.5 Lacs", notes: "Room rent, treatment, ICU" },
  { item: "Medical Expenses Reimbursement", amount: "₹ 15,000", notes: "Post-accident medical expenses" }
];

const claimHistory = [
  { id: "HL12N04563", date: "15 Apr 2023", amount: "₹ 1,20,000", status: "Settled" },
  { id: "HL12N04556", date: "15 Apr 2022", amount: "₹ 75,000", status: "Settled" },
  { id: "HL12N04542", date: "15 Apr 2021", amount: "₹ 90,000", status: "Settled" },
  { id: "HL12N04536", date: "15 Apr 2020", amount: "₹ 1,75,000", status: "Settled" },
  { id: "HL12N04528", date: "15 Apr 2023", amount: "₹ 2,25,000", status: "Settled" }
];

const customerInfo = {
  name: "Rajesh Kumar Sangwan",
  kycVerified: true,
  phone: "+91-999 888 6565",
  email: "rajeshkumar@gmail.com",
  occupation: "Business",
  dob: "23-May-1981",
  address: "round Floor, Plot No 127, \nSector 44, Gurugram, \nHaryana 122003",
  nominee: {
    name: "Rajat Sangwan",
    relation: "Brother",
    dob: "27-feb-2008"
  }
};

const documents = [
  { name: "Policy Document", uploadDate: "10/01/25", icon: policyIcon },
  { name: "Shared Quotes", uploadDate: "10/01/25", icon: policyIcon },
  { name: "KYC Documents (4)", uploadDate: "10/01/25", icon: kycIcon, hasDropdown: true },
  { name: "GST Certificate", uploadDate: "10/01/25", icon: policyIcon },
  { name: "Mail Communications", uploadDate: "10/01/25", icon: policyIcon },
  { name: "Employee Details", uploadDate: "10/01/25", icon: policyIcon }
];

const agentInfo = {
  name: "Dileep Sachdeva",
  id: "AG-45678",
  phone: "+91-999 888 6565",
  email: "rajeshkumar@gmail.com",
  dob: "23-May-1981",
  address: "round Floor, Plot No 127, \nSector 44, Gurugram, \nHaryana 122003"
};

export default function PolicyOverview() {
  const router = useRouter();

  return (
    <div className="bg-gray-50 font-sans">
        {/* 🔹 Call your custom header here */}
      <Header />
      {/* Policy Overview Header Section */}
      <div className="">
        <div className="w-[80%] mx-auto px-6 py-4 border-b border-[#CCCCCC]">
          <div className="flex items-center justify-between ">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-gray-700" />
              </button>
              <h1 className="font-medium text-[24px] text-gray-900">Policy Overview</h1>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#3D52D5] text-white rounded-lg text-sm font-medium hover:bg-[#2d42c5] transition">
                <BsDownload size={16} />
                Download Policy
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-[#2D3691] text-[#2D3691] rounded-lg text-sm font-medium hover:bg-gray-50 transition">
                 <Image
        src="/icons/shareIcon.svg"
        alt="Share Icon"
        width={9}
        height={5}
        className="object-contain"
      />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-[80%] mx-auto p-6">
        {/* Main Content - 3 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

 
        {/* Left Section - Policy Details */}
        <div className="lg:col-span-2 space-y-6">

          {/* Insurance Provider Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
       <div className="pb-4 mb-4 border-b border-[#E6E6E6]">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
      <Image
        src="/icons/sbiIcon.svg"
        alt="SBI Life"
        width={90}
        height={50}
        className="object-contain"
      />

      <div className="leading-tight">
        <p className="text-gray-500 text-[12px]">Insurance Provider</p>
        <p className="text-base font-medium text-[20px] text-gray-900 ">{policyData.provider}</p>
      </div>
    </div>

    <span className="px-3 py-1 bg-[#00A619] text-white text-xs font-medium rounded-full">
      {policyData.status}
    </span>
  </div>
</div>


            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">Policy Number</p>
                <p className="text-sm  font-normal text-[#4D4D4D] ">{policyData.policyNumber}</p>
              </div>
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">Policy Type</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.policyType}</p>
              </div>
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">Issue Date</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.issueDate}</p>
              </div>
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">Expiry Date</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.expiryDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">Premium Amount</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.premiumAmount}</p>
              </div>
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">Death Cover</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.deathCover}</p>
              </div>
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">PTD</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.ptd}</p>
              </div>
              <div>
                <p className="text-[16px]  mb-0 font-medium text-[#1A1A1A]">PPD</p>
                <p className="text-sm  text-[#4D4D4D] font-regular">{policyData.ppd}</p>
              </div>
            </div>

   <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-4">
  <div>
    <p className="text-[16px] mb-1 font-medium text-[#1A1A1A]">
      Coverage Type
    </p>
    <p className="text-sm text-[#4D4D4D] font-normal">
      {policyData.coverageType}
    </p>
  </div>

  <div>
    <p className="text-[16px] mb-1 font-medium text-[#1A1A1A]">
      Cashless Hospital
    </p>
    <p className="text-sm text-[#4D4D4D] font-normal">
      {policyData.cashlessHospital}
    </p>
  </div>
</div>



          <div className="bg-[#F4F4F4] p-3 mt-3">
              <div className="mt-1 flex justify-between">
              <p className="text-[15px] text-[#1A1A1A] ">Amount covered by each rider:</p>
              <p className="text-[18px] font-semibold text-[#2D3691]">{policyData.amountCoveredByRider}</p>
            </div>

            <div className="mt-1 flex justify-between">
              <p className="text-[15px] text-[#1A1A1A] ">Add-ons/Riders:</p>
              <p className="text-[14px] text-[#4D4D4D] whitespace-pre-line text-right">{policyData.addOns}</p>
            </div>
          </div>
          </div>

          {/* Premium Payment History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-medium text-[20px] text-gray-900">Premium Payment History</h3>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded">
                  <BsDownload size={16} className="text-red-500" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-green-600">
                    <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </button>
                <button className="text-sm text-[#3D52D5] hover:underline font-medium">View All</button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Payment Date</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Premium Amount</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Payment Method</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {paymentHistory.map((payment, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-xs text-gray-700">{payment.date}</td>
                      <td className="py-3 px-4 text-xs text-gray-700">{payment.amount}</td>
                      <td className="py-3 px-4 text-xs text-gray-700 whitespace-pre-line text-right">{payment.method}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          payment.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {payment.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className={`text-sm hover:underline ${
                          payment.status === "Paid"
                            ? "text-[#3D52D5]"
                            : "text-gray-400"
                        }`}
                        disabled={payment.status !== "Paid"}
                        >
                          {payment.status === "Paid" ? "Download" : "Download"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Coverage Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-medium text-[20px] text-gray-900 mb-4">Coverage Details</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Coverage Item</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Coverage Limit/Amount</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {coverageDetails.map((coverage, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-[#4B4F53]">{coverage.item}</td>
                      <td className="py-3 px-4 text-sm  text-[#1A1A1A]">{coverage.amount}</td>
                      <td className="py-3 px-4 text-sm text-[#4D4D4D]">{coverage.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Claim Status & History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-medium text-[20px] text-gray-900 mb-4">Claim Status & History</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Claim ID</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Date</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Amount</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {claimHistory.map((claim, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-700">{claim.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{claim.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{claim.amount}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          {claim.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <FiEye size={18} className="text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Section - Customer & Agent Info */}
        <div className="space-y-6">

          {/* Customer Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-medium text-[20px] text-gray-900 mb-4">Customer Information</h3>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center overflow-hidden">
                <Image src="/images/customerProfile.jpg" alt="User" width={64} height={64} className="object-cover w-full h-full rounded-full" />
              </div>
              <div>
                <p className="text-[16px] font-medium  text-gray-900">{customerInfo.name}</p>
                {customerInfo.kycVerified && (
                  <span className="inline-block px-2 py-1 bg-white border border-[#00A619] text-green-700 text-xs font-medium rounded-full mt-1">
                    KYC Verified
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <p className="text-xs text-gray-500">Phone:</p>
                <p className="text-sm text-gray-900">{customerInfo.phone}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-gray-500">Email:</p>
                <p className="text-sm text-gray-900">{customerInfo.email}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-gray-500">Occupation</p>
                <p className="text-sm text-gray-900">{customerInfo.occupation}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-gray-500">Date of Birth</p>
                <p className="text-sm text-gray-900">{customerInfo.dob}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-sm text-gray-900 whitespace-pre-line text-right">{customerInfo.address}</p>
              </div>
            </div>

            <div className="mt-4 bg-[#FFF2E0] p-4 rounded-lg">
              <h4 className="text-[16px] font-medium text-gray-900 mb-3 pb-2 border-b border-[#FBCFBA]">Nominee Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[14px] text-[#1A1A1A] font-medium ">Name:</span>
                  <span className="text-[14px] text-[#4D4D4D] font-medium">{customerInfo.nominee.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[14px] text-[#1A1A1A] font-medium ">Relation:</span>
                  <span className="text-[14px] text-[#4D4D4D] font-medium">{customerInfo.nominee.relation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[14px] text-[#1A1A1A] font-medium ">Date of Birth:</span>
                  <span className="text-[14px] text-[#4D4D4D] font-medium">{customerInfo.nominee.dob}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Documents Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-medium text-[20px] text-gray-900 mb-4">Documents Details</h3>
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-[#FFF2E0] rounded-lg hover:bg-[#FFE8CC] cursor-pointer transition">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center">
                      <Image
                        src={doc.icon}
                        alt={doc.name}
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                      <p className="text-xs text-gray-500">Uploaded on {doc.uploadDate}</p>
                    </div>
                  </div>
                  {doc.hasDropdown ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-600">
                      <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  ) : (
                    <BsDownload size={16} className="text-gray-600" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Agent Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-medium text-[20px] text-gray-900 mb-4">Agent Details</h3>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                <Image src="/images/customerProfile.jpg" alt="User" width={64} height={64} className="object-cover w-full h-full rounded-full" />
              </div>
              <div>
                <p className="text-[16px] font-medium text-gray-900">{agentInfo.name}</p>
                <p className="text-xs text-[#1A1A1A]">Agent ID: {agentInfo.id}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div  className="flex justify-between">
                <p className="text-[14px] text-[#1A1A1A] font-medium">Phone:</p>
                <p className="text-[14px] text-[#4D4D4D]">{agentInfo.phone}</p>
              </div>
              <div  className="flex justify-between">
                <p className="text-[14px] text-[#1A1A1A] font-medium">Email:</p>
                <p className="text-sm text-[#4D4D4D]">{agentInfo.email}</p>
              </div>
              <div  className="flex justify-between">
                <p className="text-[14px] text-[#1A1A1A] font-medium">Date of Birth</p>
                <p className="text-sm text-[#4D4D4D]">{agentInfo.dob}</p>
              </div>
              <div  className="flex justify-between">
                <p className="text-[14px] text-[#1A1A1A] font-medium">Address</p>
                <p className="text-sm text-[#4D4D4D] whitespace-pre-line text-right">{agentInfo.address}</p>
              </div>
            </div>

            <button className="w-full mt-4 bg-[#3D52D5] text-white py-2 rounded-md text-sm hover:bg-[#2d42c5] transition font-medium">
              Contact Agent
            </button>
          </div>
        </div>

      </div>
      </div>
    </div>
  );
}
