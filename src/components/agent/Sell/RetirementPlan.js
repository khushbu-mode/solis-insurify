'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const RetirementPlan = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Tell us about the Insured
  const [isProposerInsured, setIsProposerInsured] = useState('Yes');
  const [insuredName, setInsuredName] = useState('');
  const [gender, setGender] = useState('Male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');
  const [pincode, setPincode] = useState('');

  // Step 2: Suitability Questions
  const [lifeStatus, setLifeStatus] = useState('Married with Kids');
  const [investmentGoals, setInvestmentGoals] = useState('Retirement');
  const [riskAppetite, setRiskAppetite] = useState('');
  const [existingPolicyCover, setExistingPolicyCover] = useState('');

  // Step 3: Investment & Payout Details
  const [paymentFrequency, setPaymentFrequency] = useState('');
  const [amount, setAmount] = useState('');
  const [investFor, setInvestFor] = useState('');
  const [policyTerm, setPolicyTerm] = useState('');
  const [pensionFor, setPensionFor] = useState('Single Life');

  // Step 4: Save your quote now
  const [leadName, setLeadName] = useState('');

  const steps = [
    { number: 1, label: 'Tell us about the Insured' },
    { number: 2, label: 'Suitability Questions' },
    { number: 3, label: 'Investment & Payout Details' },
    { number: 4, label: 'Save your quote now' },
  ];

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted');
    router.push('/agent/sell-categories/life/retirement-plans/plans');
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-[24px] font-medium text-gray-900 mb-8 border-b pb-4 border-gray-300">
              Create a quotes for Retirement Plans
            </h1>

            <div className="flex gap-5">
              {/* Left Side - Stepper */}
              <div className="w-74 flex-shrink-0">
                <div className="p-6">
                  {steps.map((step) => (
                    <div key={step.number} className="flex items-start gap-3 mb-6 last:mb-0">
                      {/* Step Circle */}
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[14px] font-medium ${
                          step.number === currentStep
                            ? 'bg-[#4CAF50] text-white'
                            : step.number < currentStep
                            ? 'bg-[#4CAF50] text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {step.number < currentStep ? '✓' : step.number}
                      </div>

                      {/* Step Label */}
                      <div className="flex-1 pt-1">
                        <p
                          className={`text-[14px] ${
                            step.number === currentStep
                              ? 'text-gray-900 font-medium'
                              : 'text-gray-600 font-normal'
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side - Form Content */}
              <div className="flex-1">
                <div className="bg-white rounded-lg p-8">
                  {/* Step 1: Tell us about the Insured */}
                  {currentStep === 1 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Retirement Plans
                        </h2>
                      </div>

                      <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                        Tell us about the Insured
                      </h3>

                      {/* Is proposer & insured the same person? */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Is proposer & insured the same person ?
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="isProposerInsured"
                              value="Yes"
                              checked={isProposerInsured === 'Yes'}
                              onChange={(e) => setIsProposerInsured(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Yes</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="isProposerInsured"
                              value="No"
                              checked={isProposerInsured === 'No'}
                              onChange={(e) => setIsProposerInsured(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">No</span>
                          </label>
                        </div>
                      </div>

                      {/* Insured Name */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Insured Name
                        </label>
                        <input
                          type="text"
                          value={insuredName}
                          onChange={(e) => setInsuredName(e.target.value)}
                          placeholder="eg. Rajiv Khurana"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      {/* Gender */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Gender
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="gender"
                              value="Male"
                              checked={gender === 'Male'}
                              onChange={(e) => setGender(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Male</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="gender"
                              value="Female"
                              checked={gender === 'Female'}
                              onChange={(e) => setGender(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Female</span>
                          </label>
                        </div>
                      </div>

                      {/* Date of Birth */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      {/* Approx annual income */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Approx annual income
                        </label>
                        <select
                          value={annualIncome}
                          onChange={(e) => setAnnualIncome(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select income</option>
                          <option value="0-3">0 - 3 Lakhs</option>
                          <option value="3-5">3 - 5 Lakhs</option>
                          <option value="5-7">5 - 7 Lakhs</option>
                          <option value="7-10">7 - 10 Lakhs</option>
                          <option value="10-15">10 - 15 Lakhs</option>
                          <option value="15+">15+ Lakhs</option>
                        </select>
                      </div>

                      {/* Pincode */}
                      <div className="mb-8">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Pincode
                        </label>
                        <input
                          type="text"
                          value={pincode}
                          onChange={(e) => setPincode(e.target.value)}
                          placeholder="00000000"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4">
                        <button
                          onClick={handleBack}
                          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-[15px] font-medium text-gray-700 hover:bg-gray-50 transition"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleNext}
                          className="flex-1 px-6 py-3 bg-[#2D3691] text-white rounded-lg text-[15px] font-medium hover:bg-[#3B4CB8] transition"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Suitability Questions */}
                  {currentStep === 2 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Retirement Plans
                        </h2>
                      </div>

                      <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                        Suitability Questions
                      </h3>

                      {/* Life Status */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Life Status
                        </label>
                        <select
                          value={lifeStatus}
                          onChange={(e) => setLifeStatus(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Married with Kids</option>
                          <option value="Single">Single</option>
                          <option value="Married">Married</option>
                          <option value="Married with Kids">Married with Kids</option>
                        </select>
                      </div>

                      {/* Investment Goals */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Investment Goals
                        </label>
                        <select
                          value={investmentGoals}
                          onChange={(e) => setInvestmentGoals(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="Retirement">Retirement</option>
                          <option value="Wealth Creation">Wealth Creation</option>
                          <option value="Child Education">Child Education</option>
                          <option value="Tax Saving">Tax Saving</option>
                        </select>
                      </div>

                      {/* Risk Appetite */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Risk Appetite
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="riskAppetite"
                              value="Low"
                              checked={riskAppetite === 'Low'}
                              onChange={(e) => setRiskAppetite(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Low</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="riskAppetite"
                              value="Medium"
                              checked={riskAppetite === 'Medium'}
                              onChange={(e) => setRiskAppetite(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Medium</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="riskAppetite"
                              value="High"
                              checked={riskAppetite === 'High'}
                              onChange={(e) => setRiskAppetite(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">High</span>
                          </label>
                        </div>
                      </div>

                      {/* Existing Life Insurance Policy Cover */}
                      <div className="mb-8">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Existing Life Insurance Policy Cover
                        </label>
                        <input
                          type="text"
                          value={existingPolicyCover}
                          onChange={(e) => setExistingPolicyCover(e.target.value)}
                          placeholder="1 Cr"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4">
                        <button
                          onClick={handleBack}
                          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-[15px] font-medium text-gray-700 hover:bg-gray-50 transition"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleNext}
                          className="flex-1 px-6 py-3 bg-[#2D3691] text-white rounded-lg text-[15px] font-medium hover:bg-[#3B4CB8] transition"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Investment & Payout Details */}
                  {currentStep === 3 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Retirement Plans
                        </h2>
                      </div>

                      <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                        How much would you like to invest?
                      </h3>

                      {/* Payment Frequency */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Payment Frequency
                        </label>
                        <select
                          value={paymentFrequency}
                          onChange={(e) => setPaymentFrequency(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Yearly</option>
                          <option value="Monthly">Monthly</option>
                          <option value="Quarterly">Quarterly</option>
                          <option value="Half Yearly">Half Yearly</option>
                          <option value="Yearly">Yearly</option>
                        </select>
                      </div>

                      {/* Amount */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Amount
                        </label>
                        <select
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">₹ 500000</option>
                          <option value="50000">₹ 50,000</option>
                          <option value="100000">₹ 1,00,000</option>
                          <option value="200000">₹ 2,00,000</option>
                          <option value="500000">₹ 5,00,000</option>
                          <option value="1000000">₹ 10,00,000</option>
                        </select>
                      </div>

                      {/* Invest for, i.e. premium paying term (PPT) */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Invest for, i.e. premium paying term (PPT)
                        </label>
                        <select
                          value={investFor}
                          onChange={(e) => setInvestFor(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">10 Years</option>
                          <option value="5">5 Years</option>
                          <option value="10">10 Years</option>
                          <option value="15">15 Years</option>
                          <option value="20">20 Years</option>
                          <option value="25">25 Years</option>
                        </select>
                      </div>

                      {/* Policy Term (PT) */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Policy Term (PT)
                        </label>
                        <select
                          value={policyTerm}
                          onChange={(e) => setPolicyTerm(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">15 Years</option>
                          <option value="10">10 Years</option>
                          <option value="15">15 Years</option>
                          <option value="20">20 Years</option>
                          <option value="25">25 Years</option>
                          <option value="30">30 Years</option>
                        </select>
                      </div>

                      {/* Get pension for */}
                      <div className="mb-8">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Get pension for
                        </label>
                        <div className="flex gap-6 mb-3">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="pensionFor"
                              value="Single Life"
                              checked={pensionFor === 'Single Life'}
                              onChange={(e) => setPensionFor(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Single Life</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="pensionFor"
                              value="Joint Life"
                              checked={pensionFor === 'Joint Life'}
                              onChange={(e) => setPensionFor(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Joint Life</span>
                          </label>
                        </div>
                        {/* Warning message */}
                        <div className="flex items-start gap-2 text-[#FF6B35]">
                          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <p className="text-[12px] leading-relaxed">
                            Single life plans cover one person and end on their passing. Joint life plans cover couples and continue as long as only one partner is alive.
                          </p>
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4">
                        <button
                          onClick={handleBack}
                          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-[15px] font-medium text-gray-700 hover:bg-gray-50 transition"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleNext}
                          className="flex-1 px-6 py-3 bg-[#2D3691] text-white rounded-lg text-[15px] font-medium hover:bg-[#3B4CB8] transition"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Save your quote now */}
                  {currentStep === 4 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Retirement Plans
                        </h2>
                      </div>

                      <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                        Save your quote now
                      </h3>

                      {/* Lead Name */}
                      <div className="mb-8">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Lead Name
                        </label>
                        <input
                          type="text"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="eg. Rajiv Khurana"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4">
                        <button 
                          onClick={handleBack}
                          className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-[15px] font-medium text-gray-700 hover:bg-gray-50 transition"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleSubmit}
                          className="flex-1 px-6 py-3 bg-[#2D3691] text-white rounded-lg text-[15px] font-medium hover:bg-[#3B4CB8] transition"
                        >
                          Save & Continue
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RetirementPlan;
