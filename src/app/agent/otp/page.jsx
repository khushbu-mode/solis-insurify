'use client';

// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const otp = () => {
  const router = useRouter();
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [isResendActive, setIsResendActive] = useState(false);

  useEffect(() => {
    if (countdown > 0 && !isResendActive) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !isResendActive) {
      setIsResendActive(true);
    }
  }, [countdown, isResendActive]);

  const handleResendOTP = () => {
    if (isResendActive) {
      setCountdown(30);
      setIsResendActive(false);
      // Here would be the API call to resend OTP
    }
  };


  // ...other imports...

  const handleVerify = async () => {
    try {
      // Get token from localStorage (assuming it's stored as signupResponse.token or signupResponse.data.token)
      const signupResponse = JSON.parse(localStorage.getItem('signupResponse') || '{}');
      const token = signupResponse.tempToken || signupResponse.data?.tempToken;

      if (!token) {
        alert('No token found. Please signup again.');
        return;
      }

      const response = await axios.post(
        'http://localhost:8080/auth/verify',
        { otp, tempToken: token },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200) {
        console.log('OTP verified successfully:', response.data?.data);
        // Optionally store user info or token from response
        localStorage.setItem('user', JSON.stringify(response.data?.data?.user));
        // Redirect to profile page
        router.push('/agent/profile');
      } else {
        alert(response.data.message || 'OTP verification failed');
      }
    } catch (error) {
      alert(error?.response?.data?.message || 'Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 border-b">
        <div className="container mx-auto">
          <img src="https://readdy.ai/api/search-image?query=A%20modern%2C%20professional%20insurance%20company%20logo%20with%20blue%20and%20orange%20colors%2C%20featuring%20a%20stylized%20shield%20or%20abstract%20wing%20shape%2C%20clean%20and%20minimal%20design%20on%20white%20background%2C%20vector%20style&width=120&height=50&seq=logo1&orientation=landscape" alt="Solis Insurify" className="h-10" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex">
        {/* Left Section - Illustration */}
        <div className="hidden md:flex md:w-1/2 bg-gray-100 items-center justify-center relative">
          <div className="relative w-full h-full max-w-lg">
            <img
              src="https://readdy.ai/api/search-image?query=A%20modern%20illustration%20showing%20a%20person%20standing%20next%20to%20a%20digital%20signup%20form%2C%20with%20a%20checkmark%20icon%20in%20a%20purple%20bubble%20above%2C%20minimalist%20design%20with%20soft%20colors%2C%20showing%20a%20potted%20plant%20in%20the%20corner%2C%20on%20a%20light%20gray%20background%2C%20professional%20and%20clean%20style&width=600&height=600&seq=illustration1&orientation=squarish"
              alt="Registration Illustration"
              className="object-contain w-full h-full object-top"
            />
          </div>
        </div>

        {/* Right Section - OTP Verification */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
            <h1 className="text-2xl font-semibold text-gray-800 mb-4">Verify your mobile number</h1>
            <p className="text-gray-600 mb-6">
              We've sent an OTP to 7015517584 <a href="#" className="text-blue-600 hover:text-blue-800 cursor-pointer">Change number</a>
            </p>

            <div className="mb-6">
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
              <input
                type="text"
                id="otp"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>

            <button
              onClick={handleVerify}
              className="w-full bg-blue-700 text-white py-3 px-4 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition duration-150 !rounded-button whitespace-nowrap cursor-pointer"
            >
              Verify OTP
            </button>

            <div className="mt-6">
              <p className="text-gray-700 mb-2">Didn't receive the OTP?</p>
              <button
                onClick={handleResendOTP}
                className={`text-sm ${isResendActive ? 'text-blue-600 hover:text-blue-800 cursor-pointer' : 'text-gray-500'}`}
                disabled={!isResendActive}
              >
                Resend OTP {!isResendActive && `in ${countdown} second${countdown !== 1 ? 's' : ''}`}
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                Need help? Contact our support team at<br />
                <a href="mailto:pospsupport@solisinsurify.com" className="text-blue-600 hover:text-blue-800 cursor-pointer">pospsupport@solisinsurify.com</a> or <a href="tel:18002660000" className="text-blue-600 hover:text-blue-800 cursor-pointer">18002660000</a>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-600 text-sm">
        © 2025 Solisinsurify All Rights Reserved.
      </footer>
    </div>
  );
};

export default otp;
