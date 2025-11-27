"use client";

import { useState } from "react";
import { Upload, User, Camera, CreditCard, FileText, IdCard, FolderIcon, Building2, Info } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AgentProfile() {
  const [marksheet, setMarksheet] = useState(null);
  const [passportPhoto, setPassportPhoto] = useState(null);
  const [aadhaarFront, setAadhaarFront] = useState(null);
  const [aadhaarBack, setAadhaarBack] = useState(null);
  const [panCard, setPanCard] = useState(null);

  const router = useRouter();

  return (
    <div className="p-6 mt-4">

      <h2 className="text-xl font-regular text-gray-800 mb-6">Agent Profile</h2>

      {/* =============================== */}
      {/* CARD 1: PROFILE HEADER          */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6">

        {/* Profile section */}
        <div className="flex items-center justify-between pb-6 border-b">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                <User size={30} className="text-gray-600" />
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-white border rounded-full flex items-center justify-center shadow">
                <span className="text-gray-500 text-xs">✎</span>
              </div>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-[#1A1A1A] leading-tight">
                John Doe
              </h3>
              <p className="text-[13px] text-[#6B7280]">Agent Code: 3421061</p>

              <span className="px-3 py-[3px] text-[11px] bg-[#FEECDC] text-[#EA580C] rounded-full inline-block mt-2 font-medium">
                KYC Pending
              </span>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">

          <InfoBlock label="Mobile No." value="+91 9888900000" />
          <InfoBlock label="Email" value="john_doe@abc.com" />

          <div className="flex items-center gap-1">
            <div>
              <p className="text-[13px] text-[#6B7280] mb-1">Manager Name</p>
              <p className="text-[14px] text-[#6B7280]">Not assigned yet</p>
            </div>
            <Info size={18} className="text-gray-400 mt-4 cursor-help" />
          </div>

          <InfoBlock label="Referred By" value="John Doe (584457)" />

        </div>
      </div>

      {/* =============================== */}
      {/* CARD 2: ADDRESS SECTION         */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6 text-gray-600">

        <SectionTitle title="Address" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Address 1" placeholder="Enter address 1" required />
          <Input label="Address 2" placeholder="Enter address 2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <Input label="Pincode" placeholder="eg: 151201" required />
          <Input label="City" placeholder="Enter city name" required />
          <Select label="District" options={["Select", "District A", "District B"]} required />
          <Select label="State" options={["Select", "Punjab", "Haryana", "Delhi"]} required />
        </div>

      </div>

      {/* =============================== */}
      {/* CARD 3: DOCUMENT UPLOAD         */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6">

        <SectionTitle title="Document Upload for KYC" />

        {/* Marksheet & Passport */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Marksheet */}
          <div className="border rounded-xl p-4">
            <div className="flex items-start gap-3 mb-4">
              <FileText size={22} className="text-gray-700" />

              <div>
                <p className="font-medium text-gray-800 text-sm flex items-center gap-1">
                  Marksheet <span className="text-red-500">*</span>
                </p>
                <p className="text-[11px] text-gray-500">
                  IRDAI mandates that minimum SSC (10th) level of education is required to become a POSP.
                </p>
              </div>
            </div>

            <div className="relative w-full">
              <input className="w-full border rounded-lg px-3 py-2 text-sm text-gray-700 pr-44"
                placeholder="Marksheet Reg. No." />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
                <button className="px-2.5 py-1 bg-[#2D1E63]/10 text-[#2D1E63] border rounded-md text-xs">
                  Digi Locker
                </button>
                <label className="px-3 py-1.5 bg-[#2D1E63] text-white text-xs rounded-lg flex gap-1 cursor-pointer">
                Upload Back <Upload size={14} />
                <input type="file" className="hidden" onChange={e => setAadhaarBack(e.target.files[0])} />
              </label>
              </div>
            </div>

            {marksheet && <p className="text-xs text-green-600 mt-2">Uploaded: {marksheet.name}</p>}
          </div>

          {/* Passport Photo */}
          <div className="border rounded-xl p-4 ">
            <div className="flex items-center gap-2 mb-4">
              <Camera size={18} className="text-gray-700" />
              <p className="text-sm font-medium text-gray-700 flex gap-1">
                Upload Passport size Photo <span className="text-red-500">*</span>
              </p>
              
            </div>

            <div className="flex justify-end">
               <input className="w-full border rounded-lg px-3 py-2 text-sm text-gray-700 pr-44"
                placeholder="Marksheet Reg. No." />
              <label className="px-4 py-2 bg-[#2D1E63] text-white rounded-lg text-sm cursor-pointer flex gap-2">
                Upload <Upload size={14} />
                <input type="file" className="hidden" onChange={e => setPassportPhoto(e.target.files[0])} />
              </label>
            </div>

            <div className="h-6"></div>
            {passportPhoto && <p className="text-xs text-green-600">Uploaded: {passportPhoto.name}</p>}
          </div>

        </div>

        {/* Aadhaar + PAN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">

          {/* Aadhaar */}
          <div className="border rounded-xl p-4">

            <p className="font-medium text-gray-800 flex gap-2">
              <IdCard size={18} /> Aadhaar Card <span className="text-red-500">*</span>
            </p>
            <p className="text-xs text-gray-500 mb-2">Upload both sides</p>

            {/* Aadhaar Front */}
            <div className="flex items-center border rounded-lg px-2 pr-3 mb-3 gap-2">
              <input className="flex-1 px-2 py-2 text-sm text-gray-600"
                placeholder="Enter Aadhaar No." />
              <button className="px-3 py-1.5 bg-[#E5E0FF] text-[#2D1E63] text-xs rounded-lg">
                Digi Locker
              </button>
              <label className="px-3 py-1.5 bg-[#2D1E63] text-white text-xs rounded-lg flex gap-1 cursor-pointer">
                Upload Front <Upload size={14} />
                <input type="file" className="hidden" onChange={e => setAadhaarFront(e.target.files[0])} />
              </label>
            </div>

            {/* Aadhaar Back */}
            <div className="flex items-center border rounded-lg px-2 pr-3 gap-2">
              <input className="flex-1 px-2 py-2 text-sm text-gray-600"
                placeholder="Enter Aadhaar No." />
              <button className="px-3 py-1.5 bg-[#E5E0FF] text-[#2D1E63] text-xs rounded-lg">
                Digi Locker
              </button>
              <label className="px-3 py-1.5 bg-[#2D1E63] text-white text-xs rounded-lg flex gap-1 cursor-pointer">
                Upload Back <Upload size={14} />
                <input type="file" className="hidden" onChange={e => setAadhaarBack(e.target.files[0])} />
              </label>
            </div>

            {(aadhaarFront || aadhaarBack) && (
              <p className="text-xs mt-2 text-green-600">
                Uploaded:
                {aadhaarFront?.name && ` Front: ${aadhaarFront.name}`}
                {aadhaarBack?.name && ` | Back: ${aadhaarBack.name}`}
              </p>
            )}
          </div>

          {/* PAN Card */}
          <div className="border rounded-xl p-4 text-gray-600">
            <p className="font-medium text-gray-700 mb-2 flex gap-2">
              <CreditCard size={16} /> PAN Card <span className="text-red-500">*</span>
            </p>

            <input className="w-full border rounded-lg px-3 py-2 text-sm mb-2"
              placeholder="Name" />

            <div className="flex items-center border rounded-lg px-2 pr-3 gap-2">
              <input className="flex-1 px-2 py-2 text-sm outline-none"
                placeholder="PAN No." />

              <button className="px-3 py-1.5 bg-[#2D1E63] text-white text-xs rounded-lg">
                Digi Locker →
              </button>

              <label className="px-3 py-1.5 bg-[#2D1E63] text-white text-xs rounded-lg flex gap-1 cursor-pointer">
                <Upload size={14} /> Upload
                <input type="file" className="hidden" onChange={e => setPanCard(e.target.files[0])} />
              </label>
            </div>

            {panCard && <p className="text-xs text-green-600 mt-2">Uploaded: {panCard.name}</p>}
          </div>
        </div>

        {/* Additional Documents */}
        <div className="border rounded-lg w-full flex justify-between px-4 py-3 mt-4 bg-white">
          <div className="flex items-center gap-2">
            <FolderIcon size={18} className="text-gray-600" />
            <p className="text-sm text-gray-700">Additional Documents</p>
          </div>

          <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1">
            Upload <Upload size={14} />
            <input type="file" className="hidden" />
          </label>
        </div>

      </div>

      {/* =============================== */}
      {/* CARD 4: BANK DETAILS + REFERRED */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Bank Details */}
          <div>
            <SectionTitle title="Bank Details" />

            <div className="bg-gray-50 border rounded-xl p-5 flex justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <Building2 size={20} className="text-gray-700" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Bank Name</p>
                  <p className="text-sm text-gray-500">Account Number</p>
                </div>
              </div>

              <button
                onClick={() => router.push("/add-bank-details")}
                className="px-4 py-1 bg-[#EAE6FF] text-[#5A4AE3] text-sm rounded-full"
              >
                Add
              </button>
            </div>
          </div>

          {/* Referred By */}
          <div>
            <div className="flex items-center justify-between">
              <SectionTitle title="Referred by" />
              <span className="text-xs text-gray-400">T&C</span>
            </div>

            <div className="bg-gray-50 border rounded-xl p-5 flex justify-between mt-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User size={20} className="text-gray-700" />
                </div>
                <p className="text-sm font-medium text-gray-800">
                  John Doe <span className="text-[#9A9A6A]">(584457)</span>
                </p>
              </div>

              <button className="px-4 py-1 bg-gray-200 text-gray-600 text-sm rounded-full">
                Share
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* =============================== */}
      {/* SUBMIT BUTTON (BOTTOM)          */}
      {/* =============================== */}
      <div className="w-full flex justify-center mt-8">
        <button
          onClick={() => router.push("/verification-details")}
          className="bg-[#2D1E63] text-white px-6 py-3 rounded-lg text-sm flex items-center gap-2"
        >
          Submit Documents →
        </button>
      </div>
    </div>
  );
}

/* -------------------- SMALL COMPONENTS -------------------- */

const InfoBlock = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-medium text-gray-800">{value}</p>
  </div>
);

const SectionTitle = ({ title }) => (
  <h3 className="text-md text-gray-800 font-semibold mb-3">{title}</h3>
);

const Input = ({ label, placeholder, required }) => (
  <div>
    <label className="text-sm text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      className="w-full mt-1 border rounded-lg px-3 py-2 text-sm"
      placeholder={placeholder}
    />
  </div>
);

const Select = ({ label, options, required }) => (
  <div>
    <label className="text-sm text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select className="w-full mt-1 border rounded-lg px-3 py-2 text-sm">
      {options.map((o, i) => (
        <option key={i}>{o}</option>
      ))}
    </select>
  </div>
);
