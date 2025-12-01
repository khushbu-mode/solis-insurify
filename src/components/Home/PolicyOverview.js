"use client";

import { BsDownload } from "react-icons/bs";
import { FiChevronLeft } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { FiEye } from "react-icons/fi";

export default function PolicyOverview({ policyId }) {
  const router = useRouter();

  return (
    <div className="p-20 bg-gray-50  mt-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-200 rounded-full transition"
          >
            <FiChevronLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Policy Overview</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-[#3D52D5] text-white px-4 py-2 rounded-md text-sm hover:bg-[#2d42c5] transition">
            <BsDownload size={16} />
            Download Policy
          </button>
          <button className="px-4 py-2 rounded-md text-sm bg-white border border-gray-300 hover:bg-gray-50 transition">
            Share
          </button>
        </div>
      </div>

      {/* Main Content - 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Section - Policy Details */}
        <div className="lg:col-span-2 space-y-6">

          {/* Insurance Details Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center">
                  <span className="text-red-600 font-bold text-lg">SBI</span>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-gray-900">Insurance Details</h2>
                  <p className="text-sm text-gray-600">SBI Life Insurance</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                Active
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Policy Number</p>
                <p className="text-sm font-semibold text-gray-900">LIP-79154-B</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Policy Type</p>
                <p className="text-sm font-semibold text-gray-900">Savings</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Issue Date</p>
                <p className="text-sm font-semibold text-gray-900">20-06-2024</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Expiry Date</p>
                <p className="text-sm font-semibold text-gray-900">20-06-2050</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Premium Amount</p>
                <p className="text-sm font-semibold text-gray-900">₹ 1,000</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Death Cover</p>
                <p className="text-sm font-semibold text-gray-900">PTD</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">PTD</p>
                <p className="text-sm font-semibold text-gray-900">PTD</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">TPD</p>
                <p className="text-sm font-semibold text-gray-900">₹ 3 Lacs</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Coverage Type</p>
                <p className="text-sm font-semibold text-gray-900">Individual</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Amount covered by each rider</p>
                <p className="text-sm font-semibold text-gray-900">₹ 10,000</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-1">Add-ons/Riders:</p>
              <p className="text-sm text-gray-700">Medical Expenses Reimbursement, Ambulance Charges, Air Ambulance Cover</p>
            </div>
          </div>

          {/* Premium Payment History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-900">Premium Payment History</h3>
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-600">
                    <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-600">
                    <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </button>
                <button className="text-sm text-blue-600 hover:underline">View All</button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Payment Date</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Premium Amount</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Payment Method</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">15 May 2024</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 1,000/-</td>
                    <td className="py-3 px-4 text-sm text-gray-700">Credit Card Visa ***********5</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Paid</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-sm text-blue-600 hover:underline">Download</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">15 Apr 2024</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 1,000/-</td>
                    <td className="py-3 px-4 text-sm text-gray-700">Credit Card Visa ***********5</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Paid</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-sm text-blue-600 hover:underline">Download</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">15 Apr 2023</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 1,000/-</td>
                    <td className="py-3 px-4 text-sm text-gray-700">Credit Card Visa ***********5</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Paid</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-sm text-blue-600 hover:underline">Download</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">15 Apr 2021</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 8,860/-</td>
                    <td className="py-3 px-4 text-sm text-gray-700">Credit Card Visa ***********5</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Paid</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-sm text-blue-600 hover:underline">Download</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Coverage Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Coverage Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Accidental Death (BTD)</span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">₹ 10 Lacs</p>
                  <p className="text-xs text-gray-500">100% of sum insured</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Permanent Total Disability (PTD)</span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">₹ 5 Lacs</p>
                  <p className="text-xs text-gray-500">100% claimed</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Permanent Partial Disability (PPD)</span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">₹ 5 Lacs</p>
                  <p className="text-xs text-gray-500">Up to 100 weeks (varies)</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Accidental Hospitalization Cover</span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">₹ 2.5 Lacs</p>
                  <p className="text-xs text-gray-500">Room rent, treatment, ICU</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Medical Expenses Reimbursement</span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">₹ 10 Lacs</p>
                  <p className="text-xs text-gray-500">Post accident medical expenses</p>
                </div>
              </div>
            </div>
          </div>

          {/* Claim Status & History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Claim Status & History</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Claim ID</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Date</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Amount</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Status</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">HL12604953</td>
                    <td className="py-3 px-4 text-sm text-gray-700">19 Apr 2023</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 1,20,000</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Settled</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <FiEye size={18} className="text-gray-600" />
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">HL12604936</td>
                    <td className="py-3 px-4 text-sm text-gray-700">19 Apr 2022</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 75,000</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Settled</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <FiEye size={18} className="text-gray-600" />
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">HL12604562</td>
                    <td className="py-3 px-4 text-sm text-gray-700">19 Apr 2020</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 80,000</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Settled</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <FiEye size={18} className="text-gray-600" />
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-700">HL12604328</td>
                    <td className="py-3 px-4 text-sm text-gray-700">19 Apr 2019</td>
                    <td className="py-3 px-4 text-sm text-gray-700">₹ 2,25,000</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">Settled</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <FiEye size={18} className="text-gray-600" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Section - Customer & Agent Info */}
        <div className="space-y-6">

          {/* Customer Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Customer Information</h3>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-orange-200 rounded-full flex items-center justify-center">
                <span className="text-orange-700 font-bold text-lg">RS</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Rajesh Kumar Sampan</p>
                <p className="text-xs text-gray-500">***********890</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500">Phone:</p>
                <p className="text-sm text-gray-900">+91-999-888-6585</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email:</p>
                <p className="text-sm text-gray-900">rajeshkumar@gmail.com</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Occupation:</p>
                <p className="text-sm text-gray-900">Business</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Date of Birth:</p>
                <p className="text-sm text-gray-900">23-May-1991</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Address:</p>
                <p className="text-sm text-gray-900">Indra Floor, Flat No.127, Sector-44, Gurugram, Haryana 122003</p>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Nominee Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Name:</span>
                  <span className="text-sm text-gray-900">Rajat Sampan</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Relation:</span>
                  <span className="text-sm text-gray-900">Brother</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Date of Birth:</span>
                  <span className="text-sm text-gray-900">27-Dec-2008</span>
                </div>
              </div>
            </div>
          </div>

          {/* Documents Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Documents Details</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                    <span className="text-red-600 text-xs">📄</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Policy Document</p>
                    <p className="text-xs text-gray-500">Uploaded at 19/01/22</p>
                  </div>
                </div>
                <BsDownload size={16} className="text-gray-600" />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                    <span className="text-orange-600 text-xs">📋</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Shared Quotes</p>
                    <p className="text-xs text-gray-500">Uploaded at 19/01/22</p>
                  </div>
                </div>
                <BsDownload size={16} className="text-gray-600" />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center">
                    <span className="text-yellow-600 text-xs">📑</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">KYC Documents (4)</p>
                    <p className="text-xs text-gray-500">Uploaded at 19/01/22</p>
                  </div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-600">
                  <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                    <span className="text-green-600 text-xs">🎓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">SBI Certificate</p>
                    <p className="text-xs text-gray-500">Uploaded at 19/01/22</p>
                  </div>
                </div>
                <BsDownload size={16} className="text-gray-600" />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <span className="text-blue-600 text-xs">💬</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Mail Communications</p>
                    <p className="text-xs text-gray-500">Uploaded at 19/01/22</p>
                  </div>
                </div>
                <BsDownload size={16} className="text-gray-600" />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                    <span className="text-purple-600 text-xs">👤</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Employee Details</p>
                    <p className="text-xs text-gray-500">Uploaded at 19/01/22</p>
                  </div>
                </div>
                <BsDownload size={16} className="text-gray-600" />
              </div>
            </div>
          </div>

          {/* Agent Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Agent Details</h3>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-blue-200 rounded-full flex items-center justify-center">
                <span className="text-blue-700 font-bold text-lg">DS</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Dileep Sachdeva</p>
                <p className="text-xs text-gray-500">Agent ID: AC-2025</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500">Phone:</p>
                <p className="text-sm text-gray-900">+91-999-888-9595</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email:</p>
                <p className="text-sm text-gray-900">rakeshkumar@gmail.com</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Date of Birth:</p>
                <p className="text-sm text-gray-900">23-May-1991</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Address:</p>
                <p className="text-sm text-gray-900">Indra Floor, Flat No.127, Sector-44, Gurugram, Haryana 122003</p>
              </div>
            </div>

            <button className="w-full mt-4 bg-[#3D52D5] text-white py-2 rounded-md text-sm hover:bg-[#2d42c5] transition">
              Contact Agent
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
