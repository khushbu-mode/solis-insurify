'use client';

import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';
import { Chart } from 'react-chartjs-2'; 

const Dashboard = () => {
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [revenueDropdownOpen, setRevenueDropdownOpen] = useState(false);
    const [salesCategoryDropdownOpen, setSalesCategoryDropdownOpen] = useState(false);

    const toggleDropdown = (dropdown) => {
        if (dropdown === 'user') setUserDropdownOpen(!userDropdownOpen);
        if (dropdown === 'revenue') setRevenueDropdownOpen(!revenueDropdownOpen);
        if (dropdown === 'salesCategory') setSalesCategoryDropdownOpen(!salesCategoryDropdownOpen);
    };

    return (
        <div className="bg-gray-50 min-h-screen flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md hidden lg:block">
                <div className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <div className="font-pacifico text-2xl text-primary">logo</div>
                    </div>
                    <nav className="flex-1 overflow-y-auto custom-scrollbar p-4">
                        <div className="space-y-1">
                            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Main</div>
                            <a href="#" className="flex items-center px-3 py-2 text-sm font-medium rounded-button bg-primary bg-opacity-10 text-primary">
                                <div className="w-5 h-5 flex items-center justify-center mr-3">
                                    <i className="ri-dashboard-line"></i>
                                </div>
                                <span>Dashboard</span>
                            </a>
                            {/* Other links... */}
                        </div>
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Navigation */}
                <header className="bg-white shadow-sm z-10">
                    <div className="flex items-center justify-between h-16 px-4">
                        <div className="flex items-center">
                            <button className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none">
                                <div className="w-6 h-6 flex items-center justify-center">
                                    <i className="ri-menu-line"></i>
                                </div>
                            </button>
                        </div>
                        <div className="flex-1 px-4 lg:px-8">
                            <div className="relative max-w-md mx-auto lg:max-w-lg">
                                <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 border-none rounded-button bg-gray-100 focus:bg-white focus:ring-2 focus:ring-primary focus:outline-none text-sm" />
                            </div>
                        </div>
                        <div className="flex items-center">
                            <button className="p-2 rounded-full text-gray-600 hover:text-gray-900 focus:outline-none relative" onClick={() => toggleDropdown('user')}>
                                <div className="w-6 h-6 flex items-center justify-center">
                                    <i className="ri-notification-line"></i>
                                </div>
                                {userDropdownOpen && (
                                    <div className="dropdown-content right-0 mt-2">
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Your Profile</a>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a>
                                        <div className="border-t border-gray-100"></div>
                                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</a>
                                    </div>
                                )}
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50 p-4 lg:p-6">
                    <div className="max-w-7xl mx-auto">
                        {/* Page Header */}
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                            <p className="mt-1 text-sm text-gray-500">Overview of your business performance and activity</p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            {/* Example Card */}
                            <div className="bg-white rounded-lg shadow-sm p-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                                        <h3 className="text-2xl font-bold text-gray-900 mt-1">$24,567.89</h3>
                                    </div>
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary bg-opacity-10 text-primary">
                                        <i className="ri-money-dollar-circle-line ri-lg"></i>
                                    </div>
                                </div>
                            </div>
                            {/* Other cards... */}
                        </div>

                        {/* Charts Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                            <div className="bg-white rounded-lg shadow-sm p-5 lg:col-span-2">
                                <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
                                <Chart type="line" data={/* Your data here */} />
                            </div>
                            <div className="bg-white rounded-lg shadow-sm p-5">
                                <h3 className="text-lg font-semibold text-gray-900">Sales by Category</h3>
                                <Chart type="pie" data={/* Your data here */} />
                            </div>
                        </div>

                        {/* Recent Orders & Top Products */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Recent Orders */}
                            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
                                    <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark">View All</a>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {/* Example Row */}
                                            <tr>
                                                <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-900">#ORD-7652</td>
                                                <td className="px-5 py-4 whitespace-nowrap">Emma Rodriguez</td>
                                                <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">June 19, 2025</td>
                                                <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-900">$329.95</td>
                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Completed</span>
                                                </td>
                                            </tr>
                                            {/* Other rows... */}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Top Products */}
                            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
                                    <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark">View All</a>
                                </div>
                                <div className="p-5">
                                    {/* Example Product */}
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-12 w-12 bg-gray-100 rounded-lg overflow-hidden">
                                            <img src="https://example.com/product.jpg" alt="Product" className="h-full w-full object-cover" />
                                        </div>
                                        <div className="ml-4 flex-1">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-sm font-medium text-gray-900">Product Name</h4>
                                                <span className="text-sm font-medium text-gray-900">$99.99</span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Other products... */}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
