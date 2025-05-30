'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faHome, faUserFriends, faBriefcase, faFileAlt, faGraduationCap, faQuestionCircle, faChevronRight
} from '@fortawesome/free-solid-svg-icons';

const menuItems = [
    { icon: faHome, label: 'Home' },
    { icon: faUserFriends, label: 'Lead' },
    { icon: faBriefcase, label: 'Business' },
    { icon: faFileAlt, label: 'Claim' },
    { icon: faGraduationCap, label: 'Learn' },
    { icon: faQuestionCircle, label: 'Help' },
];

const Sidebar = () => (
    <aside className="w-64 bg-white shadow-sm h-[100vh] fixed z-30 left-0 top-0">
        <nav className="py-4">
            <ul>
                <li>
                    <a href="" className="flex items-center px-6 py-3 font-bold text-purple-700">
                        <img
                            src="/logo/Insurify_logo.png"
                            alt="My Logo"
                            // width={120}
                            height={40}
                        />
                    </a>
                </li>
                {menuItems.map(({ icon, label }) => (
                    <li key={label}>
                        <a href="#" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
                            <FontAwesomeIcon icon={icon} className="mr-3 text-gray-500" />
                            <span>{label}</span>
                            <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs text-gray-400" />
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    </aside>
);

export default Sidebar;
