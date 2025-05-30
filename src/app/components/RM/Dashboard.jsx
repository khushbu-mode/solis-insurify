'use client';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faArrowUp,
    faArrowDown,
    faFileAlt,
    faRupeeSign,
    faSyncAlt,
    faUsers,
    faPhone,
    faEye,
    faClock,
    faHome,
    faChevronDown,
    faChevronRight,
    faSearch,
} from '@fortawesome/free-solid-svg-icons';
import AgentTable from './AgentTable';

// components/KycTabButton.jsx

const KycTabButton = ({ active, label, icon, color, onClick }) => {
    const baseColor = color === 'orange' ? 'orange' : 'blue';

    return (
        <button
            className={`flex flex-col items-center flex-1 py-2 rounded transition border-b ${active
                ? `border-${baseColor}-500 text-${baseColor}-600 font-semibold`
                : 'border-transparent text-gray-600'
                }`}
            onClick={onClick}
        >
            <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-1"
                style={{ background: '#F3F4F6' }}
            >
                <FontAwesomeIcon
                    icon={icon}
                    className={active ? `text-${baseColor}-500` : 'text-gray-400'}
                />
            </div>
            <span className="text-xs">{label}</span>
        </button>
    );
};





const StatCard=({
    title,
    value,
    icon,
    iconColor,
    trendIcon,
    trendText,
    trendColor = 'text-green-500',
    className = '',
}) => (
    <div className={`bg-white rounded-lg shadow-sm p-5 relative ${className}`}>
        <div className="text-gray-500 mb-1">{title}</div>
        <div className="text-3xl font-bold mb-2">{value}</div>
        {trendText && (
            <div className={`flex items-center ${trendColor} text-sm`}>
                {trendIcon && <FontAwesomeIcon icon={trendIcon} className="mr-1" />}
                <span>{trendText}</span>
            </div>
        )}
        <div className={`absolute top-5 right-5 ${iconColor}`}>
            <FontAwesomeIcon icon={icon} className="text-xl" />
        </div>
    </div>
);

const Dashboard= () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [agentSearchTerm, setAgentSearchTerm] = useState('');
    const [kycTab, setKycTab] = useState<'recent' | 'pending'>('recent');

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleAgentSearch = (e) => {
        setAgentSearchTerm(e.target.value);
    };
    const agents = [
        { name: "Kundan Kumar", code: "AG2025001", totalPremium: "₹2,15,000", issuedPremium: "₹1,10,000" },
        { name: "Abhey Kumar", code: "AG2025002", totalPremium: "₹6,25,000", issuedPremium: "₹3,25,000" },
        { name: "Abhishek Verma", code: "AG2025003", totalPremium: "₹5,26,000", issuedPremium: "₹2,29,000" },
        { name: "Mahesh Aggarwal", code: "AG2025004", totalPremium: "₹5,15,000", issuedPremium: "₹2,25,000" },
        { name: "Rahul Sharma", code: "AG2025005", totalPremium: "₹4,55,000", issuedPremium: "₹2,16,000" },
        { name: "Suresh Singh", code: "AG2025006", totalPremium: "₹3,45,000", issuedPremium: "₹1,75,000" },
        { name: "Ramesh Yadav", code: "AG2025007", totalPremium: "₹2,85,000", issuedPremium: "₹1,50,000" },
        { name: "Rajesh Kumar", code: "AG2025008", totalPremium: "₹2,20,000", issuedPremium: "₹1,00,000" },
        { name: "Anil Gupta", code: "AG2025009", totalPremium: "₹1,95,000", issuedPremium: "₹90,000" },
        { name: "Vikram Singh", code: "AG2025010", totalPremium: "₹1,75,000", issuedPremium: "₹80,000" },
    ];

    return (
        <main className="flex-1 p-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Overview</h1>

                <div className="grid grid-cols-4 gap-6">
                    <StatCard
                        title="Total Policies"
                        value={70}
                        icon={faFileAlt}
                        iconColor="text-orange-500"
                        trendIcon={faArrowUp}
                        trendText="12% from last month"
                        trendColor="text-green-500"
                    />
                    <StatCard
                        title="Total Premium"
                        value="₹2,20,00,000"
                        icon={faRupeeSign}
                        iconColor="text-green-500"
                        trendIcon={faArrowUp}
                        trendText="12% from last month"
                        trendColor="text-green-500"
                    />
                    <StatCard
                        title="Total Renewals"
                        value="14%"
                        icon={faSyncAlt}
                        iconColor="text-red-500"
                        trendIcon={faArrowDown}
                        trendText="5% from last month"
                        trendColor="text-red-500"
                    />
                    <StatCard
                        title="Active Agents"
                        value={24}
                        icon={faUsers}
                        iconColor="text-blue-500"
                        trendIcon={faArrowUp}
                        trendText="5% from last month"
                        trendColor="text-green-500"
                    />
                </div>
            </div>

            <div className="flex space-x-6 ">
                {/* Top Performing Agents */}
                <div className="flex-1 p-2 bg-white rounded">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Top Performing Agents</h2>
                        <a href="#" className="text-orange-500 hover:underline text-sm">View All</a>
                    </div>

                    <div className="mb-4 relative">
                        <input
                            type="text"
                            placeholder="Search Agent name or Code"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            value={agentSearchTerm}
                            onChange={handleAgentSearch}
                        />
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                            <FontAwesomeIcon icon={faSearch} />
                        </div>
                    </div>

                    <div className="flex justify-end mb-4">
                        <div className="relative w-32">
                            <button className="w-full flex items-center justify-between bg-white border border-gray-300 rounded-md px-3 py-2 text-sm !rounded-button whitespace-nowrap cursor-pointer">
                                <span>Top</span>
                                <FontAwesomeIcon icon={faChevronDown} className="ml-2" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <AgentTable agents={agents} />
                    </div>
                </div>

                {/* KYC Verification */}
                <div className="w-96 bg-white rounded p-2">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">KYC Verification</h2>

                    <div className="flex justify-between mb-6">
                        <KycTabButton
                            active={kycTab === 'recent'}
                            label="Recent"
                            icon={faClock}
                            color="orange"
                            onClick={() => setKycTab('recent')}
                        />
                        <KycTabButton
                            active={kycTab === 'pending'}
                            label="Pending KYC"
                            icon={faHome}
                            color="blue"
                            onClick={() => setKycTab('pending')}
                        />
                    </div>

                    <div className="space-y-4">
                        {/* KYC Card 1 */}
                        <div className="bg-white rounded-lg shadow-sm p-4">
                            <div className="flex justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                                        <img
                                            src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Indian%20businessman%20in%20formal%20attire%20with%20friendly%20smile%2C%20high%20quality%20portrait%20photo%2C%20professional%20lighting%2C%20neutral%20background&width=32&height=32&seq=2&orientation=squarish"
                                            alt="Agent"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-medium">Rajesh Verma</span>
                                </div>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">New Added</span>
                            </div>

                            <div className="flex space-x-2 mb-2">
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Aadhaar</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">PAN</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Bank</span>
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <span className="text-orange-500">Pending KYC</span>
                                <FontAwesomeIcon icon={faChevronRight} className="text-orange-500" />
                            </div>
                        </div>

                        {/* KYC Card 2 */}
                        <div className="bg-white rounded-lg shadow-sm p-4">
                            <div className="flex justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                                        <img
                                            src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Indian%20businessman%20in%20formal%20attire%20with%20friendly%20smile%2C%20high%20quality%20portrait%20photo%2C%20professional%20lighting%2C%20neutral%20background&width=32&height=32&seq=3&orientation=squarish"
                                            alt="Agent"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-medium">Rajesh Verma</span>
                                </div>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">New Added</span>
                            </div>

                            <div className="flex space-x-2 mb-2">
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Aadhaar</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">PAN</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Bank</span>
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <span className="text-orange-500">Pending KYC</span>
                                <i className="fas fa-arrow-right text-orange-500"></i>
                            </div>
                        </div>

                        {/* KYC Card 3 */}
                        <div className="bg-white rounded-lg shadow-sm p-4">
                            <div className="flex justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                                        <img
                                            src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Indian%20businessman%20in%20formal%20attire%20with%20friendly%20smile%2C%20high%20quality%20portrait%20photo%2C%20professional%20lighting%2C%20neutral%20background&width=32&height=32&seq=4&orientation=squarish"
                                            alt="Agent"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-medium">Rajesh Verma</span>
                                </div>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">1 week ago</span>
                            </div>

                            <div className="flex space-x-2 mb-2">
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Aadhaar</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">PAN</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Bank</span>
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <span className="text-orange-500">Onboarded</span>
                                <i className="fas fa-arrow-right text-orange-500"></i>
                            </div>
                        </div>

                        {/* KYC Card 4 */}
                        <div className="bg-white rounded-lg shadow-sm p-4">
                            <div className="flex justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                                        <img
                                            src="https://readdy.ai/api/search-image?query=professional%20headshot%20of%20Indian%20businessman%20in%20formal%20attire%20with%20friendly%20smile%2C%20high%20quality%20portrait%20photo%2C%20professional%20lighting%2C%20neutral%20background&width=32&height=32&seq=5&orientation=squarish"
                                            alt="Agent"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-medium">Rajesh Verma</span>
                                </div>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">1 week ago</span>
                            </div>

                            <div className="flex space-x-2 mb-2">
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Aadhaar</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">PAN</span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Bank</span>
                            </div>

                            <div className="flex justify-between items-center text-sm">
                                <span className="text-orange-500">Onboarded</span>
                                <i className="fas fa-arrow-right text-orange-500"></i>
                            </div>
                        </div>

                        <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-md mt-4 !rounded-button whitespace-nowrap cursor-pointer">
                            View All Pending KYC
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Dashboard;