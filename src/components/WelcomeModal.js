'use client';
import React from 'react';
import {
  useGetProfileAgentQuery,
  useGetPospFlagQuery,
} from '../redux/api/profileApi';
import { useUpdatePospFlagMutation } from '../redux/api/agentApi'; // ✅ mutation hook

const WelcomeModal = ({ isOpen, onClose }) => {
  const { data: profile, isLoading: profileLoading } = useGetProfileAgentQuery();
  const userId = profile?.user?.id; // ✅ pick nested user.id

  // Get current POSP flag
  const { data: pospFlag } = useGetPospFlagQuery(userId, {
    skip: !userId,
  });

  // ✅ mutation hook
  const [updatePospFlag, { isLoading }] = useUpdatePospFlagMutation();

  if (!isOpen) return null;

  async function handleChoice(choice) {
    if (!userId) {
      alert('Profile not loaded yet!');
      return;
    }

    try {
      const res = await updatePospFlag({
        agentId: userId,
        isExistingPosp: choice,
      }).unwrap();

      console.log('POSP response:', res);

      alert(
        choice
          ? 'You have been marked as an existing POSP ✅'
          : 'You have been marked as NOT an existing POSP ❌'
      );

      onClose();
    } catch (err) {
      console.error(err);
      alert('Error updating POSP flag!');
    }
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center 
                 bg-black/40 backdrop-blur-sm z-50"
    >
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-sm w-full relative">
        <h2 className="text-2xl font-semibold text-center text-blue-600">
          Welcome Onboard!
        </h2>
        <p className="text-center text-gray-700 mt-4">
          Let us know if you are an existing POSP
        </p>

        {profileLoading ? (
          <p className="text-center mt-4 text-gray-500">Loading profile...</p>
        ) : (
          <div className="mt-6 flex justify-center gap-6">
            <button
              onClick={() => handleChoice(true)}
              disabled={isLoading}
              className="bg-green-600 hover:bg-green-700 text-white 
                         py-2 px-6 rounded-lg focus:outline-none 
                         focus:ring-2 focus:ring-green-400 
                         disabled:opacity-50 transition"
            >
              Yes
            </button>
            <button
              onClick={() => handleChoice(false)}
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white 
                         py-2 px-6 rounded-lg focus:outline-none 
                         focus:ring-2 focus:ring-red-400 
                         disabled:opacity-50 transition"
            >
              No
            </button>
          </div>
        )}

        {pospFlag && (
          <p className="text-center text-sm text-gray-500 mt-4">
            Current POSP Status: {pospFlag?.isExistingPosp ? 'Yes' : 'No'}
          </p>
        )}
      </div>
    </div>
  );
};

export default WelcomeModal;