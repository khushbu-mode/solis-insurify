'use client';

import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import React, { useEffect, useState } from 'react';
import { Pencil, Phone, Settings, User } from "lucide-react";
import ActivityHistory from './agent/ActivityHistory';
import { useRouter } from 'next/navigation';
import { useGetProfileAgentQuery, useGetPospFlagQuery, profileApi } from '../redux/api/profileApi';
import { agentApi } from '../redux/api/agentApi';
import WelcomeModal from '../components/WelcomeModal';

const ProfileAgent = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { data: profileData, isLoading, error } = useGetProfileAgentQuery();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const userId = profileData?.id;
  const { data: pospFlag } = useGetPospFlagQuery(userId, { skip: !userId });

  // ✅ Correct handleLogout
  const handleLogout = () => {
    try {
      // 1. Remove token cookie
      Cookies.remove("authToken");

      // 2. Reset RTK Query cache (clear agent + profile slices)
      dispatch(agentApi.util.resetApiState());
      dispatch(profileApi.util.resetApiState());
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      // 3. Redirect to login
      router.replace("/agent/login"); // replace prevents back navigation to profile
    }
  };

  useEffect(() => {
    if (userId && pospFlag === undefined) {
      const alreadyPrompted = localStorage.getItem("pospFlagPrompted");
      if (!alreadyPrompted) {
        setIsModalOpen(true);
        localStorage.setItem("pospFlagPrompted", "true");
      }
    }
  }, [userId, pospFlag]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Failed to load profile data.</p>
      </div>
    );
  }

  return (
    <div className="min-h-[100vh] bg-gray-100 flex justify-center py-12">
      <div className="w-full max-w-7xl bg-gray-100 pb-10">
        <WelcomeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        {/* Header */}
        <div className="w-full border-b border-blue-500 py-2 mb-6">
          <h1 className="lg:text-2xl text-[16px] font-semibold text-gray-800 px-4 lg:mt-0 mt-4">Profile</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-4 px-4">
          {/* Left Column */}
          <div className="w-full md:w-2/5 space-y-2">
            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    {profileData?.profilePhoto ? (
                      <img
                        src={profileData.profilePhoto}
                        alt="Profile"
                        className="w-14 h-14 lg:w-16 lg:h-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs text-center font-medium px-1">
                        No Photo
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="lg:text-xl text-[14px] font-bold text-gray-800">
                      {profileData?.firstName} {profileData?.lastName}
                    </h2>
                    <p className="text-gray-600 lg:text-sm text-[12px]">Agent ({profileData?.agentId})</p>
                  </div>
                </div>
                <button
                  onClick={() => router.push('/agent/edit-profile')}
                  className="w-8 h-8 lg:w-10 lg:h-10 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <Pencil className='text-white w-5 h-5 lg:w-6 lg:h-6' />
                </button>
              </div>
            </div>

            {/* Relationship Manager */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="lg:text-lg text-[14px] font-bold text-gray-800">Relationship Manager</h2>
                  <p className="text-gray-600 lg:text-sm text-[12px]">{profileData?.referredByRmName}</p>
                </div>
                <button className="w-8 h-8 lg:w-10 lg:h-10 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer">
                  <Phone className='text-white w-5 h-5 lg:w-6 lg:h-6' />
                </button>
              </div>
            </div>

            <ActivityHistory />
          </div>

          {/* Right Column */}
          <div className="w-full md:w-3/5 h-full">
            <div className="bg-white rounded-lg shadow-sm">
              {[
                { title: 'Bank Details', desc: 'Banking Accounts', link: '/agent/bank-details', icon: '/images/account_balance.svg' },
                { title: 'KYC Documents', desc: 'KYC Document', link: '/agent/kyc-verification', icon: '/images/assignment.svg' },
                { title: 'Education', desc: 'Educational Verification', link: '/agent/education', icon: '/images/menu_book.svg' },
                { title: 'Edit Profile', desc: 'Change how your customer see you', link: '/agent/edit-profile', icon: 'user' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => router.push(item.link)}
                  className="border-b border-gray-100 cursor-pointer"
                >
                  <div className="flex items-center p-4">
                    <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                      {item.icon === 'user' ? (
                        <User className="w-5 h-5 text-gray-100" />
                      ) : (
                        <img src={item.icon} alt={item.title} className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-800 font-medium">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Settings */}
              <div
                className="flex items-center p-4 cursor-pointer hover:bg-gray-50"
                onClick={handleLogout}
              >
                <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center mr-4">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-800 font-medium">Settings</h3>
                  <p className="text-gray-600 text-sm">Logout</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileAgent;