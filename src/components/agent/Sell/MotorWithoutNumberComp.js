'use client';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import Header from '../../layouts/Header';

const MotorWithoutNumberComp = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [registrationLocation, setRegistrationLocation] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [registrationDate, setRegistrationDate] = useState('');
  const [isNewVehicle, setIsNewVehicle] = useState(false);

  // Check if it's car or motor based on URL
  const isCar = pathname?.includes('/car');

  const handleNext = () => {
    if (registrationLocation) {
      console.log('Registration Location:', registrationLocation);
      if (isCar) {
        router.push('/agent/sell-categories/car/bike-detail');
      } else {
        router.push('/agent/sell-categories/motor/bike-detail');
      }
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleRegistrationNumberClick = () => {
    if (isCar) {
      router.push('/agent/sell-categories/car');
    } else {
      router.push('/agent/sell-categories/motor');
    }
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
                {/* Step 1 */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FontAwesomeIcon icon={faCheck} className="text-white text-[10px]" />
                  </div>
                  <span className="text-[13px] font-normal text-gray-900 leading-tight">
                    {isCar ? 'Car' : 'Bike'} registration information
                  </span>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-gray-600 text-[11px] font-normal">2</span>
                  </div>
                  <span className="text-[13px] text-gray-400 leading-tight">Your {isCar ? 'Car' : 'Bike'} detail</span>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-gray-600 text-[11px] font-normal">3</span>
                  </div>
                  <span className="text-[13px] text-gray-400 leading-tight">Save your quote now</span>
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

                  {/* Registration Location Input */}
                  <div className="mb-4">
                    <label className="block text-[14px] font-normal text-gray-900 mb-2">
                      Registration Location
                    </label>
                    <input
                      type="text"
                      value={registrationLocation}
                      onChange={(e) => setRegistrationLocation(e.target.value)}
                      placeholder="Eg. DL01-Delhi"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Show additional fields when registration location is filled */}
                  {registrationLocation && (
                    <>
                      {/* I have registration number link */}
                      <div className="mb-4">
                        <button
                          onClick={handleRegistrationNumberClick}
                          className="text-[16px] font-medium text-[#FF6B35] hover:underline underline"
                        >
                          I have regisration number
                        </button>
                      </div>

                      {/* Registration Date */}
                      <div className="mb-4">
                        <label className="block text-[14px] font-medium text-gray-900 mb-2">
                          Registration Date
                        </label>
                        <input
                          type="date"
                          value={registrationDate}
                          onChange={(e) => setRegistrationDate(e.target.value)}
                          placeholder="12/04/2025"
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-gray-900 text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      {/* Checkbox - I don't have registration date */}
                      <div className="mb-6">
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            id="isNewVehicle"
                            checked={isNewVehicle}
                            onChange={(e) => setIsNewVehicle(e.target.checked)}
                            className="w-4 h-4 mt-0.5 border-gray-300 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <label
                            htmlFor="isNewVehicle"
                            className="text-[14px] font-regular text-gray-700 cursor-pointer"
                          >
                            I don't have registration date, it's a new vehicle
                          </label>
                        </div>
                      </div>
                    </>
                  )}

                  {/* I have registration number link - Shows when registration location is empty */}
                  {!registrationLocation && (
                    <div className="mb-6">
                      <button
                        onClick={handleRegistrationNumberClick}
                        className="text-[16px] font-semibold text-[#FF6B35] hover:underline underline"
                      >
                        I have regisration number
                      </button>
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-3 w-full ">
                    <button
                      onClick={handleBack}
                      className="px-12 py-2.5 border border-gray-300 rounded-md text-[14px] font-normal text-gray-700 bg-white hover:bg-gray-50 transition"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={!registrationLocation}
                      className={`px-12 py-2.5 rounded-md text-[14px] font-normal transition ${
                        registrationLocation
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

export default MotorWithoutNumberComp;
