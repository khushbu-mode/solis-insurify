'use client';

import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';


const Header = ({ sellFunc, profileData }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const router = useRouter();

    console.log('profileData>>>>header', profileData);
    
    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
        }
    };

    
    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Dropdown menu items config
    const dropdownItems = [
        { label: 'Go to my profile', onClick: () => router.push('/agent/profile') },
        { label: 'POSP Certification', onClick: () => router.push('/agent/posp-certification') },
        { label: 'KYC', onClick: () => router.push('/agent/kyc') },
        { label: 'Log out', onClick: () => router.push('/agent/login') },
    ];


    return (
        <header className="bg-white shadow-sm fixed top-0 left-0 w-full flex justify-between items-center z-30 px-8 py-3">

            <div className="flex items-center">
                <a href="/" className="flex items-center font-bold text-purple-700">
                    <img src="/logo/Insurify_logo.png" alt="My Logo" height={30} />
                </a>
            </div>

            <div className="flex items-center relative" ref={dropdownRef}>
                {
                    sellFunc &&
                    <SellButton sellFunc={sellFunc} />
                }
                <button className="mr-4 relative cursor-pointer">
                    <FontAwesomeIcon icon={faBell} className="text-gray-600 text-xl" />
                </button>

                <div
                    className="flex items-center cursor-pointer"
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                >
                    <div className="w-10 h-10 bg-gray-400 rounded-full overflow-hidden mr-2"></div>
                    <div className="mr-2">
                        <div className="text-sm font-medium">John Doe</div>
                        <div className="text-xs text-gray-500">Agent (DP - 3421061)</div>
                    </div>
                    <FontAwesomeIcon icon={faChevronDown} className="text-gray-500 text-xs" />
                </div>

                {
                    isDropdownOpen && (
                        <div className="absolute right-0 top-14 bg-white rounded-lg shadow-md w-52">
                            <ul className="py-2 text-sm text-gray-700">
                                {
                                    dropdownItems.map((item, index) => (
                                        <li key={index}>
                                            <button
                                                onClick={item.onClick}
                                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                            >
                                                {item.label}
                                            </button>
                                            {
                                                index < dropdownItems.length - 1 && (
                                                    <hr className="border-gray-200" />
                                                )
                                            }
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )
                }

            </div>
        </header>
    );
};

export default Header;


import { CirclePlus, Plus } from 'lucide-react';

const SellButton = ({ sellFunc }) => {

    const router = useRouter();


    const handleClick = () => {
        router.push("/agent/sell-categories");
    };
    return (
        <button
            onClick={handleClick}
            className="flex items-center gap-1 bg-orange-500 mx-3 hover:bg-orange-600 text-white text-lg font-medium px-4 py-2 rounded-md transition">
            <CirclePlus />
            Sell
        </button>
    );
};


