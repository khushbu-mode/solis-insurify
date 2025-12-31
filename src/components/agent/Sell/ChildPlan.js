'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const ChildPlan = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Tell us about the Insured
  const [childName, setChildName] = useState('');
  const [gender, setGender] = useState('Male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [pincode, setPincode] = useState('');

  // Step 2: Tell us about the Proposer
  const [proposerName, setProposerName] = useState('');
  const [proposerGender, setProposerGender] = useState('Male');
  const [proposerDOB, setProposerDOB] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');

  // Step 3: Suitability Questions
  const [occupation, setOccupation] = useState('');
  const [educationalQualification, setEducationalQualification] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');

  // Step 4: Investment & Payout Details
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [paymentFrequency, setPaymentFrequency] = useState('');
  const [policyTerm, setPolicyTerm] = useState('');

  // Step 5: Save your quote now
  const [leadName, setLeadName] = useState('');

  const steps = [
    { number: 1, label: 'Tell us about the Insured' },
    { number: 2, label: 'Tell us about the Proposer' },
    { number: 3, label: 'Suitability Questions' },
    { number: 4, label: 'Investment & Payout Details' },
    { number: 5, label: 'Save your quote now' },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted');
    router.push('/agent/sell-categories/life/child-plan/plans');
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-[24px] font-medium text-gray-900 mb-8 border-b pb-4 border-gray-300">
              Create a quote for Child Plan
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
                      Child Plan Insurance
                    </h2>
                  </div>

                  <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                    Tell us about the Insured
                  </h3>

                  {/* Child's Name */}
                  <div className="mb-6">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Child's Name
                    </label>
                    <input
                      type="text"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="Enter child's name"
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

                  {/* Pincode */}
                  <div className="mb-8">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Pincode
                    </label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="Enter pincode"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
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

              {/* Step 2: Tell us about the Proposer */}
              {currentStep === 2 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <h2 className="text-[16px] font-regular text-gray-900">
                      Child Plan Insurance
                    </h2>
                  </div>

                  <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                    Tell us about the Proposer
                  </h3>

                  {/* Proposer Name */}
                  <div className="mb-6">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Proposer Name
                    </label>
                    <input
                      type="text"
                      value={proposerName}
                      onChange={(e) => setProposerName(e.target.value)}
                      placeholder="Enter proposer name"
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
                          name="proposerGender"
                          value="Male"
                          checked={proposerGender === 'Male'}
                          onChange={(e) => setProposerGender(e.target.value)}
                          className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                        />
                        <span className="ml-2 text-[14px] text-gray-700">Male</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="proposerGender"
                          value="Female"
                          checked={proposerGender === 'Female'}
                          onChange={(e) => setProposerGender(e.target.value)}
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
                      value={proposerDOB}
                      onChange={(e) => setProposerDOB(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Annual Income */}
                  <div className="mb-8">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Approx Annual Income
                    </label>
                    <select
                      value={annualIncome}
                      onChange={(e) => setAnnualIncome(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select annual income</option>
                      <option value="0-3">0 - 3 Lakhs</option>
                      <option value="3-5">3 - 5 Lakhs</option>
                      <option value="5-7">5 - 7 Lakhs</option>
                      <option value="7-10">7 - 10 Lakhs</option>
                      <option value="10-15">10 - 15 Lakhs</option>
                      <option value="15+">15+ Lakhs</option>
                    </select>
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

              {/* Step 3: Suitability Questions */}
              {currentStep === 3 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <h2 className="text-[16px] font-regular text-gray-900">
                      Child Plans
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
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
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
                      value={educationalQualification}
                      onChange={(e) => setEducationalQualification(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Child Education</option>
                      <option value="Child Education">Child Education</option>
                      <option value="Wealth Creation">Wealth Creation</option>
                      <option value="Retirement Planning">Retirement Planning</option>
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
                          checked={maritalStatus === 'Low'}
                          onChange={(e) => setMaritalStatus(e.target.value)}
                          className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                        />
                        <span className="ml-2 text-[14px] text-gray-700">Low</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="riskAppetite"
                          value="Medium"
                          checked={maritalStatus === 'Medium'}
                          onChange={(e) => setMaritalStatus(e.target.value)}
                          className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                        />
                        <span className="ml-2 text-[14px] text-gray-700">Medium</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="riskAppetite"
                          value="High"
                          checked={maritalStatus === 'High'}
                          onChange={(e) => setMaritalStatus(e.target.value)}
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
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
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

              {/* Step 4: Investment & Payout Details */}
              {currentStep === 4 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <h2 className="text-[16px] font-regular text-gray-900">
                      Participating Plans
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
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(e.target.value)}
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
                      value={policyTerm}
                      onChange={(e) => setPolicyTerm(e.target.value)}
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
                  <div className="mb-8">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Policy Term (PT)
                    </label>
                    <select
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(e.target.value)}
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

              {/* Step 5: Save your quote now */}
              {currentStep === 5 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <h2 className="text-[16px] font-regular text-gray-900">
                      Child Plan Insurance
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

export default ChildPlan;
