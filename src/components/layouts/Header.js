'use client';

import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faBell } from '@fortawesome/free-solid-svg-icons';
import { FiSearch } from 'react-icons/fi';
import { useRouter, usePathname } from 'next/navigation';
import { useGetProfileAgentQuery, profileApi } from '../../redux/api/profileApi';
import { agentApi } from '../../redux/api/agentApi';
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import Image from 'next/image';
import addCircle from '../../../public/icons/addCircle.png'

const Header = ({ sellFunc }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showSellButton, setShowSellButton] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();

  const { data: profileData, isLoading } = useGetProfileAgentQuery();

  // Check if user has visited agent dashboard
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasVisitedDashboard = localStorage.getItem('hasVisitedAgentDashboard');

      // Hide Sell button on agent-profile, verification, and bank details pages
      const isProfileOrVerificationPage =
        pathname === '/agent-profile' ||
        pathname === '/kyc' ||
        pathname === '/kyc-verification' ||
        pathname?.includes('/verification') ||
        pathname?.includes('/add-bank-details') ||
        pathname?.includes('/profile/MainProfile') ||
        pathname?.includes('/agent/training/life') ||
        pathname?.includes('/agent/training/life/start-assessment');

      if (isProfileOrVerificationPage) {
        setShowSellButton(false);
        return;
      }

      if (hasVisitedDashboard === 'true') {
        setShowSellButton(true);
      }

      // If currently on agent dashboard, set the flag
      if (pathname === '/agent') {
        localStorage.setItem('hasVisitedAgentDashboard', 'true');
        setShowSellButton(true);
      }
    }
  }, [pathname]);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    try {
      Cookies.remove("authToken"); // clear cookie
      localStorage.removeItem('hasVisitedAgentDashboard'); // clear dashboard visit flag
      localStorage.removeItem("agent-profile-draft"); // clear draft data
      dispatch(agentApi.util.resetApiState());
      dispatch(profileApi.util.resetApiState());
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      router.push("/"); // redirect
    }
  };

  const dropdownItems = [
    { label: 'My Manager', onClick: () => router.push('#') },
    { label: 'POSP Certification', onClick: () => router.push('#') },
    { label: 'KYC Profile', onClick: () => router.push('#') },
    { label: 'Log out', onClick: handleLogout },
  ];

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-30 border border-[#F5F5F5]">
      <div className="flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="mr-6">
          <img src="/logo/Insurify_logo.png" alt="Solis Insurify" className="h-8" />
        </div>

        {/* Search Bar */}
        {/* <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white w-full max-w-sm">
          <div className="flex items-center px-3 text-gray-400">
            <FiSearch size={18} />
          </div>
          <input
            type="text"
            placeholder="Search for anything"
            className="flex-1 px-2 py-2.5 text-sm outline-none text-gray-700 placeholder-gray-400"
          />
        </div> */}

        {/* Right Side - Sell Button, Notification, Profile */}
        <div className="flex items-center gap-4">
          {/* Sell Button - Show only after visiting agent dashboard */}
          {showSellButton && profileData && (
            <button
              onClick={() => router.push('/agent/sell-categories')}
              className="flex items-center gap-2 bg-[#FF6B35] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#e55a2b] transition whitespace-nowrap"
            >
              <span className="text-lg">
                <Image
                  src={addCircle}
                  alt="Sign up illustration"
                  className="w-[15px] h-[15px] object-contain"

                />
              </span>
              Sell
            </button>
          )}

          {/* Notification Icon */}
          {/* <div className="relative cursor-pointer">
            <FontAwesomeIcon icon={faBell} className="text-gray-600 text-xl" />
          </div> */}

          {/* Profile Section */}
          <div className="flex items-center relative" ref={dropdownRef}>
            <div
              className="flex items-center cursor-pointer gap-2"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
            >
              <div onClick={() => router.push('/profile/MainProfile')}>
                {profileData?.profilePhoto ? (
                  <img
                    src={profileData?.profilePhoto || "N/A"}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover"
                  />

                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-[10px] font-medium mr-2 text-center">
                    No Photo
                  </div>
                )}
              </div>

              <div className="hidden md:block">
                <div className="text-sm font-medium text-gray-800">
                  {isLoading
                    ? "Loading..."
                    : `${profileData?.firstName || "N/A"} ${profileData?.lastName || "N/A"}`}
                </div>
                <div className="text-xs text-gray-500">
                  Agent ({profileData?.agentId || "N/A"})
                </div>
              </div>

              <FontAwesomeIcon
                icon={faChevronDown}
                className="text-gray-500 text-xs hidden md:block"
              />
            </div>

            {isDropdownOpen && (
              <div className="absolute right-0 top-14 bg-white rounded-lg shadow-lg border border-gray-200 w-52">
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
  );
};

export default Header;