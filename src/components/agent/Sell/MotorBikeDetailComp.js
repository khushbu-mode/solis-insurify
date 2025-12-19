'use client';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import Header from '../../layouts/Header';

const MotorBikeDetailComp = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [makeModel, setMakeModel] = useState('');
  const [manufacturingYear, setManufacturingYear] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [variant, setVariant] = useState('');
  const [leadName, setLeadName] = useState('');

  // Check if it's car or motor based on URL
  const isCar = pathname?.includes('/car');

  const handleNext = () => {
    if (makeModel && manufacturingYear && fuelType && variant && leadName) {
      if (isCar) {
        router.push('/agent/sell-categories/car/quotes');
      } else {
        router.push('/agent/sell-categories/motor/quotes');
      }
    }
  };

  const handleBackToHome = () => {
    router.push('/agent/sell-categories');
  };

  return (
    <div className="flex h-screen bg-white">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 bg-[#F5F5F5]">
          <div className="flex h-full">
            {/* Left Sidebar - Steps */}
            <div className="p-8 pt-12 relative">
              {/* Vertical Line */}
              <div className="absolute left-[42px] top-14 bottom-0 w-[1px] bg-gray-300 h-24"></div>

              <div className="space-y-5 relative z-10">
                {/* Step 1 - Completed */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FontAwesomeIcon icon={faCheck} className="text-white text-[10px]" />
                  </div>
                  <span className="text-[13px] font-normal text-gray-900 leading-tight">
                    {isCar ? 'Car' : 'Bike'} registration information
                  </span>
                </div>

                {/* Step 2 - Current/Completed */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FontAwesomeIcon icon={faCheck} className="text-white text-[10px]" />
                  </div>
                  <span className="text-[13px] font-normal text-gray-900 leading-tight">Your {isCar ? 'Car' : 'Bike'} detail</span>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    makeModel && manufacturingYear && fuelType && variant
                      ? 'bg-green-500'
                      : 'bg-gray-300'
                  }`}>
                    {makeModel && manufacturingYear && fuelType && variant ? (
                      <FontAwesomeIcon icon={faCheck} className="text-white text-[10px]" />
                    ) : (
                      <span className="text-gray-600 text-[11px] font-normal">3</span>
                    )}
                  </div>
                  <span className={`text-[13px] leading-tight ${
                    makeModel && manufacturingYear && fuelType && variant
                      ? 'font-normal text-gray-900'
                      : 'text-gray-400'
                  }`}>
                    Save your quote now
                  </span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 py-4 px-8">
              <div className="max-w-3xl">
                {/* Title */}
                <h1 className="text-[24px] font-medium text-gray-900 mb-6 pb-4 border-b border-gray-300">
                  Create a quotes for {isCar ? 'four wheeler' : 'two wheeler'}
                </h1>

                {/* Main Card */}
                <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
                  {/* Vehicle Icon and Title */}
                  <div className="flex items-center gap-3 mb-6">
                    <img
                      src={isCar ? '/categories/car.png' : '/categories/moto.png'}
                      alt={isCar ? 'Four Wheeler' : 'Two Wheeler'}
                      className="w-8 h-8 object-contain"
                    />
                    <h2 className="text-[16px] font-medium text-gray-900">
                      {isCar ? 'Car' : 'Bike'} registration information
                    </h2>
                  </div>

                  {/* Make & Model Input */}
                  <div className="mb-6">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Make & Model
                    </label>
                    <input
                      type="text"
                      value={makeModel}
                      onChange={(e) => setMakeModel(e.target.value)}
                      placeholder="Passion pro"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Manufacturing Year - Shows when Make & Model is filled */}
                  {makeModel && (
                    <>
                      <div className="mb-6">
                        <label className="block text-[14px] font-normal text-gray-900 mb-2">
                          Manufacturing Year
                        </label>
                        <select
                          value={manufacturingYear}
                          onChange={(e) => setManufacturingYear(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 text-[13px] bg-white focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 appearance-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 1rem center',
                            backgroundSize: '12px'
                          }}
                        >
                          <option value="">Select year</option>
                          <option value="2024">2024</option>
                          <option value="2025">2025</option>
                        </select>
                      </div>

                      {/* Fuel Type - Shows when Manufacturing Year is selected */}
                      {manufacturingYear && (
                        <>
                          <div className="mb-6">
                            <label className="block text-[14px] font-normal text-gray-900 mb-3">
                              Fuel Type
                            </label>

                            <div className="flex items-center gap-6">
                              {/* Petrol Radio */}
                              <div className="flex items-center">
                                <input
                                  type="radio"
                                  id="petrol"
                                  name="fuelType"
                                  value="petrol"
                                  checked={fuelType === 'petrol'}
                                  onChange={(e) => setFuelType(e.target.value)}
                                  className="w-4 h-4 text-[#FF6B35] border-gray-300 focus:ring-[#FF6B35] accent-[#FF6B35]"
                                  style={{ accentColor: '#FF6B35' }}
                                />
                                <label
                                  htmlFor="petrol"
                                  className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                                >
                                  Petrol
                                </label>
                              </div>

                              {/* Electric Radio */}
                              <div className="flex items-center">
                                <input
                                  type="radio"
                                  id="electric"
                                  name="fuelType"
                                  value="electric"
                                  checked={fuelType === 'electric'}
                                  onChange={(e) => setFuelType(e.target.value)}
                                  className="w-4 h-4 text-[#FF6B35] border-gray-300 focus:ring-[#FF6B35] accent-[#FF6B35]"
                                  style={{ accentColor: '#FF6B35' }}
                                />
                                <label
                                  htmlFor="electric"
                                  className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                                >
                                  Electric
                                </label>
                              </div>
                            </div>
                          </div>

                          {/* Variant - Shows when Fuel Type is selected */}
                          {fuelType && (
                            <div className="mb-6">
                              <label className="block text-[14px] font-normal text-gray-900 mb-2">
                                Variant
                              </label>
                              <select
                                value={variant}
                                onChange={(e) => setVariant(e.target.value)}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 text-[13px] bg-white focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 appearance-none"
                                style={{
                                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                                  backgroundRepeat: 'no-repeat',
                                  backgroundPosition: 'right 1rem center',
                                  backgroundSize: '12px'
                                }}
                              >
                                <option value="">Select</option>
                                <option value="Passion Xpro Self start (97CC)">Passion Xpro Self start (97CC)</option>
                              </select>
                            </div>
                          )}

                          {/* Lead Name - Shows when Variant is selected */}
                          {fuelType && variant && (
                            <div className="mb-6">
                              <label className="block text-[14px] font-normal text-gray-900 mb-2">
                                Lead name
                              </label>
                              <input
                                type="text"
                                value={leadName}
                                onChange={(e) => setLeadName(e.target.value)}
                                placeholder="Auto Fetch Lead name"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                              />
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-3 w-full">
                    <button
                      onClick={handleBackToHome}
                      className="flex-1 px-6 py-2.5 border border-gray-300 rounded-md text-[14px] font-normal text-gray-700 bg-white hover:bg-gray-50 transition"
                    >
                      Back to Home
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={!makeModel || (makeModel && !manufacturingYear) || (makeModel && manufacturingYear && !fuelType) || (makeModel && manufacturingYear && fuelType && !variant) || (makeModel && manufacturingYear && fuelType && variant && !leadName)}
                      className={`flex-1 px-6 py-2.5 rounded-md text-[14px] font-normal transition ${
                        makeModel && manufacturingYear && fuelType && variant && leadName
                          ? 'bg-[#2D3691] text-white hover:bg-[#2f3a8f]'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MotorBikeDetailComp;
