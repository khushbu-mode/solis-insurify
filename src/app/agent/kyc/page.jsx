'use client';

import React, { useState } from 'react';
import ProfileForm from '../../components/ProfileForm';
import BankForm from '../../components/BankForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faBell,
  faChevronDown,
  faChevronRight,
  faHome,
  faUserFriends,
  faBriefcase,
  faFileAlt,
  faGraduationCap,
  faQuestionCircle
} from '@fortawesome/free-solid-svg-icons';
import KycVerify from '../../components/KycVerify';


const profile = () => {

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm flex justify-between items-center z-20 px-6 py-3">
        <div className="flex items-center">
          <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10">
            <path d="M44.2 19.8c-1.1-1.4-2.6-2.1-4.5-2.1-1.9 0-3.4 0.7-4.5 2.1-1.1 1.4-1.7 3.2-1.7 5.4 0 2.2 0.6 4 1.7 5.4 1.1 1.4 2.6 2.1 4.5 2.1 1.9 0 3.4-0.7 4.5-2.1 1.1-1.4 1.7-3.2 1.7-5.4 0-2.2-0.6-4-1.7-5.4z" fill="#5E4B9F" />
            <path d="M30 10l-10 5 10 5 10-5-10-5z" fill="#FF6B35" />
            <path d="M50 25c0-1.7 0.4-3.2 1.1-4.5 0.7-1.3 1.7-2.3 3-3 1.3-0.7 2.7-1.1 4.4-1.1 2.1 0 3.9 0.5 5.4 1.6 1.5 1.1 2.5 2.6 3 4.5h-3.4c-0.3-1-0.9-1.8-1.7-2.3-0.8-0.5-1.9-0.8-3.1-0.8-1.7 0-3 0.6-4 1.7-1 1.1-1.5 2.7-1.5 4.7 0 2 0.5 3.6 1.5 4.7 1 1.1 2.3 1.7 4 1.7 1.2 0 2.3-0.3 3.1-0.8 0.8-0.5 1.4-1.3 1.7-2.3h3.4c-0.5 1.9-1.5 3.4-3 4.5-1.5 1.1-3.3 1.6-5.4 1.6-1.7 0-3.1-0.4-4.4-1.1-1.3-0.7-2.3-1.7-3-3-0.7-1.3-1.1-2.8-1.1-4.5z" fill="#5E4B9F" />
            <path d="M75 16.5h3.2v16h-3.2v-16z" fill="#5E4B9F" />
            <path d="M85 16.5h3.2v2.7c0.6-1 1.4-1.7 2.3-2.2 0.9-0.5 2-0.8 3.2-0.8 1.9 0 3.4 0.6 4.6 1.7 1.2 1.1 1.7 2.8 1.7 5v9.6h-3.2v-9c0-1.5-0.4-2.6-1.1-3.4-0.7-0.8-1.7-1.2-3-1.2-1.3 0-2.4 0.4-3.2 1.3-0.8 0.9-1.2 2.1-1.2 3.6v8.7h-3.2v-16z" fill="#5E4B9F" />
            <path d="M105 25c0-1.7 0.4-3.2 1.1-4.5 0.7-1.3 1.7-2.3 3-3 1.3-0.7 2.7-1.1 4.4-1.1 2.1 0 3.9 0.5 5.4 1.6 1.5 1.1 2.5 2.6 3 4.5h-3.4c-0.3-1-0.9-1.8-1.7-2.3-0.8-0.5-1.9-0.8-3.1-0.8-1.7 0-3 0.6-4 1.7-1 1.1-1.5 2.7-1.5 4.7 0 2 0.5 3.6 1.5 4.7 1 1.1 2.3 1.7 4 1.7 1.2 0 2.3-0.3 3.1-0.8 0.8-0.5 1.4-1.3 1.7-2.3h3.4c-0.5 1.9-1.5 3.4-3 4.5-1.5 1.1-3.3 1.6-5.4 1.6-1.7 0-3.1-0.4-4.4-1.1-1.3-0.7-2.3-1.7-3-3-0.7-1.3-1.1-2.8-1.1-4.5z" fill="#5E4B9F" />
            <path d="M30 30l-10 5V15l10-5v20z" fill="#FF6B35" />
          </svg>
        </div>
        <div className="flex items-center">
          <button className="mr-4 relative cursor-pointer">
            <FontAwesomeIcon icon={faBell} className="text-gray-600 text-xl" />
          </button>
          <div className="flex items-center cursor-pointer">
            <div className="w-10 h-10 bg-gray-400 rounded-full overflow-hidden mr-2"></div>
            <div className="mr-2">
              <div className="text-sm font-medium">John Doe</div>
              <div className="text-xs text-gray-500">Agent (DP - 3421061)</div>
            </div>
            <FontAwesomeIcon icon={faChevronDown} className="text-gray-500 text-xs" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm h-[calc(100vh)] fixed z-10  left-0 top-[0px]">
          <nav className="py-4">
            <ul>
              <li>
                <a href="#" className="flex items-center px-6 py-3 ">
                  <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10">
                    <path d="M44.2 19.8c-1.1-1.4-2.6-2.1-4.5-2.1-1.9 0-3.4 0.7-4.5 2.1-1.1 1.4-1.7 3.2-1.7 5.4 0 2.2 0.6 4 1.7 5.4 1.1 1.4 2.6 2.1 4.5 2.1 1.9 0 3.4-0.7 4.5-2.1 1.1-1.4 1.7-3.2 1.7-5.4 0-2.2-0.6-4-1.7-5.4z" fill="#5E4B9F" />
                    <path d="M30 10l-10 5 10 5 10-5-10-5z" fill="#FF6B35" />
                    <path d="M50 25c0-1.7 0.4-3.2 1.1-4.5 0.7-1.3 1.7-2.3 3-3 1.3-0.7 2.7-1.1 4.4-1.1 2.1 0 3.9 0.5 5.4 1.6 1.5 1.1 2.5 2.6 3 4.5h-3.4c-0.3-1-0.9-1.8-1.7-2.3-0.8-0.5-1.9-0.8-3.1-0.8-1.7 0-3 0.6-4 1.7-1 1.1-1.5 2.7-1.5 4.7 0 2 0.5 3.6 1.5 4.7 1 1.1 2.3 1.7 4 1.7 1.2 0 2.3-0.3 3.1-0.8 0.8-0.5 1.4-1.3 1.7-2.3h3.4c-0.5 1.9-1.5 3.4-3 4.5-1.5 1.1-3.3 1.6-5.4 1.6-1.7 0-3.1-0.4-4.4-1.1-1.3-0.7-2.3-1.7-3-3-0.7-1.3-1.1-2.8-1.1-4.5z" fill="#5E4B9F" />
                    <path d="M75 16.5h3.2v16h-3.2v-16z" fill="#5E4B9F" />
                    <path d="M85 16.5h3.2v2.7c0.6-1 1.4-1.7 2.3-2.2 0.9-0.5 2-0.8 3.2-0.8 1.9 0 3.4 0.6 4.6 1.7 1.2 1.1 1.7 2.8 1.7 5v9.6h-3.2v-9c0-1.5-0.4-2.6-1.1-3.4-0.7-0.8-1.7-1.2-3-1.2-1.3 0-2.4 0.4-3.2 1.3-0.8 0.9-1.2 2.1-1.2 3.6v8.7h-3.2v-16z" fill="#5E4B9F" />
                    <path d="M105 25c0-1.7 0.4-3.2 1.1-4.5 0.7-1.3 1.7-2.3 3-3 1.3-0.7 2.7-1.1 4.4-1.1 2.1 0 3.9 0.5 5.4 1.6 1.5 1.1 2.5 2.6 3 4.5h-3.4c-0.3-1-0.9-1.8-1.7-2.3-0.8-0.5-1.9-0.8-3.1-0.8-1.7 0-3 0.6-4 1.7-1 1.1-1.5 2.7-1.5 4.7 0 2 0.5 3.6 1.5 4.7 1 1.1 2.3 1.7 4 1.7 1.2 0 2.3-0.3 3.1-0.8 0.8-0.5 1.4-1.3 1.7-2.3h3.4c-0.5 1.9-1.5 3.4-3 4.5-1.5 1.1-3.3 1.6-5.4 1.6-1.7 0-3.1-0.4-4.4-1.1-1.3-0.7-2.3-1.7-3-3-0.7-1.3-1.1-2.8-1.1-4.5z" fill="#5E4B9F" />
                    <path d="M30 30l-10 5V15l10-5v20z" fill="#FF6B35" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faHome} className="mr-3 text-gray-500" />
                  <span>Home</span>
                  <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faUserFriends} className="mr-3 text-gray-500" />
                  <span>Lead</span>
                  <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faBriefcase} className="mr-3 text-gray-500" />
                  <span>Business</span>
                  <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faFileAlt} className="mr-3 text-gray-500" />
                  <span>Claim</span>
                  <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faGraduationCap} className="mr-3 text-gray-500" />
                  <span>Learn</span>
                  <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                  <FontAwesomeIcon icon={faQuestionCircle} className="mr-3 text-gray-500" />
                  <span>Help</span>
                  <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-6">
       <KycVerify/>

         
        </main>
      </div>
    </div>
  );
};

export default profile;