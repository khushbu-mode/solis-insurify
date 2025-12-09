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
import { useGetProfileAgentQuery } from '../../redux/api/profileApi';
import { usePathname } from 'next/navigation';

const menuItems = [
  { icon: faHome, label: 'Home', children: [{ label: 'Dashboard', href: '/agent' }] },
  { icon: faUserFriends, label: 'Lead', children: [{ label: 'Option 1', href: 'leads' }, { label: 'Option 2', href: '#' }] },
  { icon: faBriefcase, label: 'Business', children: [{ label: 'Overview', href: '#' }, { label: 'Reports', href: '#' }, { label: 'Settings', href: '#' }] },
  { icon: faFileAlt, label: 'Claim', children: [{ label: 'New Claim', href: '#' }, { label: 'Track Claim', href: '#' }] },
  { icon: faGraduationCap, label: 'Learn', children: [{ label: 'Courses', href: '#' }, { label: 'Webinars', href: '#' }] },
  { icon: faQuestionCircle, label: 'Help', children: [{ label: 'FAQs', href: '#' }, { label: 'Support', href: '#' }] },
];

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const pathname = usePathname();

  // Fetch profile data to check KYC status
  const { data: profileData } = useGetProfileAgentQuery();

  // Check if user has visited agent dashboard
  const hasVisitedDashboard = typeof window !== 'undefined'
    ? localStorage.getItem('hasVisitedAgentDashboard') === 'true'
    : false;

  // Pages where sidebar should ALWAYS be disabled
  const alwaysRestrictedPages = pathname === '/profile/MainProfile' ||
                                pathname === '/agent-profile' ||
                                pathname?.includes('/verification') ||
                                pathname?.includes('/add-bank-details') ||
                                pathname === '/kyc' ||
                                pathname === '/kyc-verification' ||
                                pathname === '/agent/training/life' ||
                                pathname === '/agent/training/life/start-assessment';

  // Sidebar is restricted on always restricted pages
  const isRestrictedUser = alwaysRestrictedPages;

  const toggleMenu = (label) =>
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));

  const handleSidebarToggle = () => setSidebarOpen((prev) => !prev);

  // Set localStorage flag when user visits /agent dashboard
  useEffect(() => {
    if (typeof window !== 'undefined' && pathname === '/agent') {
      localStorage.setItem('hasVisitedAgentDashboard', 'true');
    }
  }, [pathname]);

  // Track desktop breakpoint (important for SSR-safe rendering)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // ❗ Fields disabled for new/signup users
  const restrictedLabels = ['Home', 'Lead', 'Business', 'Claim', 'Learn', 'Help'];

  // Add disabled flags to menu items
  const finalMenuItems = menuItems.map((item) => ({
    ...item,
    disabled: isRestrictedUser && restrictedLabels.includes(item.label),
  }));

  return (
    <>
      {/* Hamburger Button (Mobile + Tablet) */}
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
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white shadow-sm z-20 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        aria-hidden={!isDesktop && !sidebarOpen}
      >
        <nav className="py-4">
          <ul>
            {/* Logo + Close Button */}
            {/* <li className="flex items-center justify-between px-4"> */}
              {/* <a href="/agent-profile" className="flex items-center font-bold text-purple-700">
                <img src="/logo/Insurify_logo.png" alt="Insurify" height={30} />
              </a> */}

              {/* <button
                className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
                onClick={handleSidebarToggle}
                aria-label="Close sidebar"
              >
                <FontAwesomeIcon icon={faTimes} size="lg" />
              </button>
            </li> */}

            {/* Sidebar Menu Items */}
            {finalMenuItems.map(({ icon, label, children, disabled }) => (
              <li key={label}>
                <button
                  onClick={() => !disabled && children && toggleMenu(label)}
                  disabled={disabled}
                  className={`w-full flex items-center px-6 py-3 
                    ${
                      disabled
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <FontAwesomeIcon
                    icon={icon}
                    className={`mr-3 ${disabled ? 'text-gray-300' : 'text-gray-500'}`}
                  />
                  <span className="flex-1 text-left">{label}</span>

                  {children && !disabled && (
                    <FontAwesomeIcon
                      icon={openMenus[label] ? faChevronDown : faChevronRight}
                      className="text-xs text-gray-400"
                    />
                  )}
                </button>

                {/* Child Menu (Only if not disabled) */}
                {children && openMenus[label] && !disabled && (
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

      {/* Drawer Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-10 lg:hidden"
          onClick={handleSidebarToggle}
          aria-hidden="true"
        />
      )}
    </>
  );
}
