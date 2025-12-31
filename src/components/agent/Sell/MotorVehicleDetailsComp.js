'use client';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Header from '../../layouts/Header';

const MotorVehicleDetailsComp = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [policyType, setPolicyType] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [previousPolicyExpired, setPreviousPolicyExpired] = useState(false);
  const [previousPolicyType, setPreviousPolicyType] = useState('');
  const [leadName, setLeadName] = useState('');
  const [madeClaimsPreviousYear, setMadeClaimsPreviousYear] = useState('');
  const [previousPolicyNCB, setPreviousPolicyNCB] = useState('');
  const [previousPolicyInsurer, setPreviousPolicyInsurer] = useState('');

  // Check if it's car or motor based on URL
  const isCar = pathname?.includes('/car');

  const handleNext = () => {
    if (isCar) {
      router.push('/agent/sell-categories/car/quotes');
    } else {
      router.push('/agent/sell-categories/motor/quotes');
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleNotRightVehicle = () => {
    if (isCar) {
      router.push('/agent/sell-categories/car');
    } else {
      router.push('/agent/sell-categories/motor');
    }
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-3xl mx-auto">
            {/* Title */}
            <h1 className="text-[24px] font-medium text-gray-900 mb-8 border-b pb-4 border-gray-200">
              Create a quotes for {isCar ? 'four wheeler' : 'two wheeler'}
            </h1>

            {/* Main Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              {/* Vehicle Info */}
              <div className="mb-6">
                <p className="text-[14px] text-gray-700 mb-1">
                  Give us the following to provide accurate quotes for
                </p>
                <p className="text-[15px] font-semibold text-gray-900">
                  Hero Honda Pro Self Start Wheel (110 CC)
                </p>
              </div>

              {/* Not the right vehicle link */}
              <div className="mb-8">
                <button
                  onClick={handleNotRightVehicle}
                  className="text-[14px] text-[#FF6B35] hover:underline underline"
                >
                  Not the right vehicle?
                </button>
              </div>

              {/* Policy Type Question */}
              <div className="mb-6">
                <label className="block text-[15px] font-normal text-gray-900 mb-3">
                  What type of policy do you want to buy?
                </label>

                <div className="flex items-center gap-6">
                  {/* Comprehensive Radio */}
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="comprehensive"
                      name="policyType"
                      value="comprehensive"
                      checked={policyType === 'comprehensive'}
                      onChange={(e) => setPolicyType(e.target.value)}
                      className="w-[18px] h-[18px] cursor-pointer appearance-none border-2 border-gray-400 rounded-full checked:border-[6px] checked:border-[#FF6B35] focus:outline-none focus:ring-0 transition-all"
                    />
                    <label
                      htmlFor="comprehensive"
                      className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                    >
                      Comprehensive
                    </label>
                  </div>

                  {/* Third Party Radio */}
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="thirdParty"
                      name="policyType"
                      value="thirdParty"
                      checked={policyType === 'thirdParty'}
                      onChange={(e) => setPolicyType(e.target.value)}
                      className="w-[18px] h-[18px] cursor-pointer appearance-none border-2 border-gray-400 rounded-full checked:border-[6px] checked:border-[#FF6B35] focus:outline-none focus:ring-0 transition-all"
                    />
                    <label
                      htmlFor="thirdParty"
                      className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                    >
                      Third Party
                    </label>
                  </div>
                </div>
              </div>

              {/* Choose Policy Expiry Date - Shows only when Comprehensive is selected */}
              {policyType === 'comprehensive' && (
                <>
                  <div className="mb-6">
                    <label className="block text-[15px] font-normal text-gray-900 mb-3">
                      Choose Policy Expiry Date
                    </label>
                    <input
                      type="text"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      placeholder="dd/mm/yyyy"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      onFocus={(e) => (e.target.type = 'date')}
                      onBlur={(e) => {
                        if (!e.target.value) e.target.type = 'text';
                      }}
                    />

                    {/* Checkbox */}
                    <div className="flex items-start gap-2 mt-3">
                      <input
                        type="checkbox"
                        id="previousPolicyExpired"
                        checked={previousPolicyExpired}
                        onChange={(e) => setPreviousPolicyExpired(e.target.checked)}
                        className="w-4 h-4 mt-0.5 border-gray-300 rounded text-[#2D3691] focus:ring-[#2D3691] accent-[#2D3691]"
                        style={{ accentColor: '#2D3691' }}
                      />
                      <label
                        htmlFor="previousPolicyExpired"
                        className="text-[13px] font-normal text-gray-700 cursor-pointer"
                      >
                        Previous policy expired more than 90 days ago
                      </label>
                    </div>
                  </div>

                  {/* Previous Policy Type - Shows when date is filled */}
                  {expiryDate && (
                    <>
                      <div className="mb-6">
                        <label className="block text-[15px] font-normal text-gray-900 mb-3">
                          Previous policy type?
                        </label>

                        <div className="flex items-center gap-6">
                          {/* Comprehensive Radio */}
                          <div className="flex items-center">
                            <input
                              type="radio"
                              id="prevComprehensive"
                              name="previousPolicyType"
                              value="comprehensive"
                              checked={previousPolicyType === 'comprehensive'}
                              onChange={(e) => setPreviousPolicyType(e.target.value)}
                              className="w-[18px] h-[18px] cursor-pointer appearance-none border-2 border-gray-400 rounded-full checked:border-[6px] checked:border-[#FF6B35] focus:outline-none focus:ring-0 transition-all"
                            />
                            <label
                              htmlFor="prevComprehensive"
                              className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                            >
                              Comprehensive
                            </label>
                          </div>

                          {/* Third Party Radio */}
                          <div className="flex items-center">
                            <input
                              type="radio"
                              id="prevThirdParty"
                              name="previousPolicyType"
                              value="thirdParty"
                              checked={previousPolicyType === 'thirdParty'}
                              onChange={(e) => setPreviousPolicyType(e.target.value)}
                              className="w-[18px] h-[18px] cursor-pointer appearance-none border-2 border-gray-400 rounded-full checked:border-[6px] checked:border-[#FF6B35] focus:outline-none focus:ring-0 transition-all"
                            />
                            <label
                              htmlFor="prevThirdParty"
                              className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                            >
                              Third Party
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Made any claims in previous year - Shows when Previous Policy Type is Comprehensive */}
                      {previousPolicyType === 'comprehensive' && (
                        <>
                          <div className="mb-6">
                            <label className="block text-[15px] font-normal text-gray-900 mb-3">
                              Made any claims in previous year?
                            </label>

                            <div className="flex items-center gap-6">
                              {/* No Radio */}
                              <div className="flex items-center">
                                <input
                                  type="radio"
                                  id="claimsNo"
                                  name="madeClaimsPreviousYear"
                                  value="no"
                                  checked={madeClaimsPreviousYear === 'no'}
                                  onChange={(e) => setMadeClaimsPreviousYear(e.target.value)}
                                  className="w-[18px] h-[18px] cursor-pointer appearance-none border-2 border-gray-400 rounded-full checked:border-[6px] checked:border-[#FF6B35] focus:outline-none focus:ring-0 transition-all"
                                />
                                <label
                                  htmlFor="claimsNo"
                                  className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                                >
                                  No
                                </label>
                              </div>

                              {/* Yes Radio */}
                              <div className="flex items-center">
                                <input
                                  type="radio"
                                  id="claimsYes"
                                  name="madeClaimsPreviousYear"
                                  value="yes"
                                  checked={madeClaimsPreviousYear === 'yes'}
                                  onChange={(e) => setMadeClaimsPreviousYear(e.target.value)}
                                  className="w-[18px] h-[18px] cursor-pointer appearance-none border-2 border-gray-400 rounded-full checked:border-[6px] checked:border-[#FF6B35] focus:outline-none focus:ring-0 transition-all"
                                />
                                <label
                                  htmlFor="claimsYes"
                                  className="ml-2 text-[14px] font-normal text-gray-900 cursor-pointer"
                                >
                                  Yes
                                </label>
                              </div>
                            </div>
                          </div>

                          {/* Previous policy NCB - Shows when No is selected */}
                          {madeClaimsPreviousYear === 'no' && (
                            <>
                              <div className="mb-6">
                                <label className="block text-[15px] font-normal text-gray-900 mb-3">
                                  Previous policy NCB (No Claim Bonus) Refer to your current policy copy to know correct NCB
                                </label>
                                <select
                                  value={previousPolicyNCB}
                                  onChange={(e) => setPreviousPolicyNCB(e.target.value)}
                                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 appearance-none"
                                  style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                                    backgroundRepeat: 'no-repeat',
                                    backgroundPosition: 'right 1rem center',
                                    backgroundSize: '12px'
                                  }}
                                >
                                  <option value="">Select</option>
                                  <option value="0%">0%</option>
                                  <option value="20%">20%</option>
                                  <option value="25%">25%</option>
                                  <option value="35%">35%</option>
                                  <option value="45%">45%</option>
                                  <option value="50%">50%</option>
                                </select>
                              </div>

                              {/* Previous policy insurer - Shows when NCB is selected */}
                              {previousPolicyNCB && (
                                <div className="mb-6">
                                  <label className="block text-[15px] font-normal text-gray-900 mb-3">
                                    Previous policy insurer?
                                  </label>
                                  <select
                                    value={previousPolicyInsurer}
                                    onChange={(e) => setPreviousPolicyInsurer(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 appearance-none"
                                    style={{
                                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                                      backgroundRepeat: 'no-repeat',
                                      backgroundPosition: 'right 1rem center',
                                      backgroundSize: '12px'
                                    }}
                                  >
                                    <option value="">Select</option>
                                    <option value="Acko General insurance">Acko General insurance</option>
                                    <option value="Bajaj Allianz">Bajaj Allianz</option>
                                    <option value="Bharti AXA">Bharti AXA</option>
                                    <option value="COCO DHFL">COCO DHFL</option>
                                    <option value="Cholamandalam MS">Cholamandalam MS</option>
                                  </select>
                                </div>
                              )}

                              {/* Lead name - Shows when insurer is selected */}
                              {previousPolicyInsurer && (
                                <div className="mb-6">
                                  <label className="block text-[15px] font-normal text-gray-900 mb-3">
                                    Lead name
                                  </label>
                                  <input
                                    type="text"
                                    value={leadName}
                                    onChange={(e) => setLeadName(e.target.value)}
                                    placeholder="Auto Fetch Lead name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                  />
                                </div>
                              )}
                            </>
                          )}

                          {/* Previous policy insurer - Shows when Yes is selected */}
                          {madeClaimsPreviousYear === 'yes' && (
                            <>
                              <div className="mb-6">
                                <label className="block text-[15px] font-normal text-gray-900 mb-3">
                                  Previous policy insurer?
                                </label>
                                <select
                                  value={previousPolicyInsurer}
                                  onChange={(e) => setPreviousPolicyInsurer(e.target.value)}
                                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-[14px] text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400 appearance-none"
                                  style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                                    backgroundRepeat: 'no-repeat',
                                    backgroundPosition: 'right 1rem center',
                                    backgroundSize: '12px'
                                  }}
                                >
                                  <option value="">Select</option>
                                  <option value="Acko General insurance">Acko General insurance</option>
                                  <option value="Bajaj Allianz">Bajaj Allianz</option>
                                  <option value="Bharti AXA">Bharti AXA</option>
                                  <option value="COCO DHFL">COCO DHFL</option>
                                  <option value="Cholamandalam MS">Cholamandalam MS</option>
                                </select>
                              </div>

                              {/* Lead name - Shows when insurer is selected */}
                              {previousPolicyInsurer && (
                                <div className="mb-6">
                                  <label className="block text-[15px] font-normal text-gray-900 mb-3">
                                    Lead name
                                  </label>
                                  <input
                                    type="text"
                                    value={leadName}
                                    onChange={(e) => setLeadName(e.target.value)}
                                    placeholder="Auto Fetch Lead name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                  />
                                </div>
                              )}
                            </>
                          )}
                        </>
                      )}

                      {/* Lead Name - Shows when Previous Policy Type is Third Party */}
                      {previousPolicyType === 'thirdParty' && (
                        <div className="mb-6">
                          <label className="block text-[15px] font-normal text-gray-900 mb-3">
                            Lead name
                          </label>
                          <input
                            type="text"
                            value={leadName}
                            onChange={(e) => setLeadName(e.target.value)}
                            placeholder="Auto Fetch Lead name"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      )}
                    </>
                  )}

                  {/* Lead Name - Shows when checkbox is checked */}
                  {previousPolicyExpired && (
                    <div className="mb-6">
                      <label className="block text-[15px] font-normal text-gray-900 mb-3">
                        Lead name
                      </label>
                      <input
                        type="text"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Auto Fetch Lead name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  )}
                </>
              )}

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
                  disabled={
                    !policyType ||
                    !leadName ||
                    (policyType === 'comprehensive' && expiryDate && previousPolicyType === 'comprehensive' && !madeClaimsPreviousYear) ||
                    (policyType === 'comprehensive' && expiryDate && previousPolicyType === 'comprehensive' && madeClaimsPreviousYear === 'no' && !previousPolicyInsurer) ||
                    (policyType === 'comprehensive' && expiryDate && previousPolicyType === 'comprehensive' && madeClaimsPreviousYear === 'yes' && !previousPolicyInsurer)
                  }
                  className={`flex-1 px-6 py-3 rounded-lg text-[15px] font-medium transition ${
                    policyType &&
                    leadName &&
                    !(policyType === 'comprehensive' && expiryDate && previousPolicyType === 'comprehensive' && !madeClaimsPreviousYear) &&
                    !(policyType === 'comprehensive' && expiryDate && previousPolicyType === 'comprehensive' && madeClaimsPreviousYear === 'no' && !previousPolicyInsurer) &&
                    !(policyType === 'comprehensive' && expiryDate && previousPolicyType === 'comprehensive' && madeClaimsPreviousYear === 'yes' && !previousPolicyInsurer)
                      ? 'bg-[#3B4CB8] text-white hover:bg-[#2f3a8f]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {previousPolicyExpired ? 'Save & Continue' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MotorVehicleDetailsComp;
