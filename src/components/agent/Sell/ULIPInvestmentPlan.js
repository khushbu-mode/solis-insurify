'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const ULIPInvestmentPlan = () => {
  const router = useRouter();
  const [selectedPlans, setSelectedPlans] = useState([]);

  // Sample plan data
  const plans = [
    {
      id: 1,
      insurer: 'HDFC Life',
      insurerLogo: '/categories/life.png',
      name: 'Click 2 Invest',
      badge: 'ULIP',
      badges: ['Guaranteed', 'Participating'],
      investment: '₹ 10.00 L',
      investmentSubtext: '( ₹ 1.00 L Yearly )',
      multiplier: '1.9 Times',
      returns: '₹ 19.17 L',
      lumpsumBenefit: '₹ 17.65 L',
      deathCover: '₹ 17.15 L',
      deathCoverAge: 'till age 45',
      paymentTerm: '10 yrs/15 yrs',
      taxSavings: '₹ 5.87 L',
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
  ];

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

  const handleViewAddOns = (plan) => {
    console.log('View add-ons for:', plan);
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16">
          <div className="max-w-7xl mx-auto p-6">
            {/* Header Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-[20px] font-semibold text-gray-900">
                  2 Investment Plans Found
                </h1>
                <select className="px-4 py-2 border border-gray-300 rounded-lg text-[14px] text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                  <option>Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Returns: High to Low</option>
                </select>
              </div>

              {/* Order ID and Lead Details */}
              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[12px] text-gray-600 mb-1">Order ID - AHLA8U91M52</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] text-gray-900">Lead Details</p>
                      <p className="text-[14px] text-gray-600">Rajiv Khurana, 30 Male, Income 10 L</p>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="px-3 py-1 bg-[#FF6B35] text-white rounded-full text-[12px] font-medium">ULIP</span>
                      <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-[12px]">Guaranteed</span>
                      <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-[12px]">Participating</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="text-[#FF6B35] text-[14px] font-medium hover:underline">Edit</button>
                    <button className="text-[#FF6B35] text-[14px] font-medium hover:underline">Check Activity Points</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              {/* Left Sidebar - Customize Policy */}
              <div className="w-64 flex-shrink-0">
                <div className="bg-white rounded-lg p-4 sticky top-6">
                  <h2 className="text-[16px] font-semibold text-gray-900 mb-4">Customize Policy</h2>

                  {/* Investment */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Investment</label>
                    <select
                      value={investment}
                      onChange={(e) => setInvestment(e.target.value)}
                      className="w-full px-0 py-0 border-b border-gray-300 text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>Yearly</option>
                      <option>Monthly</option>
                      <option>Quarterly</option>
                    </select>
                    <p className="text-[14px] text-gray-900 mt-1">₹ 100000</p>
                  </div>

                  {/* Pay for (Years) */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Pay for (Years)</label>
                    <input
                      type="text"
                      value={payFor}
                      onChange={(e) => setPayFor(e.target.value)}
                      className="w-full px-0 py-2 border-b border-gray-300 text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <p className="text-[12px] text-gray-500 mt-1">till 2031</p>
                  </div>

                  {/* Payout Mode */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Payout Mode</label>
                    <select
                      value={payoutMode}
                      onChange={(e) => setPayoutMode(e.target.value)}
                      className="w-full px-0 py-0 border-b border-gray-300 text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>Lumpsum</option>
                      <option>Monthly Income</option>
                      <option>Both</option>
                    </select>
                  </div>

                  {/* Policy Term in Years */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Policy Term in Years</label>
                    <input
                      type="text"
                      value={policyTerm}
                      onChange={(e) => setPolicyTerm(e.target.value)}
                      className="w-full px-0 py-2 border-b border-gray-300 text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <p className="text-[12px] text-gray-500 mt-1">till 2040</p>
                  </div>

                  {/* Return of Premium */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Return of Premium</label>
                    <select
                      value={returnOfPremium}
                      onChange={(e) => setReturnOfPremium(e.target.value)}
                      className="w-full px-0 py-0 border-b border-gray-300 text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>All</option>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>

                  {/* Assumed Returns Percentage */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Assumed Returns Percentage</label>
                    <select
                      value={assumedReturns}
                      onChange={(e) => setAssumedReturns(e.target.value)}
                      className="w-full px-0 py-0 border-b border-gray-300 text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>@ 8%</option>
                      <option>@ 4%</option>
                      <option>@ 10%</option>
                    </select>
                  </div>

                  {/* Insurers */}
                  <div className="mb-4">
                    <label className="block text-[12px] text-gray-700 mb-2">Insurers</label>
                    <select
                      value={insurers}
                      onChange={(e) => setInsurers(e.target.value)}
                      className="w-full px-0 py-0 border-b border-gray-300 text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>All</option>
                      <option>HDFC Life</option>
                      <option>ICICI Prudential</option>
                      <option>Bajaj Allianz</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Side - Plans List */}
              <div className="flex-1">
                <div className="space-y-4">
                  {plans.map((plan) => (
                    <div key={plan.id} className="bg-white rounded-lg p-6 shadow-sm">
                      {/* Plan Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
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

                      {/* Plan Info */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-red-600 rounded flex items-center justify-center">
                            <span className="text-white text-[10px] font-bold">HDFC<br/>Life</span>
                          </div>
                          <div>
                            <h3 className="text-[18px] font-semibold text-gray-900 mb-1">{plan.name}</h3>
                            {plan.subtitle && (
                              <p className="text-[14px] text-gray-600">{plan.subtitle}</p>
                            )}
                          </div>
                        </div>

                        {/* Investment and Returns */}
                        <div className="text-right">
                          <div className="mb-4">
                            <p className="text-[12px] text-gray-600 mb-1">Investment</p>
                            <p className="text-[24px] font-bold text-gray-900">{plan.investment}</p>
                            <p className="text-[12px] text-gray-600">{plan.investmentSubtext}</p>
                          </div>
                          <div>
                            <p className="text-[12px] text-gray-600 mb-1">
                              <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[11px] font-medium mr-1">
                                {plan.multiplier}
                              </span>
                              Returns
                            </p>
                            <p className="text-[24px] font-bold text-gray-900">{plan.returns}</p>
                          </div>
                        </div>
                      </div>

                      {/* Plan Details Grid */}
                      <div className="grid grid-cols-4 gap-4 mb-4 border-t pt-4">
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">
                            Lumpsum Benefit {plan.lumpsumBenefitAge || 'at age 45'}
                          </p>
                          <p className="text-[16px] font-bold text-gray-900">{plan.lumpsumBenefit}</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">Death Cover {plan.deathCoverAge}</p>
                          <p className="text-[16px] font-bold text-gray-900">{plan.deathCover}</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">Payment Term/Policy Term</p>
                          <p className="text-[16px] font-bold text-gray-900">{plan.paymentTerm}</p>
                        </div>
                        <div>
                          <p className="text-[12px] text-gray-600 mb-1">Tax Savings Benefit</p>
                          <p className="text-[16px] font-bold text-gray-900">{plan.taxSavings}</p>
                        </div>
                      </div>

                      {/* Points */}
                      <div className="mb-4">
                        <p className="text-[12px] text-gray-600 mb-1">Points</p>
                        <p className="text-[16px] font-semibold text-[#FF6B35]">{plan.points}</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between">
                        {plan.hasAddOns && (
                          <button
                            onClick={() => handleViewAddOns(plan)}
                            className="text-[14px] text-[#FF6B35] font-medium hover:underline"
                          >
                            View available add ons ↓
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

export default ULIPInvestmentPlan;
