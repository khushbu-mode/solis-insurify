"use client"


import LayoutWithouSide from '@components/layouts/LayoutWithouSide';
import React, { useState } from 'react';

const PolicyListing = () => {
    const [selectedPolicyType, setSelectedPolicyType] = useState('Comprehensive');
    const [maxDiscount, setMaxDiscount] = useState(true);
    const [chooseOwnDiscount, setChooseOwnDiscount] = useState(false);
    const [discountValue, setDiscountValue] = useState('20');
    const [minimumIDV, setMinimumIDV] = useState(true);
    const [maximumIDV, setMaximumIDV] = useState(false);
    const [chooseOwnIDV, setChooseOwnIDV] = useState(false);
    const [mandatoryPACover, setMandatoryPACover] = useState(true);
    const [selectedInsurer, setSelectedInsurer] = useState('Digit');
    const [sortOption, setSortOption] = useState('Best match');

    return (
        <LayoutWithouSide>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}

                <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row">
                    {/* Left Sidebar */}
                    <div className="w-full md:w-64 md:mr-8 mb-6 md:mb-0">
                        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
                            <h2 className="font-medium text-gray-800 mb-4">Customize Policy</h2>

                            <div className="mb-6">
                            <div></div>
                                <h3 className="text-sm font-medium text-gray-700 mb-2">Policy Type</h3>
                                <div className="flex items-center mb-2">
                                    <input
                                        type="radio"
                                        id="comprehensive"
                                        name="policyType"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-full cursor-pointer"
                                        checked={selectedPolicyType === 'Comprehensive'}
                                        onChange={() => setSelectedPolicyType('Comprehensive')}
                                    />
                                    <label htmlFor="comprehensive" className="ml-2 text-sm text-gray-700 cursor-pointer">Comprehensive</label>
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        id="thirdParty"
                                        name="policyType"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-full cursor-pointer"
                                        checked={selectedPolicyType === 'Third Party'}
                                        onChange={() => setSelectedPolicyType('Third Party')}
                                    />
                                    <label htmlFor="thirdParty" className="ml-2 text-sm text-gray-700 cursor-pointer">Third Party</label>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-2">Cover Amount (IDV)</h3>
                                <div className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        id="minimumIDV"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        checked={minimumIDV}
                                        onChange={() => setMinimumIDV(!minimumIDV)}
                                    />
                                    <label htmlFor="minimumIDV" className="ml-2 text-sm text-gray-700 cursor-pointer">Minimum IDV</label>
                                </div>
                                <div className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        id="maximumIDV"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        checked={maximumIDV}
                                        onChange={() => setMaximumIDV(!maximumIDV)}
                                    />
                                    <label htmlFor="maximumIDV" className="ml-2 text-sm text-gray-700 cursor-pointer">Maximum IDV</label>
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="chooseOwnIDV"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        checked={chooseOwnIDV}
                                        onChange={() => setChooseOwnIDV(!chooseOwnIDV)}
                                    />
                                    <label htmlFor="chooseOwnIDV" className="ml-2 text-sm text-gray-700 cursor-pointer">Choose my own</label>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-2">Detariff Discount</h3>
                                <div className="flex items-center mb-2">
                                    <input
                                        type="checkbox"
                                        id="maxDiscount"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        checked={maxDiscount}
                                        onChange={() => setMaxDiscount(!maxDiscount)}
                                    />
                                    <label htmlFor="maxDiscount" className="ml-2 text-sm text-gray-700 cursor-pointer">Max Discount</label>
                                </div>
                                <div className="text-xs text-gray-500 mb-2 ml-6">
                                    Discount Tariff has been set for best discount from every insurer.
                                </div>
                                <div className="flex items-center mb-4">
                                    <input
                                        type="checkbox"
                                        id="chooseOwnDiscount"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        checked={chooseOwnDiscount}
                                        onChange={() => setChooseOwnDiscount(!chooseOwnDiscount)}
                                    />
                                    <label htmlFor="chooseOwnDiscount" className="ml-2 text-sm text-gray-700 cursor-pointer">Choose my own</label>
                                </div>

                                <div className="flex items-center">
                                    <div className="text-sm text-gray-700 mr-2">Discount</div>
                                    <div className="relative flex items-center flex-1">
                                        <input
                                            type="text"
                                            className="border border-gray-300 rounded-md py-1 px-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            value={discountValue}
                                            onChange={(e) => setDiscountValue(e.target.value)}
                                        />
                                        <span className="absolute right-3 text-gray-500">%</span>
                                    </div>
                                </div>

                                <div className="mt-3 bg-yellow-50 p-2 rounded-md text-xs text-gray-700">
                                    Custom detariff discount is available for Reliance, Magma, Digit.
                                </div>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-medium text-gray-700">Accessories</h3>
                                    <button className="text-gray-500 hover:text-gray-700 cursor-pointer">
                                        <i className="fas fa-plus"></i>
                                    </button>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-700 mb-2">Add ONS</h3>
                                <div className="space-y-2">
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        PA Owner Driver
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Zero Depreciation
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Engine protect
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Consumable
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Return to invoice
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Road Side Assistance
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Employee Legal Liability
                                    </div>
                                    <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        Employee Legal Liability
                                    </div>
                                    <div className="relative border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                        <div className="flex items-center justify-between">
                                            <span>Select Passenger PA Cover</span>
                                            <i className="fas fa-chevron-down text-gray-500"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-2">Discount</h3>
                                <div className="relative border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50 mb-2">
                                    <div className="flex items-center justify-between">
                                        <span>Voluntary Deductible</span>
                                        <i className="fas fa-chevron-down text-gray-500"></i>
                                    </div>
                                </div>
                                <div className="border border-gray-300 rounded-md p-2 text-sm text-gray-700 cursor-pointer hover:bg-gray-50">
                                    TPPD
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                            <div className="flex justify-between items-center mb-4">
                                <h1 className="text-xl font-medium text-gray-800">5 Comprehensive Motor Quotes for Hero Honda Passion Pro</h1>
                                <button className="border border-blue-600 text-blue-600 rounded-md px-4 py-1 text-sm flex items-center !rounded-button whitespace-nowrap cursor-pointer">
                                    Share <i className="fas fa-share-alt ml-2"></i>
                                </button>
                            </div>
                            <div className="text-sm text-gray-600 mb-6">Order ID - MTP4562</div>

                            <div className="border-t border-gray-200 pt-4">
                                <h3 className="text-sm font-medium text-gray-700 mb-2">Vehicle Details</h3>
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-600">
                                        DLSSAK9294, Hero Honda Passion Pro 2013 Petrol, Kick Start Disc Brake Spoke Wheel (97 CC)
                                    </div>
                                    <button className="text-orange-500 cursor-pointer">
                                        <i className="fas fa-edit mr-1"></i> Edit
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="mandatoryPACover"
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                        checked={mandatoryPACover}
                                        onChange={() => setMandatoryPACover(!mandatoryPACover)}
                                    />
                                    <label htmlFor="mandatoryPACover" className="ml-2 text-sm text-gray-700 cursor-pointer">I need a mandatory PA Owner Drive Cover</label>
                                </div>
                                <a href="#" className="text-blue-600 text-sm">Learn More</a>
                            </div>

                            <div className="mt-4 flex items-center text-orange-500 text-sm">
                                <i className="fas fa-list-ul mr-2"></i>
                                <span>Check Activity Points</span>
                            </div>
                        </div>

                        <div className="flex justify-end mb-4">
                            <div className="relative">
                                <select
                                    className="appearance-none border border-gray-300 rounded-md py-2 pl-3 pr-10 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm cursor-pointer"
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                >
                                    <option>Best match</option>
                                    <option>Lowest price</option>
                                    <option>Highest price</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                    <i className="fas fa-chevron-down text-xs"></i>
                                </div>
                            </div>
                        </div>

                        {/* Quote Cards */}
                        <div className="space-y-6">
                            {/* Digit Quote */}
                            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                                <div className="flex flex-col lg:flex-row">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="bg-orange-50 text-orange-700 text-xs px-3 py-1 rounded-full">Best Match</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Lowest Price</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">No Cheque</span>
                                        </div>

                                        <div className="mb-4">
                                            <img src="https://readdy.ai/api/search-image?query=Digit%20insurance%20company%20logo%2C%20professional%2C%20corporate%2C%20blue%20color%20scheme%2C%20clean%20design%2C%20white%20background%2C%20vector%20style%20logo&width=120&height=40&seq=3&orientation=landscape" alt="Digit Insurance" className="h-8" />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Cover Amount (IDV)</div>
                                                <div className="text-base font-medium">₹ 16,320</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Cashless Garages</div>
                                                <div className="text-base font-medium text-green-600">Available</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Discounts</div>
                                                <div className="text-base font-medium">Detariff Discount - 75%</div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Add ons:</div>
                                                <div className="text-base">Digit CPA Cover</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Accessories:</div>
                                                <div className="text-base">None</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Points</div>
                                                <div className="text-base font-medium text-orange-500">354</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:w-48 flex flex-col items-center justify-center mt-4 lg:mt-0 lg:ml-6 lg:border-l lg:border-gray-200 lg:pl-6">
                                        <div className="text-2xl font-bold mb-4">₹ 1,298</div>
                                        <button className="bg-blue-700 text-white rounded-md px-8 py-2 w-full !rounded-button whitespace-nowrap cursor-pointer">Buy</button>
                                        <a href="#" className="text-orange-500 text-sm mt-2">Details</a>
                                    </div>
                                </div>
                            </div>

                            {/* Reliance Quote */}
                            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                                <div className="flex flex-col lg:flex-row">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Best Match</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Lowest Price</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">No Cheque</span>
                                        </div>

                                        <div className="mb-4">
                                            <img src="https://readdy.ai/api/search-image?query=Reliance%20General%20Insurance%20company%20logo%2C%20professional%2C%20corporate%2C%20blue%20color%20scheme%2C%20clean%20design%2C%20white%20background%2C%20vector%20style%20logo&width=120&height=40&seq=4&orientation=landscape" alt="Reliance Insurance" className="h-8" />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Cover Amount (IDV)</div>
                                                <div className="text-base font-medium">₹ 16,320</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Cashless Garages</div>
                                                <div className="text-base font-medium text-green-600">Available</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Discounts</div>
                                                <div className="text-base font-medium">Detariff Discount - 75%</div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Add ons:</div>
                                                <div className="text-base">Digit CPA Cover</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Accessories:</div>
                                                <div className="text-base">None</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Points</div>
                                                <div className="text-base font-medium text-orange-500">321</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:w-48 flex flex-col items-center justify-center mt-4 lg:mt-0 lg:ml-6 lg:border-l lg:border-gray-200 lg:pl-6">
                                        <div className="text-2xl font-bold mb-4">₹ 1,497</div>
                                        <button className="bg-blue-700 text-white rounded-md px-8 py-2 w-full !rounded-button whitespace-nowrap cursor-pointer">Buy</button>
                                        <a href="#" className="text-orange-500 text-sm mt-2">Details</a>
                                    </div>
                                </div>
                            </div>

                            {/* Chola MS Quote */}
                            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                                <div className="flex flex-col lg:flex-row">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Best Match</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Lowest Price</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">No Cheque</span>
                                        </div>

                                        <div className="mb-4">
                                            <img src="https://readdy.ai/api/search-image?query=Chola%20MS%20insurance%20company%20logo%2C%20professional%2C%20corporate%2C%20red%20color%20scheme%2C%20clean%20design%2C%20white%20background%2C%20vector%20style%20logo&width=120&height=40&seq=5&orientation=landscape" alt="Chola MS Insurance" className="h-8" />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Cover Amount (IDV)</div>
                                                <div className="text-base font-medium">₹ 16,320</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Cashless Garages</div>
                                                <div className="text-base font-medium text-green-600">Available</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Discounts</div>
                                                <div className="text-base font-medium">Detariff Discount - 75%</div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Add ons:</div>
                                                <div className="text-base">Digit CPA Cover</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Accessories:</div>
                                                <div className="text-base">None</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Points</div>
                                                <div className="text-base font-medium text-orange-500">126</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:w-48 flex flex-col items-center justify-center mt-4 lg:mt-0 lg:ml-6 lg:border-l lg:border-gray-200 lg:pl-6">
                                        <div className="text-2xl font-bold mb-4">₹ 1,558</div>
                                        <button className="bg-blue-700 text-white rounded-md px-8 py-2 w-full !rounded-button whitespace-nowrap cursor-pointer">Buy</button>
                                        <a href="#" className="text-orange-500 text-sm mt-2">Details</a>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                                <div className="mb-4">
                                    <h3 className="text-sm font-medium text-gray-700 mb-2">Select insurer for CPA cover:</h3>
                                    <div className="flex items-center space-x-4">
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="digitInsurer"
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                                checked={selectedInsurer === 'Digit'}
                                                onChange={() => setSelectedInsurer('Digit')}
                                            />
                                            <label htmlFor="digitInsurer" className="ml-2 text-sm text-gray-700 cursor-pointer">Digit</label>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                type="checkbox"
                                                id="cholaInsurer"
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                                                checked={selectedInsurer === 'Cholamandalam MS'}
                                                onChange={() => setSelectedInsurer('Cholamandalam MS')}
                                            />
                                            <label htmlFor="cholaInsurer" className="ml-2 text-sm text-gray-700 cursor-pointer">Cholamandalam MS</label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bajaj Allianz Quote */}
                            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                                <div className="flex flex-col lg:flex-row">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Best Match</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">Lowest Price</span>
                                            <span className="bg-gray-50 text-gray-700 text-xs px-3 py-1 rounded-full">No Cheque</span>
                                        </div>

                                        <div className="mb-4">
                                            <img src="https://readdy.ai/api/search-image?query=Bajaj%20Allianz%20insurance%20company%20logo%2C%20professional%2C%20corporate%2C%20blue%20color%20scheme%2C%20clean%20design%2C%20white%20background%2C%20vector%20style%20logo&width=120&height=40&seq=6&orientation=landscape" alt="Bajaj Allianz Insurance" className="h-8" />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Cover Amount (IDV)</div>
                                                <div className="text-base font-medium">₹ 16,320</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Cashless Garages</div>
                                                <div className="text-base font-medium text-green-600">Available</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Discounts</div>
                                                <div className="text-base font-medium">Detariff Discount - 75%</div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <div className="text-sm text-gray-500">Add ons:</div>
                                                <div className="text-base">Digit CPA Cover</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Accessories:</div>
                                                <div className="text-base">None</div>
                                            </div>
                                            <div>
                                                <div className="text-sm text-gray-500">Points</div>
                                                <div className="text-base font-medium text-orange-500">337</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:w-48 flex flex-col items-center justify-center mt-4 lg:mt-0 lg:ml-6 lg:border-l lg:border-gray-200 lg:pl-6">
                                        <div className="text-2xl font-bold mb-4">₹ 1,627</div>
                                        <button className="bg-blue-700 text-white rounded-md px-8 py-2 w-full !rounded-button whitespace-nowrap cursor-pointer">Buy</button>
                                        <a href="#" className="text-orange-500 text-sm mt-2">Details</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </LayoutWithouSide>
    );
};

export default PolicyListing;
