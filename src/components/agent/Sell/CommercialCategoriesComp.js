'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';
import MotorComp from './MotorComp';

const CommercialCategoriesComp = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    { label: 'Autos', icon: '/categories/moto.png', route: '/agent/sell-categories/commercial/autos' },
    { label: 'Taxi', icon: '/categories/car.png', route: '/agent/sell-categories/commercial/taxi' },
    { label: 'Good carrying', icon: '/categories/truck.png', route: '/agent/sell-categories/commercial/good-carrying' },
    { label: 'Bus', icon: '/categories/truck.png', route: '/agent/sell-categories/commercial/bus' },
    { label: 'Two wheeler', icon: '/categories/moto.png', route: '/agent/sell-categories/commercial/two-wheeler' },
  ];

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-13 p-8">
          <div className="max-w-5xl mx-auto">
            {/* Title */}
            <h1 className="text-[24px] font-medium text-gray-900 mb-2">
              Commercial Vehicle Categories
            </h1>
            <p className="text-[15px] text-gray-600 mb-8">
              Select a category to create a quote
            </p>

            {/* Categories Grid */}
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="flex flex-wrap gap-16">
                {categories.map((category, index) => (
                  <div
                    key={index}
                    onClick={() => handleCategoryClick(category)}
                    className="flex flex-col items-center text-center gap-3 cursor-pointer transition hover:opacity-80"
                  >
                    <div className={`rounded-full p-6 transition ${
                      selectedCategory?.label === category.label
                        ? 'bg-[#3B4CB8]'
                        : 'bg-white hover:bg-gray-50'
                    }`}>
                      <img
                        src={category.icon}
                        alt={category.label}
                        className="w-20 h-auto object-contain"
                      />
                    </div>
                    <span className="text-[15px] font-medium text-gray-900">
                      {category.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Section - Shows when category is selected */}
            {selectedCategory && (
              <div className="mt-0">
                <MotorComp selectedVehicle={selectedCategory} onBack={() => setSelectedCategory(null)} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CommercialCategoriesComp;
