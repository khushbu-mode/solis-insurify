'use client';

import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faUserFriends,
  faBriefcase,
  faFileAlt,
  faGraduationCap,
  faQuestionCircle,
  faChevronRight,
  faChevronDown,
  faBars,
  faTimes,
} from '@fortawesome/free-solid-svg-icons';

const menuItems = [
  { icon: faHome, label: 'Home', children: [{ label: 'Dashboard', href: '/agent/profile' }] },
  { icon: faUserFriends, label: 'Lead', children: [{ label: 'New Lead', href: '#' }, { label: 'Lead History', href: '#' }] },
  { icon: faBriefcase, label: 'Business', children: [{ label: 'Overview', href: '#' }, { label: 'Reports', href: '#' }, { label: 'Settings', href: '#' }] },
  { icon: faFileAlt, label: 'Claim', children: [{ label: 'New Claim', href: '#' }, { label: 'Track Claim', href: '#' }] },
  { icon: faGraduationCap, label: 'Learn', children: [{ label: 'Courses', href: '#' }, { label: 'Webinars', href: '#' }] },
  { icon: faQuestionCircle, label: 'Help', children: [{ label: 'FAQs', href: '#' }, { label: 'Support', href: '#' }] },
];

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const toggleMenu = (label) =>
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));

  const handleSidebarToggle = () => setSidebarOpen((prev) => !prev);

  // Track desktop breakpoint so we can set aria-hidden correctly without SSR window issues
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      {/* Hamburger (mobile + tablet) */}
      {!sidebarOpen && (
        <button
          className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-white rounded shadow text-gray-700"
          onClick={handleSidebarToggle}
          aria-label="Open sidebar"
        >
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-sm z-30 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        aria-hidden={!isDesktop && !sidebarOpen}
      >
        <nav className="py-4">
          <ul>
            {/* Header (logo + close on < lg) */}
            <li className="flex items-center justify-between px-4">
              <a href="/agent/profile" className="flex items-center font-bold text-purple-700">
                <img src="/logo/Insurify_logo.png" alt="Insurify" height={30} />
              </a>

              <button
                className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
                onClick={handleSidebarToggle}
                aria-label="Close sidebar"
              >
                <FontAwesomeIcon icon={faTimes} size="lg" />
              </button>
            </li>

            {/* Menu items */}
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
                        <a href={child.href} className="block px-4 py-2 hover:bg-gray-100 rounded">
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

      {/* Overlay for drawer mode */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={handleSidebarToggle}
          aria-hidden="true"
        />
      )}
    </>
  );
}