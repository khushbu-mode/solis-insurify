import React from 'react';

const ActivityHistory = () => {
  return (
    <div className="w-full bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center justify-center min-h-[200px]">
      <h2 className="text-[17px] font-semibold text-gray-800 mb-2">Activity History</h2>
      <p className="text-gray-500 text-sm mb-4">No Activities Here</p>
      <svg
        className="w-12 h-12 text-gray-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
        />
      </svg>
       <button
  disabled
  className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 text-sm text-gray-500 border border-gray-300 bg-gray-100 rounded-xl transition
    opacity-50 cursor-not-allowed"
>
  <span className="text-lg font-bold">+</span>
  Start Selling
</button>
    </div>
  );
};

export default ActivityHistory;
