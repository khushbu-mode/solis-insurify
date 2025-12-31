'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const ChildInvestmentPlan = () => {
  const router = useRouter();
  const [selectedPlans, setSelectedPlans] = useState([]);
  const [activeBadge, setActiveBadge] = useState('ULIP');
  const [expandedAddOns, setExpandedAddOns] = useState({});

  // All plans data categorized by type
  const allPlansData = {
    ULIP: [
      {
        id: 1,
        insurer: 'Digit',
        insurerLogo: '/categories/life.png',
        name: 'Pro Growth Plus',
        subtitle: 'Life Option',
        badge: 'ULIP',
        investment: '₹ 10.00 L',
        investmentSubtext: '( ₹ 1.00 L Yearly )',
        multiplier: '1.7 Times',
        returns: '₹ 17.65 L',
        lumpsumBenefit: '₹ 17.65 L',
        lumpsumBenefitAge: 'at age 45',
        deathCover: '₹ 17.15 L',
        deathCoverAge: 'till age 45',
        paymentTerm: '10 yrs/15 yrs',
        taxSavings: '₹ 5.41 L',
        points: '354',
        hasAddOns: true
      },
      {
        id: 2,
        insurer: 'HDFC Life',
        insurerLogo: '/categories/life.png',
        name: 'Pro Growth Plus',
        subtitle: 'Life Option',
        badge: 'ULIP',
        investment: '₹ 10.00 L',
        investmentSubtext: '( ₹ 1.00 L Yearly )',
        multiplier: '1.7 Times',
        returns: '₹ 17.65 L',
        lumpsumBenefit: '₹ 17.65 L',
        lumpsumBenefitAge: 'at age 45',
        deathCover: '₹ 17.15 L',
        deathCoverAge: 'till age 45',
        paymentTerm: '10 yrs/15 yrs',
        taxSavings: '₹ 5.41 L',
        points: '354',
        hasAddOns: true
      }
    ],
    Guaranteed: [
      {
        id: 3,
        insurer: 'Digit',
        insurerLogo: '/categories/life.png',
        name: 'Pro Growth Plus',
        subtitle: 'Life Option',
        badge: 'Guaranteed',
        investment: '₹ 10.00 L',
        investmentSubtext: '( ₹ 1.00 L Yearly )',
        multiplier: '1.7 Times',
        returns: '₹ 17.65 L',
        lumpsumBenefit: '₹ 17.65 L',
        lumpsumBenefitAge: 'at age 45',
        deathCover: '₹ 17.15 L',
        deathCoverAge: 'till age 45',
        paymentTerm: '10 yrs/15 yrs',
        taxSavings: '₹ 5.41 L',
        points: '354',
        hasAddOns: true
      },
      {
        id: 4,
        insurer: 'HDFC Life',
        insurerLogo: '/categories/life.png',
        name: 'Pro Growth Plus',
        subtitle: 'Life Option',
        badge: 'Guaranteed',
        investment: '₹ 10.00 L',
        investmentSubtext: '( ₹ 1.00 L Yearly )',
        multiplier: '1.7 Times',
        returns: '₹ 17.65 L',
        lumpsumBenefit: '₹ 17.65 L',
        lumpsumBenefitAge: 'at age 45',
        deathCover: '₹ 17.15 L',
        deathCoverAge: 'till age 45',
        paymentTerm: '10 yrs/15 yrs',
        taxSavings: '₹ 5.41 L',
        points: '354',
        hasAddOns: true
      }
    ],
    Participating: [
      {
        id: 5,
        insurer: 'Digit',
        insurerLogo: '/categories/life.png',
        name: 'Pro Growth Plus',
        subtitle: 'Life Option',
        badge: 'Participating',
        investment: '₹ 10.00 L',
        investmentSubtext: '( ₹ 1.00 L Yearly )',
        multiplier: '1.7 Times',
        returns: '₹ 17.65 L',
        lumpsumBenefit: '₹ 17.65 L',
        lumpsumBenefitAge: 'at age 45',
        deathCover: '₹ 17.15 L',
        deathCoverAge: 'till age 45',
        paymentTerm: '10 yrs/15 yrs',
        taxSavings: '₹ 5.41 L',
        points: '354',
        hasAddOns: true
      },
      {
        id: 6,
        insurer: 'HDFC Life',
        insurerLogo: '/categories/life.png',
        name: 'Pro Growth Plus',
        subtitle: 'Life Option',
        badge: 'Participating',
        investment: '₹ 10.00 L',
        investmentSubtext: '( ₹ 1.00 L Yearly )',
        multiplier: '1.7 Times',
        returns: '₹ 17.65 L',
        lumpsumBenefit: '₹ 17.65 L',
        lumpsumBenefitAge: 'at age 45',
        deathCover: '₹ 17.15 L',
        deathCoverAge: 'till age 45',
        paymentTerm: '10 yrs/15 yrs',
        taxSavings: '₹ 5.41 L',
        points: '354',
        hasAddOns: true
      }
    ]
  };

  // Get current plans based on active badge
  const plans = allPlansData[activeBadge] || [];

  const [investment, setInvestment] = useState('₹ 100000');
  const [payFor, setPayFor] = useState('6');
  const [payoutMode, setPayoutMode] = useState('Lumpsum');
  const [policyTerm, setPolicyTerm] = useState('15');
  const [returnOfPremium, setReturnOfPremium] = useState('All');
  const [assumedReturns, setAssumedReturns] = useState('@ 8%');
  const [insurers, setInsurers] = useState('All');

  const handleCompareToggle = (planId) => {
    setSelectedPlans(prev =>
      prev.includes(planId)
        ? prev.filter(id => id !== planId)
        : [...prev, planId]
    );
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

  const handleBadgeClick = (badge) => {
    setActiveBadge(badge);
    setSelectedPlans([]);
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16">
          <div className="max-w-7xl mx-auto p-6">
            <div className="flex gap-6">
              {/* Left Sidebar - Customize Policy */}
              <div className="w-70 flex-shrink-0">
                <div className="bg-white rounded-lg overflow-hidden sticky top-6">
                  {/* Header with gray background */}
                  <div className="bg-[#F5F5F5] px-6 py-4">
                    <h2 className="text-[16px] font-medium text-gray-900  bg-[#F1F1F1]">Customize Policy</h2>
                  </div>

                  {/* Form Fields */}
                  <div className="px-6 py-6">
                    {/* Investment */}
                    <div className="mb-6">
                      <label className="block text-[14px] font-medium text-gray-900 mb-3">Investment</label>
                      <div className="flex items-center justify-between border-b border-gray-300 pb-2">
                        <span className="text-[16px] text-gray-900">₹ 100000</span>
                        <select
                          value={investment}
                          onChange={(e) => setInvestment(e.target.value)}
                          className="text-[14px] text-gray-600 bg-white border-none focus:outline-none focus:ring-0 cursor-pointer appearance-none pr-1"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right center',
                            backgroundSize: '20px'
                          }}
                        >
                          <option>Yearly</option>
                          <option>Monthly</option>
                          <option>Quarterly</option>
                        </select>
                      </div>
                    </div>

                    {/* Pay for (Years) */}
                    <div className="mb-6">
                      <label className="block text-[14px] font-medium text-gray-900 mb-0">Pay for (Years)</label>
                      <div className="border-b border-gray-300 flex ">
                        <input
                          type="text"
                          value={payFor}
                          onChange={(e) => setPayFor(e.target.value)}
                          className="w-full text-[14px] font-regular text-[#4B4F53] bg-white border-none focus:outline-none focus:ring-0 p-0"
                        />
                        <p className="text-[12px] text-gray-500 ">till 2031</p>
                      </div>
                    </div>

                    {/* Payout Mode */}
                    <div className="mb-6">
                      <label className="block text-[14px] font-medium text-[#000000]">Payout Mode</label>
                      <div className="border-b border-gray-300 pb-2">
                        <select
                          value={payoutMode}
                          onChange={(e) => setPayoutMode(e.target.value)}
                          className="w-full text-[14px] text-[#4B4F53] font-regular bg-white border-none focus:outline-none focus:ring-0 p-0 cursor-pointer appearance-none pr-6"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right center',
                            backgroundSize: '20px'
                          }}
                        >
                          <option>Lumpsum</option>
                          <option>Monthly Income</option>
                          <option>Both</option>
                        </select>
                      </div>
                    </div>

                    {/* Policy Term in Years */}
                    <div className="mb-6">
                      <label className="block text-[14px] font-medium text-gray-900">Policy Term in Years</label>
                      <div className="border-b border-gray-300 flex">
                        <input
                          type="text"
                          value={policyTerm}
                          onChange={(e) => setPolicyTerm(e.target.value)}
                          className="w-full text-[14px] font-regular text-[#4B4F53] bg-white border-none focus:outline-none focus:ring-0"
                        />
                        <p className="text-[12px] text-gray-500">till 2040</p>
                      </div>
                    </div>

                    {/* Return of Premium */}
                    <div className="mb-6">
                      <label className="block text-[14px] font-medium text-gray-900">Return of Premium</label>
                      <div className="border-b border-gray-300">
                        <select
                          value={returnOfPremium}
                          onChange={(e) => setReturnOfPremium(e.target.value)}
                          className="w-full text-[14px] text-[#4B4F53] font-regular bg-white border-none focus:outline-none focus:ring-0 p-0 cursor-pointer appearance-none pr-6"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right center',
                            backgroundSize: '20px'
                          }}
                        >
                          <option>All</option>
                          <option>Yes</option>
                          <option>No</option>
                        </select>
                      </div>
                    </div>

                    {/* Assumed Returns Percentage */}
                    <div className="mb-6">
                      <label className="block text-[14px] font-medium text-gray-900">Assumed Returns Percentage</label>
                      <div className="border-b border-gray-300">
                        <select
                          value={assumedReturns}
                          onChange={(e) => setAssumedReturns(e.target.value)}
                          className="w-full text-[14px] text-[#4B4F53] font-regular bg-white border-none focus:outline-none focus:ring-0 p-0 cursor-pointer appearance-none pr-6"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right center',
                            backgroundSize: '20px'
                          }}
                        >
                          <option>@ 8%</option>
                          <option>@ 4%</option>
                          <option>@ 10%</option>
                        </select>
                      </div>
                    </div>

                    {/* Insurers */}
                    <div className="mb-2">
                      <label className="block text-[14px] font-medium text-gray-900">Insurers</label>
                      <div className="border-b border-gray-300">
                        <select
                          value={insurers}
                          onChange={(e) => setInsurers(e.target.value)}
                          className="w-full text-[14px] text-[#4B4F53] font-regular bg-white border-none focus:outline-none focus:ring-0 p-0 cursor-pointer appearance-none pr-6"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right center',
                            backgroundSize: '20px'
                          }}
                        >
                          <option>All</option>
                          <option>HDFC Life</option>
                          <option>ICICI Prudential</option>
                          <option>Bajaj Allianz</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Main Content */}
              <div className="flex-1">
                {/* Top Header - Title and Sort */}
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-[23px] font-medium text-gray-900">
                    {plans.length} Investment Plans Found
                  </h1>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg text-[14px] text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Relevance</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Returns: High to Low</option>
                  </select>
                </div>

                {/* Order ID Section */}
                <div className="mb-6">
                  <div className="mb-3">
                    <p className="text-[15px] text-gray-900 font-medium mb-3 border-b border-gray-300 pb-3 ">Order ID - AHLA8U91M52</p>

                    <div className="flex items-start justify-between border border-white rounded-lg p-2 bg-white">
                      <div>
                        <p className="text-[14px] text-gray-900 font-medium mb-1">Lead Details</p>
                        <p className="text-[14px] text-gray-600 mb-1">Rajiv Khurana, 30 Male, Income 10 L</p>

                      
                      </div>

                      <div className="flex items-center gap-4 mt-3">
                        <button className="text-[#FF6B35] text-[14px] font-medium hover:underline flex items-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                          Edit
                        </button>
                       
                      </div>
                    </div>
                  </div>
                </div>

                  <div className="flex justify-between mb-6">
                         <div className='flex gap-2'>
                           <button
                            onClick={() => handleBadgeClick('ULIP')}
                            className={`px-3 py-1 rounded-full text-[12px] font-medium transition cursor-pointer ${
                              activeBadge === 'ULIP'
                                ? 'bg-[#F26422] text-white'
                                : 'bg-[#FFEFE7] text-gray-700 border border-[#939393]'
                            }`}
                          >
                            ULIP
                          </button>
                          <button
                            onClick={() => handleBadgeClick('Guaranteed')}
                            className={`px-3 py-1 rounded-full text-[12px] font-medium transition cursor-pointer ${
                              activeBadge === 'Guaranteed'
                                ? 'bg-[#F26422] text-white'
                                : 'bg-[#FFEFE7] text-gray-700 border border-[#939393]'
                            }`}
                          >
                            Guaranteed
                          </button>
                          <button
                            onClick={() => handleBadgeClick('Participating')}
                            className={`px-3 py-1 rounded-full text-[12px] font-medium transition cursor-pointer ${
                              activeBadge === 'Participating'
                                ? 'bg-[#F26422] text-white'
                                : 'bg-[#FFEFE7] text-gray-700 border border-[#939393]'
                            }`}
                          >
                            Participating
                          </button>

                         </div>
                           <button className="text-[#FF6B35] text-[14px] font-medium hover:underline flex items-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                          </svg>
                          Check Activity Points
                        </button>
                        </div>

                {/* Plans List */}
                <div className="space-y-4">
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white rounded-lg p-6 shadow-sm">
                      {/* Plan Header - Compare and Details */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedPlans.includes(plan.id)}
                            onChange={() => handleCompareToggle(plan.id)}
                            className="w-4 h-4 text-blue-600 rounded border-gray-300"
                          />
                          <span className="text-[12px] text-gray-600">Compare</span>
                        </div>
                        <button className="text-[#FF6B35] text-[14px] font-medium hover:underline">Details</button>
                      </div>

                      {/* Plan Info - Logo, Name, Investment, Returns */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-white rounded flex items-center justify-center text-black border border-gray-300 ml-1 text-[14px] font-bold">
                            {plan.insurer === 'Digit' ? 'digit' : 'HDFC Life'}
                          </div>
                          <div>
                            <h3 className="text-[18px] font-bold text-gray-900 mb-0">{plan.name}</h3>
                            {plan.subtitle && (
                              <p className="text-[14px] text-gray-600">{plan.subtitle}</p>
                            )}
                          </div>
                        </div>

                        {/* Investment and Returns - Right Side */}
                        <div className="flex items-start gap-16">
                          <div className="text-center mt-3 mb-3">
                            <p className="text-[14px] font-semibold text-[#000000] mb-1">Investment</p>
                            <p className="text-[28px] font-semibold text-gray-900 leading-none">{plan.investment}</p>
                            <p className="text-[13px]  font-regular text-gray-600 mt-1">{plan.investmentSubtext}</p>
                          </div>
                          <div className='mt-8'>
                            <span className="bg-[#FFEFE7] border border-[#939393] text-[#333333] px-3 py-2 rounded-full text-[14px] font-medium  mr-1">
                                {plan.multiplier}
                              </span>
                            </div>
                          <div className="text-center mt-3">
                            <p className="text-[14px] font-semibold text-[#000000] mb-1">
                              
                              Returns
                            </p>
                            <p className="text-[28px] font-semibold text-gray-900 leading-none">{plan.returns}</p>
                          </div>
                        </div>
                      </div>

                      {/* Plan Details Grid */}
                      <div className="grid grid-cols-5 gap-9 mb-4 border-b border-gray-300 pt-3 pb-3">
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">
                            Lumpsum Benefit {plan.lumpsumBenefitAge}
                          </p>
                          <p className="text-[18px] font-bold text-gray-900">{plan.lumpsumBenefit}</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">Death Cover {plan.deathCoverAge}</p>
                          <p className="text-[18px] font-bold text-gray-900">{plan.deathCover}</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">Payment Term/Policy Term</p>
                          <p className="text-[18px] font-bold text-gray-900">{plan.paymentTerm}</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">Tax Savings Benefit</p>
                          <p className="text-[18px] font-bold text-gray-900">{plan.taxSavings}</p>
                        </div>
                        <div className="mb-4">
                        <p className="text-[12px] text-gray-600 mb-1">Points</p>
                        <p className="text-[16px] font-semibold text-[#FF6B35]">{plan.points}</p>
                      </div>
                      </div>

                      

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between">
                        {plan.hasAddOns && (
                          <button
                            onClick={() => toggleAddOns(plan.id)}
                            className="text-[14px] text-[#FF6B35] font-medium hover:underline"
                          >
                            View available add ons {expandedAddOns[plan.id] ? '↑' : '↓'}
                          </button>
                        )}
                        <button
                          onClick={() => handleShare(plan)}
                          className="ml-auto px-6 py-2.5 border border-[#2D3691] text-[#2D3691] rounded text-[14px] font-medium hover:bg-gray-50 transition flex items-center gap-2"
                        >
                          Share
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChildInvestmentPlan;
