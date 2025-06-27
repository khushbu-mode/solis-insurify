import React from 'react'

const ActivityHistory = () => {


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
        <div className="w-full  bg-white p-5 rounded-2xl border border-gray-200 shadow-sm" >
            <h2 className="text-[17px] font-semibold text-gray-800 mb-4">Activity History</h2>

            {
                activities.map((item, index) => (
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
                ))
            }

            <button className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 text-sm text-gray-500 border border-gray-300 bg-gray-100 rounded-xl hover:bg-gray-200 transition">
                <span className="text-lg font-bold">+</span>
                Start Selling
            </button>
        </div>
    )
}

export default ActivityHistory