// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
'use client';
import React, { useState } from 'react';
import KycUploadForm from './KycUploadForm';
import InnerCompHeader from "../agent/InnerCompHeader"
import {  MoveLeft} from 'lucide-react';
import BackButton from '../custom/BackButton';


const PospCertifications = () => {

    const [activeTab, setActiveTab] = useState('profile');

    const activities = [
        {
            date: "05-01-2025",
            time: "10:00 AM",
            title: "Fill Details",
            message: "You have successfully done",
            completed: true,
        },
        {
            date: "05-01-2025",
            time: "10:10 AM",
            title: "Bank Details",
            message: "You have submit the bank details successfully",
            completed: true,
        },
        {
            date: "05-01-2025",
            time: "10:10 AM",
            title: "KYC Document",
            message: "Document pending kindly upload your KYC Document",
            completed: false,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center mt-15">
            <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">

                <InnerCompHeader heading={"POSP Certification"} />
                {/* Main Content */}
                <div className="flex flex-col md:flex-row gap-4 px-4 min-h-20 ">

                    {/* Left Column */}
                    <div className="w-full md:w-2/5 space-y-2 h-[100% !important] ">
                        {/* Activity History Card */}
                        <div className="w-full  bg-white p-5 rounded-2xl border border-gray-200 shadow-sm h-full">
                            <h2 className="text-[17px] font-semibold text-gray-800 mb-4">Activity History</h2>

                            {activities.map((item, index) => (
                                <div key={index} className="flex items-start gap-3 mb-4">
                                    <div className="pt-1">
                                        {item.completed ? (
                                            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                <circle cx="12" cy="12" r="10" stroke="currentColor" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                <circle cx="12" cy="12" r="10" stroke="currentColor" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                                            </svg>
                                        )}
                                    </div>

                                    <div className="flex-1 grid grid-cols-10 gap-4 pb-3 border-b border-gray-200">
                                        {/* Left Side - 3/10 (~30%) */}
                                        <div className="col-span-3">
                                            <div className="text-sm text-orange-500 leading-none">{item.date}</div>
                                            <div className="text-sm text-gray-400 mb-1">{item.time}</div>
                                        </div>

                                        {/* Right Side - 7/10 (~70%) */}
                                        <div className="col-span-7">
                                            <div className="text-sm font-semibold text-gray-800">{item.title}</div>
                                            <div className="text-xs text-gray-600">{item.message}</div>
                                        </div>
                                    </div>


                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Right Column */}
                    <div className=" grid grid-col-1 w-full md:w-3/5 h-full gap-3">
                        <div className="bg-white rounded-lg shadow-sm p-4 w-full border border-gray-200">
                            <h2 className="text-base font-semibold text-gray-900 mb-1">Get Certified</h2>
                            <p className="text-sm text-gray-600 mb-4">
                                Complete POSP Certification now to become eligible to sell insurance
                            </p>
                            <button
                                className="py-2 px-10 bg-[#FF5500] mt-8 text-white text-sm font-medium rounded-md cursor-not-allowed"
                                disabled
                            >
                                Start Certification
                            </button>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-4 w-full border border-gray-200">
                            <h2 className="text-base font-semibold text-gray-900 mb-1">Get Certified</h2>
                            <p className="text-sm text-gray-600 mb-4">
                                Complete POSP Certification now to become eligible to sell insurance
                            </p>
                            <button
                                className="py-2 px-10 bg-[#FF5500] mt-8 text-white text-sm font-medium rounded-md cursor-not-allowed"
                                disabled
                            >
                                Start Certification
                            </button>
                        </div>
                    </div>
                </div>

                <BackButton/>
            </div>
        </div>
    );
};

export default PospCertifications;
