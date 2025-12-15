"use client";

const DeleteReminderPopup = ({ isOpen, onClose, onConfirm, reminderText }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-[345px] h-[340px] max-w-md mx-4 p-8">
        {/* Delete Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[23px] font-semibold text-gray-900 text-center mb-3">
          Confirm Delete
        </h2>

        {/* Description */}
        <p className="text-center text-gray-600 text-base mb-8">
          Are you sure you want to delete this Reminder? This action cannot be undone.
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-[#2D3691] text-white rounded-lg font-medium hover:bg-[#252d7a] transition-colors"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteReminderPopup;
