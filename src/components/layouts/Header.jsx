'use client';

import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useRouter, usePathname } from 'next/navigation';
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import { CirclePlus } from 'lucide-react';

const Header = ({ sellFunc }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname(); // Get current path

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

  const dropdownItems = [
    { label: 'Go to my profile', onClick: () => router.push('/agent/profile') },
    { label: 'Log out', onClick: () => router.push('/agent/login') },
  ];

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 w-full flex justify-between items-center z-30 px-2 py-3">
      <div className="flex items-center">
        <a href="/agent/profile" className="flex items-center font-bold text-purple-700">
          <div className='hidden lg:block'><img src="/logo/.png" alt="My Logo" height={30} /></div>
        </a>
      </div>

      <div className="flex items-center relative" ref={dropdownRef}>
        {/* Show Sell Button only on /agent route */}
        {pathname === '/agent' && <SellButton />}

        <button className="mr-4 relative cursor-pointer">
          {/* <FontAwesomeIcon icon={faBell} className="text-gray-600 text-xl" /> */}
        </button>

        <div
          className="flex items-center cursor-pointer"
          onClick={() => setIsDropdownOpen((prev) => !prev)}
        >
          {profileData?.profilePhoto ? (
            <img
              src={profileData.profilePhoto}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover mr-2"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-[10px] font-medium mr-2 text-center">
              No Photo
            </div>
          )}

          {/* 👇 Hide details on mobile, show on md+ */}
          <div className="mr-2 hidden md:block">
            <div className="text-sm font-medium text-gray-800">
              {isLoading
                ? "Loading..."
                : `${profileData?.firstName || ""} ${profileData?.lastName || ""}`}
            </div>
            <div className="text-xs text-gray-500">
              Agent ({profileData?.agentId || "N/A"})
            </div>
          </div>

          {/* 👇 Hide chevron on mobile, show on md+ */}
          <FontAwesomeIcon
            icon={faChevronDown}
            className="text-gray-500 text-xs hidden md:block"
          />
        </div>

        {isDropdownOpen && (
          <div className="absolute right-0 top-14 bg-white rounded-lg shadow-md w-52">
            <ul className="py-2 text-sm text-gray-700">
              {dropdownItems.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={item.onClick}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black cursor-pointer transition-colors"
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
    </header>
  );
};

export default Header;

// SellButton remains unchanged
const SellButton = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push('/agent/sell-categories');
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-1 bg-orange-500 mx-3 hover:bg-orange-600 text-white text-lg font-medium px-4 py-2 rounded-md transition"
    >
      <CirclePlus />
      Sell
    </button>
  );
};