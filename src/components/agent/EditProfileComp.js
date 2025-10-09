'use client';
import React, { useEffect, useState } from 'react';
import EditProfileForm from './EditProfileForm';
import InnerCompHeader from "../agent/InnerCompHeader";
// import { useGetProfileAgentQuery, useUpdateProfileMutation } from '../../redux/api/profileApi';
import Loader from '@components/Loader';
import toast from 'react-hot-toast';
import {
  useGetProfileAgentQuery,
  useUpdateProfileMutation,
  useGetPospFlagQuery
} from '../../redux/api/profileApi';
import { useUpdatePospFlagMutation } from '../../redux/api/agentApi';



const EditProfileComp = () => {
  const { data: profileData, isLoading } = useGetProfileAgentQuery();
  const [updateProfile, { isLoading: isLoadingUp }] = useUpdateProfileMutation();
  const [updatePospFlag, { isLoading: updatingPosp }] = useUpdatePospFlagMutation();

  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({});

  // ✅ set formData from API
  useEffect(() => {
    if (profileData) {
      const { user, ...rest } = profileData;
      const all = { ...user, ...rest };
      setFormData(all);
    }
  }, [profileData]);

  // ✅ POSP flag fetch (only if profile loaded)
  const userId = profileData?.user?.id;
  const { data: pospFlag, refetch: refetchPosp } = useGetPospFlagQuery(userId, {
    skip: !userId,
  });

  // ✅ Update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      firstName: formData.firstName || '',
      lastName: formData.lastName || '',
      address: formData.address || '',
      pincode: formData.pincode || '',
      email: formData.email || '',
      profilePhoto: ''
    };

    try {
      await updateProfile(payload).unwrap();
      toast.success('Profile updated successfully!');
    } catch (err) {
      console.error('Error updating profile:', err);
      toast.error(err?.data?.message || 'Something went wrong!');
    }
  };

  // ✅ POSP choice handler
  const handlePospChoice = async (choice) => {
    if (!userId) {
      toast.error('Profile not loaded yet!');
      return;
    }
    try {
      await updatePospFlag({ agentId: userId, isExistingPosp: choice }).unwrap();
      toast.success(
        choice
          ? 'Marked as existing POSP ✅'
          : 'Marked as NOT an existing POSP ❌'
      );
      refetchPosp();
    } catch (err) {
      console.error(err);
      toast.error('Error updating POSP flag!');
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex justify-center mt-16">
        <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">
          <InnerCompHeader heading={"Edit Profile"} />

          {/* Stack card above form on mobile, row on md+ */}
          <div className="flex flex-col-reverse md:flex-row gap-6 px-4">
            {/* Left Column (Form) */}
            <div className="w-full md:w-3/5">
              <EditProfileForm
                formData={formData}
                setFormData={setFormData}
                handleSubmit={handleSubmit}
                profileImage={profileImage}
                setProfileImage={setProfileImage}
              />
            </div>

            {/* Right Column (Profile Card + POSP) */}
            <div className="w-full md:w-2/5">
              <div className="flex items-start justify-center bg-gray-200 rounded-xl p-4">
                <div className="   p-5 w-full md:w-[95%]">

                  {/* 👤 Agent Info Box */}
                  <div className="bg-gray-50 border border-gray-300 rounded-lg p-5 mb-6 shadow-sm">
                    <div className="flex items-center space-x-4">
                      {/* Profile Image */}
                      <div className="relative lg:w-20 lg:h-20 flex items-center justify-center">
                        <div className="absolute w-24 h-24 rounded-full bg-blue-100 -z-10" />
                        <div className="w-18 h-18 lg:w-20 lg:h-20 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center border border-gray-300 shadow">
                          {profileImage ? (
                            <img
                              src={URL.createObjectURL(profileImage)}
                              alt="Profile"
                              className="w-full h-full object-cover rounded-full"
                            />
                          ) : formData.profilePhoto ? (
                            <img
                              src={formData.profilePhoto}
                              alt="Profile"
                              className="w-full h-full object-cover rounded-full"
                            />
                          ) : (
                            <span className="text-xs text-gray-500">No Photo</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <h2 className="text-lg font-bold text-gray-800 lg:text-xl">
                          {profileData?.firstName} {profileData?.lastName}
                        </h2>
                        <p className="text-gray-600 text-sm lg:text-[16px]">
                          Agent ({profileData?.agentId})
                        </p>
                        <p className="text-gray-600 text-sm lg:text-[16px]">
                          {profileData?.user.mobile}
                        </p>
                        <p className="text-gray-600 text-sm lg:text-[16px]">
                          {profileData?.user.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 💼 POSP Status Box */}
                  <div className="bg-gray-50 border border-gray-300 rounded-lg p-5 shadow-sm">
                    <h3 className="text-lg font-semibold text-blue-600 text-center mb-2">
                      POSP Status
                    </h3>
                    <p className="text-center text-gray-600 mb-4">
                      Are you an existing POSP?
                    </p>

                    <div className="flex justify-center gap-6 mb-2">
                      <button
                        type="button"
                        disabled={updatingPosp}
                        onClick={() => handlePospChoice(true)}
                        className={`px-6 py-2 rounded-lg text-white ${pospFlag?.isExistingPosp
                          ? 'bg-green-600'
                          : 'bg-green-500 hover:bg-green-600'
                          } transition disabled:opacity-50`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        disabled={updatingPosp}
                        onClick={() => handlePospChoice(false)}
                        className={`px-6 py-2 rounded-lg text-white ${pospFlag && !pospFlag.isExistingPosp
                          ? 'bg-red-600'
                          : 'bg-red-500 hover:bg-red-600'
                          } transition disabled:opacity-50`}
                      >
                        No
                      </button>
                    </div>

                    {pospFlag && (
                      <p className="text-center text-gray-700 mt-3 font-medium">
                        Current POSP Status:{' '}
                        <span
                          className={`${pospFlag.isExistingPosp
                            ? 'text-green-600'
                            : 'text-red-600'
                            } font-semibold`}
                        >
                          {pospFlag.isExistingPosp ? 'Yes' : 'No'}
                        </span>
                      </p>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {(isLoading || isLoadingUp) && <Loader />}
    </>
  );
};

export default EditProfileComp;
