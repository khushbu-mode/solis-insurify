'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const TermPlanLifeInsurance = () => {
  const router = useRouter();
  const [selectedPlans, setSelectedPlans] = useState([]);
  const [expandedAddOns, setExpandedAddOns] = useState({});

  // Sample data - this would come from props or API
  const leadDetails = {
    name: 'Rajiv Khurana',
    age: 30,
    gender: 'Male',
    income: '10 L'
  };

  const orderId = 'AHLABU91M52';

  const addOnsData = {
    1: [
      { id: 1, name: 'Income Benefit on Accidental Disability', amount: '₹ 3.60 L', price: '₹ 119' },
      { id: 2, name: 'Personal Accident Cover', amount: '₹ 10.00 L', price: '₹ 1,593' },
      { id: 3, name: 'Accidental Death Cover', amount: '₹ 10.00 L', price: '₹ 590' },
      { id: 4, name: 'Waiver of Premium on Critical Illness', amount: '', price: '' },
      { id: 5, name: 'Income Benefit on Accidental Disability ₹ 3.60 L', amount: '', price: '' },
    ],
    2: [
      { id: 1, name: 'Critical Illness Cover', amount: '₹ 5.00 L', price: '₹ 250' },
      { id: 2, name: 'Accidental Death Benefit', amount: '₹ 10.00 L', price: '₹ 450' },
    ],
    3: [
      { id: 1, name: 'Income Benefit', amount: '₹ 2.50 L', price: '₹ 99' },
    ],
    4: [
      { id: 1, name: 'Terminal Illness Cover', amount: '₹ 5.00 L', price: '₹ 180' },
    ],
  };

  const plans = [
    {
      id: 1,
      insurer: 'ICICI Prudential',
      logo: '/insurers/icici.png',
      planName: 'iProtect Smart',
      company: 'Lumpsum',
      lumpsum: '₹ 1.00 Cr',
      paymentTerm: '45 yrs / 45 yrs',
      claimRatio: '99.50%',
      points: '354',
      premium: '₹ 15,925',
      frequency: 'Yearly Premium',
      hasAddOns: true,
      activityPoints: true
    },
    {
      id: 2,
      insurer: 'Digit',
      logo: '/insurers/digit.png',
      planName: 'Digit Glow',
      company: 'Digit Glow',
      lumpsum: '₹ 1.00 Cr',
      paymentTerm: '40 yrs / 40 yrs',
      claimRatio: '99.01%',
      points: '354',
      premium: '₹ 28,320',
      frequency: 'Yearly Premium',
      hasAddOns: true,
      hasBuyButton: true
    },
    {
      id: 3,
      insurer: 'HDFC Life',
      logo: '/insurers/hdfc.png',
      planName: 'Click 2 Protect Super',
      company: 'Life',
      lumpsum: '₹ 1.00 Cr',
      paymentTerm: '45 yrs / 45 yrs',
      claimRatio: '99.50%',
      points: '354',
      premium: '₹ 19,141',
      frequency: 'Yearly Premium',
      hasAddOns: true
    },
    {
      id: 4,
      insurer: 'Bajaj Allianz',
      logo: '/insurers/bajaj.png',
      planName: 'eTouch - II',
      company: 'Shield',
      lumpsum: '₹ 1.00 Cr',
      paymentTerm: '44 yrs / 44 yrs',
      claimRatio: '99.04%',
      points: '354',
      premium: '₹ 16,836',
      frequency: 'Yearly Premium',
      hasAddOns: true
    }
  ];

  const filters = [
    { label: 'Sum Assured', value: '₹ 4000000', options: ['₹ 2500000', '₹ 4000000', '₹ 5000000', '₹ 10000000'] },
    { label: 'Cover Upto age', value: '75', options: ['60', '65', '70', '75', '80'] },
    { label: 'Pay for (Years)', value: '50', range: 'till 2070' },
    { label: 'Pay Frequency', value: 'Yearly', options: ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly'] },
    { label: 'Payout Mode', value: 'All', options: ['All', 'Lumpsum', 'Monthly Income', 'Both'] },
    { label: 'Income Term', value: 'All', options: ['All', '5 Years', '10 Years', '15 Years', '20 Years'] },
    { label: 'Insurers', value: 'All', options: ['All', 'ICICI Prudential', 'HDFC Life', 'Bajaj Allianz', 'Digit'] },
    { label: 'Return of Premium', value: 'All', options: ['All', 'Yes', 'No'] }
  ];

  const handleCompareToggle = (planId) => {
    setSelectedPlans(prev =>
      prev.includes(planId)
        ? prev.filter(id => id !== planId)
        : [...prev, planId]
    );
  };

  const handleBuyPolicy = (plan) => {
    console.log('Buy policy:', plan);
    // Navigate to policy purchase page
  };

  const handleShare = (plan) => {
    console.log('Share plan:', plan);
  };

  const toggleAddOns = (planId) => {
    setExpandedAddOns(prev => ({
      ...prev,
      [planId]: !prev[planId]
    }));
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16">
          <div className="max-w-7xl mx-auto p-6">
            {/* Left Sidebar - Filters */}
            <div className="flex gap-6">
              <div className="w-64 flex-shrink-0">
                <div className="bg-white rounded-lg p-6 sticky top-6">
                  <h3 className="text-[18px] font-semibold text-gray-900 mb-6">
                    Customize Policy
                  </h3>

                  {filters.map((filter, index) => (
                    <div key={index} className="mb-6">
                      <label className="block text-[14px] font-medium text-gray-900 mb-2">
                        {filter.label}
                      </label>
                      {filter.range ? (
                        <div>
                          <input
                            type="text"
                            value={filter.value}
                            readOnly
                            className="w-full px-0 py-2 border-b border-gray-300 rounded text-[14px] text-gray-900 mb-0"
                          />
                          {/* <span className="text-[12px] text-gray-500">{filter.range}</span> */}
                        </div>
                      ) : (
                        <select className="w-full px-0 py-0 border-b border-gray-300 rounded text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                          <option>{filter.value}</option>
                          {filter.options?.map((option, i) => (
                            <option key={i} value={option}>{option}</option>
                          ))}
                        </select>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Content - Plans List */}
              <div className="flex-1">
                {/* Header */}
                <div className=" p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h1 className="text-[24px] font-semibold text-gray-900">
                      {plans.length} Term Plans Found
                    </h1>
                    <select className="px-4 py-2 border border-gray-300 rounded text-[14px] text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                      <option>Relevance</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Claim Ratio</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <p className="text-[14px] text-gray-900 mb-3">
                      <span className="font-normal">Order ID -</span> <span className="font-medium">{orderId}</span>
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-start justify-between mb-4 border border-[#FFFFFF] bg-[#FFFFFF] rounded-lg p-4">
                      <div>
                        <p className="text-[14px] font-regular text-[#333333]">Lead Details</p>
                        <p className="text-[16px] text-[#666666]">
                          {leadDetails.name}, {leadDetails.age} {leadDetails.gender}, Income {leadDetails.income}
                        </p>
                      </div>
                      <button className="text-[14px] text-[#FF6B35] font-medium hover:underline flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                        Edit
                      </button>
                    </div>

                    <button className="flex items-center gap-2 text-[#FF6B35] hover:opacity-80">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span className="text-[14px] font-medium">Check Activity Points</span>
                    </button>
                  </div>
                </div>

                {/* Plans */}
                {plans.map((plan) => (
                  <div key={plan.id} className="bg-white rounded-lg p-6 mb-4 border border-gray-200">
                    <div className="flex items-start justify-between mb-6">
                      {/* Left Section */}
                      <div className="flex items-start gap-4">
                        {/* Compare checkbox and Logo in vertical layout */}
                        <div className="flex flex-col items-start gap-3">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={selectedPlans.includes(plan.id)}
                              onChange={() => handleCompareToggle(plan.id)}
                              className="w-4 h-4 text-blue-600 rounded border-gray-300"
                            />
                            <span className="text-[14px] text-gray-700">Compare</span>
                          </div>

                          <div className="w-20 h-20 bg-white border border-gray-200 rounded flex items-center justify-center p-2">
                            <img
                              src={plan.logo}
                              alt={plan.insurer}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'block';
                              }}
                            />
                            <span className="hidden text-[11px] font-semibold text-gray-700 text-center">{plan.insurer}</span>
                          </div>
                        </div>

                        {/* Plan Name and Company */}
                        <div className="mt-8">
                          <h3 className="text-[20px] font-bold text-gray-900 mb-1">
                            {plan.planName}
                          </h3>
                          <p className="text-[14px] text-gray-600">{plan.company}</p>
                        </div>
                      </div>

                      {/* Right Section - Details + Price */}
                      <div className="text-right">
                        <button
                          onClick={() => handleShare(plan)}
                          className="text-[14px] text-[#FF6B35] font-medium hover:underline mb-2 block ml-auto"
                        >
                          Details
                        </button>
                        <p className="text-[32px] font-bold text-gray-900 leading-none mb-1">{plan.premium}</p>
                        <p className="text-[13px] text-gray-600">{plan.frequency}</p>
                      </div>
                    </div>

                    {/* Plan Details Grid */}
                    <div className="grid grid-cols-5 gap-4 mb-4">
                      <div>
                        <p className="text-[12px] text-gray-600 mb-1">Lumpsum Death Benefit</p>
                        <p className="text-[20px] font-bold text-gray-900">{plan.lumpsum}</p>
                      </div>
                      <div>
                        <p className="text-[12px] text-gray-600 mb-1">Payment / Policy Term</p>
                        <p className="text-[18px] font-bold text-gray-900">{plan.paymentTerm}</p>
                      </div>
                      <div>
                        <p className="text-[12px] text-gray-600 mb-1">Claim Settlement Ratio</p>
                        <p className="text-[18px] font-bold text-gray-900">{plan.claimRatio}</p>
                      </div>
                      <div>
                        <p className="text-[12px] text-gray-600 mb-1">Points</p>
                        <p className="text-[16px] font-semibold text-[#FF6B35]">{plan.points}</p>
                      </div>
                      <div className="text-right flex items-end justify-end">
                        {!plan.hasBuyButton && (
                          <button
                            onClick={() => handleShare(plan)}
                            className="px-6 py-2.5 border border-[#2D3691] text-[#2D3691] rounded text-[14px] font-medium hover:bg-gray-50 transition inline-flex items-center gap-2"
                          >
                            Share
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between mb-4">
                      {plan.hasAddOns && (
                        <button
                          onClick={() => toggleAddOns(plan.id)}
                          className="text-[14px] text-[#FF6B35] font-medium hover:underline flex items-center gap-1"
                        >
                          View available add ons
                          <svg
                            className={`w-4 h-4 transition-transform ${expandedAddOns[plan.id] ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      )}

                      {plan.hasBuyButton && (
                        <div className="flex gap-3 ml-auto">
                          <button
                            onClick={() => handleBuyPolicy(plan)}
                            className="px-8 py-2.5 bg-[#2D3691] text-white rounded text-[14px] font-medium hover:bg-[#3B4CB8] transition"
                          >
                            Buy Policy
                          </button>
                          <button
                            onClick={() => handleShare(plan)}
                            className="px-6 py-2.5 border border-[#2D3691] text-[#2D3691] rounded text-[14px] font-medium hover:bg-gray-50 transition flex items-center gap-2"
                          >
                            Share
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Add-ons Section */}
                    {expandedAddOns[plan.id] && addOnsData[plan.id] && (
                      <div className="mt-0 pt-0 pl-65">
                        <div className="space-y-1">
                          {addOnsData[plan.id].map((addon) => (
                            <div key={addon.id} className="flex items-center justify-between py-2">
                              <div className="flex items-center gap-3 flex-1">
                                <input
                                  type="checkbox"
                                  className="w-4 h-4 text-blue-600 rounded border-gray-300 flex-shrink-0"
                                />
                                <div className="flex items-center gap-2 flex-1">
                                  <span className="text-[14px] text-gray-900">{addon.name}</span>
                                  {addon.amount && (
                                    <span className="px-2 py-0.5 bg-[#FFEFE7] text-gray-700 rounded text-[11px] border border-[#939393] rounded-full whitespace-nowrap">
                                      {addon.amount}
                                    </span>
                                  )}
                                </div>
                              </div>
                              {addon.price && (
                                <span className="text-[14px] pr-23 font-medium text-gray-900 whitespace-nowrap">{addon.price}</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TermPlanLifeInsurance;
