'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const TermLifeInsurance = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Tell us about the Insured
  const [gender, setGender] = useState('Male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [smokeOrChew, setSmokeOrChew] = useState('');
  const [pincode, setPincode] = useState('');

  // Step 2: Professional details of Insured
  const [occupation, setOccupation] = useState('Salaried');
  const [educationalQualification, setEducationalQualification] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');
  const [sumAssured, setSumAssured] = useState('');

  // Step 3: Save your quote now
  const [leadName, setLeadName] = useState('');

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to term plans page
      router.push('/agent/sell-categories/life/term-plan/plans');
    }
  };

  const steps = [
    { number: 1, label: 'Tell us about the Insured' },
    { number: 2, label: 'Professional details of Insured' },
    { number: 3, label: 'Save your quote now' },
  ];

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-[24px] font-medium text-gray-900 mb-8 border-b pb-4 border-gray-300">
              Create a quotes for Life Insurance
            </h1>

            <div className="flex gap-5">
              {/* Left Side - Stepper */}
              <div className="w-74 flex-shrink-0">
                <div className="p-6">
                  {steps.map((step, index) => (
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
                <div className="bg-white rounded-lg  p-8">
                  {/* Step 1: Tell us about the Insured */}
                  {currentStep === 1 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-blue-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Term Life Insurance
                        </h2>
                      </div>

                      <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                        Tell us about the Insured...
                      </h3>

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
                        <div className="relative">
                          <input
                            type="text"
                            value={dateOfBirth}
                            onChange={(e) => setDateOfBirth(e.target.value)}
                            placeholder="dd/mm/yyyy"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                          </span>
                        </div>
                      </div>

                      {/* Smoke or Chew Tobacco */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Smoke or Chew Tobacco
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="smoke"
                              value="Yes"
                              checked={smokeOrChew === 'Yes'}
                              onChange={(e) => setSmokeOrChew(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Yes</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="smoke"
                              value="No"
                              checked={smokeOrChew === 'No'}
                              onChange={(e) => setSmokeOrChew(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">No</span>
                          </label>
                        </div>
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
                          maxLength={8}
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

                  {/* Step 2: Professional details of Insured */}
                  {currentStep === 2 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-blue-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Term Life Insurance
                        </h2>
                      </div>

                      <h3 className="text-[16px] font-medium text-gray-900 mb-6">
                        Professional details of Insured
                      </h3>

                      {/* Occupation */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Occupation
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="occupation"
                              value="Salaried"
                              checked={occupation === 'Salaried'}
                              onChange={(e) => setOccupation(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Salaried</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="occupation"
                              value="Self Employed"
                              checked={occupation === 'Self Employed'}
                              onChange={(e) => setOccupation(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Self Employed</span>
                          </label>
                        </div>
                      </div>

                      {/* Educational Qualification */}
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-3">
                          Educational Qualification
                        </label>
                        <div className="flex gap-6">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="education"
                              value="Graduation and above"
                              checked={educationalQualification === 'Graduation and above'}
                              onChange={(e) => setEducationalQualification(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">Graduation and above</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="education"
                              value="12th Pass"
                              checked={educationalQualification === '12th Pass'}
                              onChange={(e) => setEducationalQualification(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">12th Pass</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="education"
                              value="10th Pass"
                              checked={educationalQualification === '10th Pass'}
                              onChange={(e) => setEducationalQualification(e.target.value)}
                              className="w-4 h-4 text-[#FF6B35] focus:ring-[#FF6B35] border-gray-300"
                            />
                            <span className="ml-2 text-[14px] text-gray-700">10th Pass</span>
                          </label>
                        </div>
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

                      {/* Sum assured amount */}
                      <div className="mb-8">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Sum assured amount
                        </label>
                        <select
                          value={sumAssured}
                          onChange={(e) => setSumAssured(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">1 Cr</option>
                          <option value="25L">25 Lakhs</option>
                          <option value="50L">50 Lakhs</option>
                          <option value="75L">75 Lakhs</option>
                          <option value="1Cr">1 Crore</option>
                          <option value="2Cr">2 Crore</option>
                          <option value="5Cr">5 Crore</option>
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

                  {/* Step 3: Save your quote now */}
                  {currentStep === 3 && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-blue-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <h2 className="text-[16px] font-regular text-gray-900">
                          Term Life Insurance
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
                          onClick={handleNext}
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


export default TermLifeInsurance;
