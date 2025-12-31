'use client';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faComments } from '@fortawesome/free-solid-svg-icons';
import Header from '../../layouts/Header';
import Sidebar from '../../layouts/Sidebar';

const MotorComp = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [vehicleNumber, setVehicleNumber] = useState('');

  // Check vehicle type based on URL
  const isCar = pathname?.includes('/car');
  const isCommercial = pathname?.includes('/commercial');

  // Detect commercial vehicle type
  const isAutos = pathname?.includes('/autos');
  const isTaxi = pathname?.includes('/taxi');
  const isGoodCarrying = pathname?.includes('/good-carrying');
  const isBus = pathname?.includes('/bus');
  const isTwoWheeler = pathname?.includes('/two-wheeler');

  // Get vehicle info
  const getVehicleInfo = () => {
    if (isAutos) return { name: 'Autos', icon: '/categories/moto.png' };
    if (isTaxi) return { name: 'Taxi', icon: '/categories/car.png' };
    if (isGoodCarrying) return { name: 'Good carrying', icon: '/categories/truck.png' };
    if (isBus) return { name: 'Bus', icon: '/categories/truck.png' };
    if (isTwoWheeler) return { name: 'Two wheeler', icon: '/categories/moto.png' };
    if (isCar) return { name: 'Four Wheeler', icon: '/categories/car.png' };
    return { name: 'Two Wheeler', icon: '/categories/moto.png' };
  };

  const vehicleInfo = getVehicleInfo();

  // Get base route
  const getBaseRoute = () => {
    if (isCommercial) {
      if (isAutos) return '/agent/sell-categories/commercial/autos';
      if (isTaxi) return '/agent/sell-categories/commercial/taxi';
      if (isGoodCarrying) return '/agent/sell-categories/commercial/good-carrying';
      if (isBus) return '/agent/sell-categories/commercial/bus';
      if (isTwoWheeler) return '/agent/sell-categories/commercial/two-wheeler';
    }
    if (isCar) return '/agent/sell-categories/car';
    return '/agent/sell-categories/motor';
  };

  const handleNext = () => {
    console.log('Next button clicked, vehicle number:', vehicleNumber);
    router.push(`${getBaseRoute()}/vehicle-details`);
  };

  const handleQuoteWithoutNumber = () => {
    router.push(`${getBaseRoute()}/without-number`);
  };

  const handleGetHelp = () => {
    // Handle get help on chat
    console.log('Get help clicked');
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      {/* <Sidebar /> */}
      <div className="flex-1 flex flex-col ">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-3xl mx-auto">
            {/* Title */}
            <h1 className="text-[24px] font-medium text-gray-900 mb-8 border-b pb-4 border-gray-200">
              Create a quotes for {isCar ? 'four wheeler' : 'two wheeler'}
            </h1>

            {/* Main Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
              {/* Wheeler Icon and Title */}
              <div className="flex items-center gap-3 mb-8">
                <img
                  src={isCar ? '/categories/car.png' : '/categories/moto.png'}
                  alt={isCar ? 'Four Wheeler' : 'Two Wheeler'}
                  className="w-10 h-10 object-contain"
                />
                <h2 className="text-[18px] font-medium text-gray-900">
                  {isCar ? 'Four Wheeler' : 'Two Wheeler'}
                </h2>
              </div>

              {/* Vehicle Number Input */}
              <div className="mb-6">
                <label className="block text-[15px] font-normal text-gray-900 mb-3">
                  Have the vehicle number ?
                </label>
                <input
                  type="text"
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                  placeholder="DL5SAK9294"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => router.back()}
                  className="flex-1 px-6 py-3 border border-[#2D3691] text-[#2D3691] rounded-lg text-[15px] font-medium  hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 px-6 py-3 bg-[#2f3a8f] text-white rounded-lg text-[15px] font-medium hover:bg-[#2f3a8f] transition"
                >
                  Next
                </button>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Quote Without Vehicle Number */}
              <button
                onClick={handleQuoteWithoutNumber}
                className="w-full flex items-center justify-between px-4 py-2 hover:bg-gray-50 rounded-lg transition group"
              >
                <span className="text-[15px] font-normal text-gray-900">
                  Quotes without vehicle number
                </span>
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="text-gray-400 text-sm group-hover:text-gray-600"
                />
              </button>
            </div>

            {/* Get Help on Chat */}
            <button
              onClick={handleGetHelp}
              className="w-full flex items-center justify-between px-6 py-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition group"
            >
              <span className="text-[15px] font-normal text-gray-900">
                Get Help on chat
              </span>
              <FontAwesomeIcon
                icon={faChevronRight}
                className="text-gray-400 text-sm group-hover:text-gray-600"
              />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MotorComp;
