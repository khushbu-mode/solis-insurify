"use client";

import { useState } from "react";
import { Upload, User } from "lucide-react";
import { useRouter } from "next/navigation";


export default function AgentProfile() {
    const router = useRouter();
    return (
        <div className="p-6 mt-4">

            {/* TITLE */}
            <h2 className="text-xl font-semibold text-gray-800 mb-6 mt-4">
                Agent Profile
            </h2>

            {/* MAIN CARD */}
            <div className="bg-white shadow-sm rounded-xl p-6">

                {/* PROFILE HEADER */}
                <div className="flex items-center gap-4 pb-6 border-b">
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl text-gray-500">
                        <User />
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">John Doe</h3>
                        <p className="text-sm text-gray-500">Agent Code: 3421091</p>

                        <span className="px-3 py-1 text-xs bg-orange-100 text-orange-600 rounded-lg mt-1 inline-block">
                            KYC Pending
                        </span>
                    </div>
                </div>

                {/* CONTACT INFO */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <Info label="Mobile No." value="+91 98889 00000" />
                    <Info label="Email" value="john_doe@abc.com" />
                    <Info label="Manager Name" value="Not assigned yet" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                    <Info label="Refer" value="0" />
                    <Info label="Earn" value="0" />
                </div>

                {/* ADDRESS SECTION */}
                <SectionTitle title="Address" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Address 1" placeholder="Enter address 1" required />
                    <Input label="Address 2" placeholder="Enter address 2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 text-gray-400">
                    <Input label="Pincode" placeholder="eg: 151201" required />
                    <Input label="City" placeholder="Enter city name" required />
                    <Select label="District" options={["Select", "District A", "District B"]} required />
                    <Select label="State" options={["Select", "Punjab", "Haryana", "Delhi"]} required />
                </div>

                {/* DOCUMENT UPLOAD */}
                <SectionTitle title="Document Upload for KYC" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <UploadCard
                        title="Marksheet"
                        placeholder="Marksheet Reg. No."
                    />

                    <UploadCard title="Upload Passport size Photo" simple />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                    <AadharUpload />
                    <UploadCard title="PAN Card" placeholder="PAN No." />
                </div>

                {/* BANK DETAILS */}
                <SectionTitle title="Bank Details" />

                <div className="bg-gray-50 border rounded-xl p-4 flex items-center justify-between">
                    <div className="text-gray-700">
                        <p className="font-medium">Bank Name</p>
                        <p className="text-sm text-gray-500">Account Number</p>
                    </div>
                    <button
                        onClick={() => router.push("/add-bank-details")}
                        className="px-4 py-1 bg-white border rounded-lg text-sm text-gray-500"
                    >
                        Add
                    </button>

                </div>

                {/* REFERRAL SECTION */}
                <SectionTitle title="Refer and Earn Points" />

                <div className="bg-gray-50 border rounded-xl p-4 flex items-center justify-between">
                    <div>
                        <p className="font-medium text-gray-700">Referral Code: AA524</p>
                        <p className="text-sm text-gray-500">Earn: 0</p>
                    </div>

                    <button className="border px-4 py-1 rounded-lg text-sm text-gray-500">
                        Share
                    </button>
                </div>

                {/* SUBMIT BUTTON */}
                <div className="flex justify-end mt-6">
                    <button className="bg-gray-300 text-gray-600 px-6 py-2 rounded-lg ">
                        Submit Documents →
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ------------------ SMALL COMPONENTS ------------------ */

function Info({ label, value }) {
    return (
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="font-medium text-gray-800">{value}</p>
        </div>
    );
}

function SectionTitle({ title }) {
    return (
        <h3 className="text-md text-gray-800 font-semibold mt-8 mb-3">
            {title}
        </h3>
    );
}

function Input({ label, placeholder, required }) {
    return (
        <div>
            <label className="text-sm text-gray-600">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                className="w-full mt-1 border rounded-lg px-3 py-2 text-sm text-gray-400"
                placeholder={placeholder}
            />
        </div>
    );
}

function Select({ label, options, required }) {
    return (
        <div>
            <label className="text-sm text-gray-600">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <select className="w-full mt-1 border rounded-lg px-3 py-2 text-sm">
                {options.map((opt, i) => (
                    <option key={i}>{opt}</option>
                ))}
            </select>
        </div>
    );
}

/* --------------- DOCUMENT UPLOAD COMPONENTS -------------- */

function UploadCard({ title, placeholder, simple }) {
    return (
        <div className="border rounded-lg p-4">
            <p className="text-gray-700 font-medium mb-2">{title}</p>

            {!simple && (
                <input
                    className="w-full border rounded-lg px-3 py-2 text-sm text-gray-400 mb-3"
                    placeholder={placeholder}
                />
            )}

            <button className="flex items-center gap-2 px-4 py-2 bg-[#2D1E63] text-white rounded-lg text-sm">
                <Upload size={16} /> Upload
            </button>
        </div>
    );
}

function AadharUpload() {
    return (
        <div className="border rounded-lg p-4">
            <p className="text-gray-700 font-medium mb-2">Aadhaar Card</p>

            <input
                className="w-full border rounded-lg px-3 py-2 text-sm text-gray-400 mb-2"
                placeholder="Enter Aadhaar No."
            />

            <div className="flex gap-3 mt-3">
                <button className="flex-1 py-2 border rounded-lg text-sm text-gray-500">Upload Front</button>
                <button className="flex-1 py-2 border rounded-lg text-sm text-gray-500">Upload Back</button>
            </div>
        </div>
    );
}
