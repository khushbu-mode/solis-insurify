'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faChevronDown } from '@fortawesome/free-solid-svg-icons';

const Header = () => (
    <header className="bg-white shadow-sm flex justify-between items-center z-20 px-6 py-3">
        <div className="flex items-center">
            {/* Replace with a reusable Logo component */}
            <span className="font-bold text-xl text-purple-700">LOGO</span>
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
);

export default Header;
