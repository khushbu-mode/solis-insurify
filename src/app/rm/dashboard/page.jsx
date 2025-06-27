'use client';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faHome,
    faBriefcase,
    faSyncAlt,
    faChartLine,
    faTasks,
    faFileAlt,
    faTrophy,
    faQuestionCircle,
    faChevronRight
} from '@fortawesome/free-solid-svg-icons';
import Dashboard from '@components/agent/Dashboard';


const App = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [agentSearchTerm, setAgentSearchTerm] = useState('');

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleAgentSearch = (e) => {
        setAgentSearchTerm(e.target.value);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow-sm py-3 px-6 flex items-center justify-between">
                <div className="flex items-center">
                    <div className="text-2xl font-bold text-blue-600">
                        <span className="text-blue-700">SOLIS</span>
                        <span className="text-orange-500">INSURIfy</span>
                    </div>
                </div>

                <div className="relative w-96">
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <i className="fas fa-search"></i>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md flex items-center space-x-2 !rounded-button whitespace-nowrap cursor-pointer">
                        <i className="fas fa-plus-circle"></i>
                        <span>Add Agent</span>
                    </button>

                    <div className="text-gray-600 cursor-pointer">
                        <i className="fas fa-bell text-xl"></i>
                    </div>

                    <div className="flex items-center space-x-2 cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-orange-100 overflow-hidden flex items-center justify-center">
                            <img
                                src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Indian%20businessman%20in%20formal%20attire%20with%20friendly%20smile%2C%20high%20quality%20portrait%20photo%2C%20professional%20lighting%2C%20neutral%20background&width=40&height=40&seq=1&orientation=squarish"
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <div className="font-medium">Sumit Kumar</div>
                            <div className="text-xs text-gray-500">R-Manager (DP - 344521)</div>
                        </div>
                        <i className="fas fa-chevron-down text-gray-500"></i>
                    </div>
                </div>
            </header>
            <div className='flex'>

                <aside className="w-60 bg-white shadow-sm h-[calc(100vh)] ">
                    <nav className="py-4">
                        <ul>
                            <li className="px-4 py-3 flex items-center space-x-3 bg-blue-50 text-blue-700 border-l-4 border-blue-700 cursor-pointer">
                                <FontAwesomeIcon icon={faHome} />
                                <span className="font-medium">Dashboard</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faBriefcase} />
                                <span>New business</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faSyncAlt} />
                                <span>Renewal</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faChartLine} />
                                <span>Performance</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faTasks} />
                                <span>Goal Sheet</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faFileAlt} />
                                <span>Report</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faTrophy} />
                                <span>Contest</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                            <li className="px-4 py-3 flex items-center space-x-3 text-gray-700 hover:bg-gray-50 cursor-pointer">
                                <FontAwesomeIcon icon={faQuestionCircle} />
                                <span>Help</span>
                                <FontAwesomeIcon icon={faChevronRight} className="ml-auto text-xs" />
                            </li>
                        </ul>
                    </nav>
                </aside>
                <Dashboard />
            </div>

        </div>
    );
};

export default App;
