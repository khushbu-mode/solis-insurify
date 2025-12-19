"use client";

import { useState } from "react";
import Image from "next/image";
import { Share2, ChevronDown, Plus, Edit } from "lucide-react";
import { usePathname } from "next/navigation";
import Header from "../layouts/Header";
import ActivityPointSheet from "./ActivityPointSheet";
import VehicleDetailsPopup from "./VehicleDetailsPopup";
import KYCPage from "./KYCPage";

const MotorQuotesComp = () => {
  const pathname = usePathname();

  // Check if it's car or motor based on URL
  const isCar = pathname?.includes('/car');
  const [selectedPolicyType, setSelectedPolicyType] = useState("comprehensive");
  const [minIDV, setMinIDV] = useState(true);
  const [maxIDV, setMaxIDV] = useState(false);
  const [chooseOwnIDV, setChooseOwnIDV] = useState(false);
  const [maxDiscount, setMaxDiscount] = useState(true);
  const [chooseOwnDiscount, setChooseOwnDiscount] = useState(true);
  const [discountPercent, setDiscountPercent] = useState(20);
  const [selectedAddOns, setSelectedAddOns] = useState(["PA Owner Driver"]);
  const [sortBy, setSortBy] = useState("best-match");
  const [isActivityPointsOpen, setIsActivityPointsOpen] = useState(false);
  const [isVehicleDetailsOpen, setIsVehicleDetailsOpen] = useState(false);
  const [isKYCPageOpen, setIsKYCPageOpen] = useState(false);

  const addOns = [
    "PA Owner Driver",
    "Zero Depreciation",
    "Engine protect",
    "Consumable",
    "Return to Invoice",
    "Road Side Assistance",
    "Employee Legal Liability",
    "Employee Legal Liability",
    "Select Passenger PA Cover"
  ];

  const quotes = [
    {
      id: 1,
      company: "digit",
      coverAmount: "₹ 16,320",
      cashlessGarages: "Available",
      discount: "Deductiff Discount - 75%",
      points: 354,
      price: "₹ 1,298",
      addOns: "Digit CPA Cover",
      accessories: "None",
      badges: ["Best Match"]
    },
    {
      id: 2,
      company: "RELIANCE",
      subtitle: "General Insurance",
      coverAmount: "₹ 16,320",
      cashlessGarages: "Available",
      discount: "Deductiff Discount - 75%",
      points: 321,
      price: "₹ 1,497",
      addOns: "Digit CPA Cover",
      accessories: "None",
      badges: ["Best Match", "Lowest Price", "No Cheque"]
    },
    {
      id: 3,
      company: "Chola MS",
      coverAmount: "₹ 16,320",
      cashlessGarages: "Available",
      discount: "Deductiff Discount - 75%",
      points: 126,
      price: "₹ 1,558",
      addOns: "Digit CPA Cover",
      accessories: "None",
      badges: ["Best Match", "Lowest Price", "No Cheque"],
      cpaOptions: ["Digit", "Cholamandalam MS"]
    },
    {
      id: 4,
      company: "ICICI Lombard",
      subtitle: "General Insurance",
      coverAmount: "₹ 16,320",
      cashlessGarages: "Available",
      discount: "Deductiff Discount - 75%",
      points: 350,
      price: "₹ 1,558",
      addOns: "Digit CPA Cover",
      accessories: "None",
      badges: ["Best Match", "Lowest Price", "No Cheque"]
    },
    {
      id: 5,
      company: "BAJAJ ALLIANZ",
      subtitle: "General Insurance",
      coverAmount: "₹ 16,320",
      cashlessGarages: "Available",
      discount: "Deductiff Discount - 75%",
      points: 337,
      price: "₹ 1,627",
      addOns: "Digit CPA Cover",
      accessories: "None",
      badges: ["No Cheque"]
    }
  ];

  const handleAddOnToggle = (addon) => {
    if (selectedAddOns.includes(addon)) {
      setSelectedAddOns(selectedAddOns.filter(item => item !== addon));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 bg-gray-50">
          <div className="flex gap-6 max-w-[1400px] mx-auto px-6 py-6">
        {/* Left Panel - Customize Policy - 30% */}
        <div className="w-[25%]">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#EAEBF4] p-4">
              <h3 className="text-base font-medium text-[18px] text-gray-900">Customize Policy</h3>
            </div>

            <div className="p-4">

            {/* Policy Type */}
            <div className="mb-6">
              <h4 className="text-[18px] font-medium text-[#000000] mb-4">Policy Type</h4>
              <div className="flex gap-6">
                <label
                  className="flex items-center cursor-pointer"
                  onClick={() => setSelectedPolicyType("comprehensive")}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedPolicyType === "comprehensive"
                      ? "border-orange-500"
                      : "border-gray-400"
                  }`}>
                    {selectedPolicyType === "comprehensive" && (
                      <div className="w-3.5 h-3.5 rounded-full bg-orange-500"></div>
                    )}
                  </div>
                  <span className={`ml-2 text-base ${selectedPolicyType === "comprehensive" ? "text-orange-500 font-medium" : "text-gray-700"}`}>
                    Comprehensive
                  </span>
                </label>
                <label
                  className="flex items-center cursor-pointer"
                  onClick={() => setSelectedPolicyType("third-party")}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedPolicyType === "third-party"
                      ? "border-orange-500"
                      : "border-gray-400"
                  }`}>
                    {selectedPolicyType === "third-party" && (
                      <div className="w-3.5 h-3.5 rounded-full bg-orange-500"></div>
                    )}
                  </div>
                  <span className={`ml-2 text-base ${selectedPolicyType === "third-party" ? "text-orange-500 font-medium" : "text-gray-700"}`}>
                    Third Party
                  </span>
                </label>
              </div>
            </div>

            {/* Cover Amount (IDV) */}
            <div className="mb-6">
              <h4 className="text-[18px] font-medium text-[#000000] mb-4">Cover Amount (IDV)</h4>
              <div className="space-y-3">
                <div className="flex gap-4 border-b p-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={minIDV}
                      onChange={(e) => setMinIDV(e.target.checked)}
                      className="w-5 h-5 text-[#2D3691] border-gray-300 rounded accent-[#2D3691]"
                    />
                    <span className="ml-2 text-base text-[15px] text-regular text-[#4B4F53]">Minimum IDV</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={maxIDV}
                      onChange={(e) => setMaxIDV(e.target.checked)}
                      className="w-5 h-5 text-[#2D3691] border-gray-300 rounded accent-[#2D3691]"
                    />
                    <span className="ml-2 text-base text-[15px] text-regular text-[#4B4F53]">Maximum IDV</span>
                  </label>
                </div>
                <label className="flex items-center cursor-pointer border-b p-2">
                  <input
                    type="checkbox"
                    checked={chooseOwnIDV}
                    onChange={(e) => setChooseOwnIDV(e.target.checked)}
                    className="w-5 h-5 text-[#2D3691] border-gray-300 rounded accent-[#2D3691]"
                  />
                  <span className="ml-2 text-base text-[15px] text-regular text-[#4B4F53]">Choose my own</span>
                </label>
              </div>
            </div>

            {/* Detariff Discount */}
            <div className="mb-6">
              <h4 className="text-[18px] font-medium text-[#000000] mb-4">Detariff Discount</h4>
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer border-b p-3">
                  <input
                    type="checkbox"
                    checked={maxDiscount}
                    onChange={(e) => setMaxDiscount(e.target.checked)}
                    className="w-5 h-5 text-[#2D3691] border-gray-300 rounded accent-[#2D3691]"
                  />
                  <span className="ml-2 text-base text-[15px] text-regular text-[#4B4F53]">Max Discount</span>
                </label>
                <div className="bg-[#F5F5F5] border border-[#F5F5F5] p-2 rounded-lg text-[13px] text-regular text-[#000000] ">
                  <p>Discount Tariff has been set for best discount from every insurer.</p>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={chooseOwnDiscount}
                    onChange={(e) => setChooseOwnDiscount(e.target.checked)}
                    className="w-5 h-5 text-[#2D3691] border-gray-300 rounded accent-[#2D3691]"
                  />
                  <span className="ml-2 text-base text-[15px] text-regular text-[#4B4F53]">Choose my own</span>
                </label>
                <div className="mt-3">
                  <div className="flex justify-between ">
 <div>
                     <label className="text-regular text-[#4D4D4D] text-[16px] mb-0 mt-2">Discount</label>
                  </div>
                  <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-2 w-[150px] bg-white">
                    <span className="text-base text-gray-600">%</span>
                    <div className="w-px h-6 bg-gray-300"></div>
                    <input
                      type="number"
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(e.target.value)}
                      className="flex-1 text-base border-0 outline-none text-gray-900 bg-transparent"
                      placeholder="20"
                    />
                  </div>
                  </div>
                 
                  <p className="text-[13px] text-regular p-2 rounded-lg text-orange-600 mt-3 bg-[#FFFECB]">
                    Custom detariff discount is available for:
                    <b> Reliance, Magma, Digit.</b> 
                  </p>
                </div>
              </div>
            </div>

            {/* Accessories */}
            <div className="mb-6 border-b p-3">
              <button className="flex items-center justify-between w-full text-[18px] font-medium text-[#1A1A1A]">
                <span>Accessories</span>
                <Plus size={20} />
              </button>
            </div>

            {/* Add ONS */}
            <div className="mb-6">
              <h4 className="text-[18px] font-medium text-[#000000] mb-4">Add ONS</h4>
              <div className="space-y-3">
                {addOns.map((addon, index) => (
                  <button
                    key={index}
                    onClick={() => handleAddOnToggle(addon)}
                    className={`w-full text-left px-4 py-3 rounded-full text-base border-2 transition-colors ${selectedAddOns.includes(addon)
                        ? "bg-orange-50 border-[#FF5500] text-[16px] text-regular text-orange-600 font-medium"
                        : "bg-white border-gray-300 text-[#525252] text-[16px]  text-regular hover:border-gray-400"
                      }`}
                  >
                    {addon}
                  </button>
                ))}
              </div>
            </div>

            {/* Discount */}
            <div>
              <h4 className="text-[18px] font-medium text-gray-900 mb-4">Discount</h4>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-full text-base text-gray-700 bg-white mb-3 cursor-pointer">
                <option>Voluntary Deductible</option>
              </select>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-full text-base text-gray-700 bg-white cursor-pointer">
                <option>TPPD</option>
              </select>
            </div>
            </div>
          </div>
        </div>

        {/* Main Content Area - 70% */}
        <div className="w-[70%]">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-[26px] font-medium text-[#000000] mb-1">
                  5 Comprehensive {isCar ? 'Car' : 'Motor'} Quotes for Hero Honda Passion Pro
                </h1>
                <p className="text-[18px] text-medium text-[#000000]">Order ID - MTP4562</p>
              </div>
              <button className="flex items-center gap-2 text-[#2D3691] border border-[#2D3691] px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-50">
                Share <Share2 size={16} />
              </button>
            </div>

            {/* Vehicle Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex justify-between items-start mb-3 border border-gray-white bg-[#FFFFFF] p-3 rounded-lg">
                <div className="">
                  <p className="text-[15px] text-regular text-[#666666] mb-1.5">Vehicle Details</p>
                  <p className="text-[17px] text-[#666666]">
                    DLSSAK9234, Hero Honda Passion Pro 2013 Petrol, Kick Start Disc Brake Spoke Wheel (97 CC)
                  </p>
                </div>
                <button
                  onClick={() => setIsVehicleDetailsOpen(true)}
                  className="flex items-center gap-1 text-orange-600 text-sm font-medium hover:text-orange-700"
                >
                  <Edit size={14} />
                  Edit
                </button>
              </div>

              {/* Mandatory PA */}
              <div className="flex items-center justify-between bg-[#EAEBF4] p-3 rounded-md mb-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="mandatory-pa"
                    checked={true}
                    readOnly
                    className="w-5 h-5 text-[#2D3691] border-gray-300 rounded accent-[#2D3691]"
                  />
                  <label htmlFor="mandatory-pa" className="text-base text-gray-900">
                    I need a mandatory PA Owner Drive Cover
                  </label>
                </div>
                <a href="#" className="text-[#2D3691] border-b text-base text-[16px] text-semibold hover:underline whitespace-nowrap">
                  Learn More
                </a>
              </div>

              {/* Activity Points */}
              {/* <button className="bg-orange-50  rounded-md px-3 py-2 inline-flex items-center gap-1.5 hover:bg-orange-100">
                <span className="text-orange-600 text-[16px] font-medium">⚡ Check Activity Points</span>
              </button> */}
            </div>

            {/* Check Activity Points and Sort Dropdown */}
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => setIsActivityPointsOpen(true)}
                className="text-orange-600 text-base font-medium hover:text-orange-700 flex items-center gap-2"
              >
                <span className="text-orange-600">≡</span> Check Activity Points
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md text-[14px] text-gray-700 bg-white min-w-[140px]"
              >
                <option value="best-match">Best match</option>
                <option value="lowest-price">Lowest Price</option>
                <option value="no-cheque">No Cheque</option>
              </select>
            </div>
          </div>

          {/* Quotes List */}
          <div className="space-y-4">
            {quotes.map((quote) => (
              <div key={quote.id} className="bg-[#FFFFFF] rounded-lg p-4 border border-gray-300">
                {/* Top Row: Filter Buttons and Details */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-2">
                    {quote.badges.map((badge, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full text-[13px] border bg-[#FFEFE7] border-[#939393] text-[#333333]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <button className="text-orange-600 text-[16px] font-semibold border-b hover:text-orange-700">
                    Details
                  </button>
                </div>

                {/* Row 1: Company Name and Price */}
                <div className="flex items-center justify-between mb-4">
                  {/* Company Name */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 leading-tight">{quote.company}</h3>
                    {quote.subtitle && (
                      <p className="text-xs text-gray-600 mt-0.5">{quote.subtitle}</p>
                    )}
                  </div>

                  {/* Price */}
                  <p className="text-[36px] font-semibold text-[#000000]">{quote.price}</p>
                </div>

                {/* Row 2: All Details and Buy Button */}
                <div className="flex items-center justify-between gap-6">
                  {/* All Details */}
                  <div className="flex items-center justify-between flex-1">
                    <div>
                      <p className="text-[14px] font-regular text-[#000000] mb-1">Cover Amount (IDV)</p>
                      <p className="text-[20px] font-bold text-gray-900">{quote.coverAmount}</p>
                    </div>
                    <div>
                      <p className="text-[14px] font-regular text-[#000000] mb-1">Cashless Garages</p>
                      <p className="text-[18px] font-semibold text-[#1A1A1A] underline cursor-pointer hover:text-indigo-700">
                        {quote.cashlessGarages}
                      </p>
                    </div>
                    <div>
                      <p className="text-[14px] font-regular text-[#000000] mb-1">Discounts</p>
                      <p className="text-[18px] font-semibold text-[#1A1A1A]">{quote.discount}</p>
                    </div>
                    <div>
                      <p className="text-[14px] font-regular text-[#000000] mb-1">Points</p>
                      <p className="text-[18px] font-semibold text-[#FF710B]">{quote.points}</p>
                    </div>
                  </div>

                  {/* Buy Button */}
                  <button
                    onClick={() => setIsKYCPageOpen(true)}
                    className="bg-[#2D3691] text-white px-8 py-3 rounded-md font-medium hover:bg-indigo-700 text-base"
                  >
                    Buy
                  </button>
                </div>

                {/* Add Ons - Bottom Row */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-8 text-[14px]">
                    <div>
                      <span className="text-gray-600">Add ons: </span>
                      <span className="text-gray-900 font-semibold">{quote.addOns}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Accessories: </span>
                      <span className="text-gray-900 font-semibold">{quote.accessories}</span>
                    </div>
                  </div>

                  {/* CPA Options */}
                  {quote.cpaOptions && (
                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-[14px] text-gray-700">Select issuer for CPA cover:</span>
                      {quote.cpaOptions.map((option, index) => (
                        <label key={index} className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="w-4 h-4 text-[#2D3691] border-gray-300 rounded mr-1.5 accent-[#2D3691]"
                          />
                          <span className="text-[14px] text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
          </div>
        </main>

        {/* Activity Point Sheet Popup */}
        <ActivityPointSheet
          isOpen={isActivityPointsOpen}
          onClose={() => setIsActivityPointsOpen(false)}
        />

        {/* Vehicle Details Popup */}
        <VehicleDetailsPopup
          isOpen={isVehicleDetailsOpen}
          onClose={() => setIsVehicleDetailsOpen(false)}
        />

        {/* KYC Page */}
        <KYCPage
          isOpen={isKYCPageOpen}
          onClose={() => setIsKYCPageOpen(false)}
        />
      </div>
    </div>
  );
};

export default MotorQuotesComp;
