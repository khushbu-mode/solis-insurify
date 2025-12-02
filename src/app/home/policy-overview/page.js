'use client';

import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faBell, faArrowLeft, faShare } from '@fortawesome/free-solid-svg-icons';
import { BsDownload } from 'react-icons/bs';
import { useRouter } from 'next/navigation';
import { useGetProfileAgentQuery, profileApi } from '../../../redux/api/profileApi';
import { agentApi } from '../../../redux/api/agentApi';
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import PolicyOverview from '../../../components/Home/PolicyOverview';

export default function PolicyOverviewPage() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const dispatch = useDispatch();

  const { data: profileData, isLoading } = useGetProfileAgentQuery();

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    try {
      Cookies.remove("authToken");
      dispatch(agentApi.util.resetApiState());
      dispatch(profileApi.util.resetApiState());
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      router.push("/agent/login");
    }
  };

  const dropdownItems = [
    { label: 'My Manager', onClick: () => router.push('/agent-profile') },
    { label: 'POSP Certification', onClick: () => router.push('/posp-certification') },
    { label: 'KYC Profile', onClick: () => router.push('/kyc') },
    { label: 'Log out', onClick: handleLogout },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Simple Header - Logo, Notification, Profile */}
      <header className="bg-white shadow-sm">
        <div className="flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <div>
            <img src="/logo/Insurify_logo.png" alt="Solis Insurify" className="h-8" />
          </div>

          {/* Right Side - Sell Button, Notification & Profile */}
          <div className="flex items-center gap-4">
            {/* Sell Button */}
            <button className="flex items-center gap-2 bg-[#FF6B35] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#e55a2b] transition whitespace-nowrap">
              <span className="text-lg">+</span>
              Sell
            </button>

            {/* Notification Icon */}
            <div className="relative cursor-pointer">
              <FontAwesomeIcon icon={faBell} className="text-gray-600 text-xl" />
            </div>

            {/* Profile Section */}
            <div className="flex items-center relative" ref={dropdownRef}>
              <div
                className="flex items-center cursor-pointer gap-2"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              >
                <img
                  src={profileData?.profilePhoto || "/images/header-profile.svg"}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover"
                />

                <div className="hidden md:block">
                  <div className="text-sm font-medium text-gray-800">
                    {isLoading
                      ? "Loading..."
                      : `${profileData?.firstName || "Tarun"} ${profileData?.lastName || "Kumar"}`}
                  </div>
                  <div className="text-xs text-gray-500">
                    Agent (ID - {profileData?.agentId || "3421061"})
                  </div>
                </div>

                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="text-gray-500 text-xs hidden md:block"
                />
              </div>

              {isDropdownOpen && (
                <div className="absolute right-0 top-14 bg-white rounded-lg shadow-lg border border-gray-200 w-52 z-50">
                  <ul className="py-2 text-sm text-gray-700">
                    {dropdownItems.map((item, index) => (
                      <li key={index}>
                        <button
                          onClick={item.onClick}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black cursor-pointer transition-colors w-full text-left"
                        >
                          {item.label}
                        </button>
                        {index < dropdownItems.length - 1 && (
                          <hr className="border-gray-200" />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

    

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <PolicyOverview />
      </main>
    </div>
  );
}
