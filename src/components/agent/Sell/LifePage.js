'use client';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const LifePage = () => {
  const router = useRouter();

  const lifeInsuranceOptions = [
    {
      icon: '/categories/life.png',
      title: 'Term Plan',
      description: 'Purest form of life insurance, with very affordable premiums.',
    },
    {
      icon: '/categories/life.png',
      title: 'ULIP',
      description: 'Plan that combines life cover and investment option.',
    },
    {
      icon: '/categories/life.png',
      title: 'Child Plan',
      description: "Securing a child's financial future",
    },
    {
      icon: '/categories/life.png',
      title: 'Participating Plans',
      description: 'Allow you to share in the profits made by us.',
    },
    {
      icon: '/categories/life.png',
      title: 'Retirement',
      description: 'Designed primarily to build a corpus for your retirement needs.',
    },
    {
      icon: '/categories/life.png',
      title: 'Guaranteed Returns',
      description: 'Offers the benefit of financial cover as well as investments.',
    },
  ];

  const handlePlanClick = (plan) => {
    if (plan.title === 'Term Plan') {
      router.push('/agent/sell-categories/life/term-plan');
    } else if (plan.title === 'ULIP') {
      router.push('/agent/sell-categories/life/ulip');
    } else if (plan.title === 'Child Plan') {
      router.push('/agent/sell-categories/life/child-plan');
    } else if (plan.title === 'Participating Plans') {
      router.push('/agent/sell-categories/life/participating-plans');
    } else if (plan.title === 'Retirement') {
      router.push('/agent/sell-categories/life/retirement-plans');
    } else if (plan.title === 'Guaranteed Returns') {
      router.push('/agent/sell-categories/life/guaranteed-returns');
    } else {
      // Navigate to specific plan page when implemented
      console.log('Selected plan:', plan.title);
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-[24px] font-medium text-gray-900 mb-8 border-b pb-4 border-gray-300">
              Create a quotes for Life Insurance
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {lifeInsuranceOptions.map((option, index) => (
                <div
                  key={index}
                  onClick={() => handlePlanClick(option)}
                  className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
                >
                  <div className="flex flex-col ">
                    <div className="w-16 h-16 mb-4 flex items-center justify-center">
                      <img
                        src={option.icon}
                        alt={option.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-[16px] font-semibold text-gray-900 mb-2">
                      {option.title}
                    </h3>
                    <p className="text-[14px] text-[#4D4D4D] font-regular leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LifePage;
