'use client';

import { useState } from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {faHome,faUserFriends,faBriefcase,faFileAlt,faGraduationCap,faQuestionCircle,faChevronRight,faChevronDown} from '@fortawesome/free-solid-svg-icons';



const menuItems = [
  {
    icon: faHome,
    label: 'Home',
    children: [
      { label: 'Dashboard', href: '/agent/profile' },
      // { label: 'Notifications', href: '#' },
    ],
  },
  {
    icon: faUserFriends,
    label: 'Lead',
    children: [
      { label: 'New Lead', href: '#' },
      { label: 'Lead History', href: '#' },
    ],
  },
  {
    icon: faBriefcase,
    label: 'Business',
    children: [
      { label: 'Overview', href: '#' },
      { label: 'Reports', href: '#' },
      { label: 'Settings', href: '#' },
    ],
  },
  {
    icon: faFileAlt,
    label: 'Claim',
    children: [
      { label: 'New Claim', href: '#' },
      { label: 'Track Claim', href: '#' },
    ],
  },
  {
    icon: faGraduationCap,
    label: 'Learn',
    children: [
      { label: 'Courses', href: '#' },
      { label: 'Webinars', href: '#' },
    ],
  },
  {
    icon: faQuestionCircle,
    label: 'Help',
    children: [
      { label: 'FAQs', href: '#' },
      { label: 'Support', href: '#' },
    ],
  },
];

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (label) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <aside className="w-64 bg-white shadow-sm h-[100vh] fixed z-30 left-0 top-0 overflow-y-auto">
      <nav className="py-4">
        <ul>
          <li>
            <a href="/agent/profile" className="flex items-center px-6 py-3 font-bold text-purple-700">
              <img src="/logo/Insurify_logo.png" alt="My Logo" height={40} />
            </a>
          </li>
          {menuItems.map(({ icon, label, children }) => (
            <li key={label}>
              <button
                onClick={() => children && toggleMenu(label)}
                className="w-full flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 focus:outline-none"
              >
                <FontAwesomeIcon icon={icon} className="mr-3 text-gray-500" />
                <span className="flex-1 text-left">{label}</span>
                {children && (
                  <FontAwesomeIcon
                    icon={openMenus[label] ? faChevronDown : faChevronRight}
                    className="text-xs text-gray-400"
                  />
                )}
              </button>

              {children && openMenus[label] && (
                <ul className="ml-10 text-sm text-gray-600">
                  {children.map((child) => (
                    <li key={child.label}>
                      <a
                        href={child.href}
                        className="block px-4 py-2 hover:bg-gray-100 rounded"
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
