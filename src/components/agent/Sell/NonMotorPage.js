'use client';
import { useRouter } from 'next/navigation';
import Header from '../../layouts/Header';

const NonMotorPage = () => {
  const router = useRouter();

  const handleStartSelling = () => {
    router.push('/agent/sell-categories/non-motor/customer-details');
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto mt-16 p-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-12 border bg-white rounded-lg p-8">
              {/* Left Content */}
              <div className="flex-1">
                <h1 className="text-[32px] font-medium text-gray-900 mb-6 leading-tight">
                  Addressing your needs at<br />
                  every step of your non-motor<br />
                  insurance journey.
                </h1>

                <button
                  onClick={handleStartSelling}
                  className="px-12 py-3 bg-[#2D3691] text-white rounded-lg text-[16px] font-medium hover:bg-[#3B4CB8] transition"
                >
                  Start Selling
                </button>
              </div>

              {/* Right Illustration */}
              <div className="flex-1 flex items-center justify-center">
                <img
                  src="/images/nonMotor.svg"
                  alt="Non Motor Insurance"
                  className="w-full max-w-[400px] h-auto"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default NonMotorPage;
