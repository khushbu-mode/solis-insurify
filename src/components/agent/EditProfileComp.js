'use client';
import React, { useEffect, useState } from 'react';
import EditProfileForm from './EditProfileForm';
import InnerCompHeader from "../agent/InnerCompHeader";
import { useGetProfileAgentQuery, useUpdateProfileMutation } from '../../redux/api/profileApi';
import Loader from '@components/Loader';
import toast from 'react-hot-toast';

const EditProfileComp = () => {
  const { data: profileData, isLoading } = useGetProfileAgentQuery();
  const [updateProfile, { isLoading: isLoadingUp }] = useUpdateProfileMutation();

  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (profileData) {
      const { user, ...rest } = profileData;
      const all = { ...user, ...rest };
      setFormData(all);
    }
  }, [profileData]);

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

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex justify-center mt-16">
        <div className="w-full max-w-7xl bg-gray-100 min-h-[1024px] pb-10">
          <InnerCompHeader heading={"Edit Profile"} />

          {/* Stack card above form on mobile, keep row from md+ */}
          <div className="flex flex-col-reverse md:flex-row gap-4 px-4">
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

            {/* Right Column (Card) */}
            <div className="w-full md:w-2/5">
              <div className="flex items-center justify-center bg-gray-200 mb-2 md:mb-0 rounded-lg lg:h-[50%] md:h-[50%]">
                <div className="bg-white rounded-lg shadow-sm p-6 w-full md:w-[95%]">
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
                      <h2 className="text-xl font-bold text-gray-800 text-[14px] lg:text-[18px]">
                        {profileData?.firstName} {profileData?.lastName}
                      </h2>
                      <p className="text-gray-600 text-sm text-[14px] lg:text-[16px]">
                        Agent ({profileData?.agentId})
                      </p>
                      <p className="text-gray-600 text-[14px] lg:text-[16px]">{profileData?.user.mobile}</p>
                      <p className="text-gray-600 text-[14px] lg:text-[16px]">{profileData?.user.email}</p>
                    </div>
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