'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthLayout from '@components/layouts/AuthLayout';
import { useVerifyOtpLoginMutation, useVerifyOtpMutation, useSignupMutation } from '../../../redux/api/authApi';
import Cookies from 'js-cookie';

const OtpClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(0); // Initially 0 (no auto-start)
  const [isResendActive, setIsResendActive] = useState(true);
  const [resendOtp] = useSignupMutation(); // <- use signup for resend
  const [signup, { isLoading: isResending }] = useSignupMutation();
  const [resendError, setResendError] = useState('');

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [verifyOtpLogin, { isLoading: isLoadingLogin }] = useVerifyOtpLoginMutation();

  const mobile = atob(searchParams.get('mobile') || '') || '';
  const pgFrom = searchParams.get('pgFrom') || '';

  const formDataFromStorage = JSON.parse(sessionStorage.getItem('signupFormData'));
  // console.log('Form Data from Storage:', formDataFromStorage);

  // Timer effect
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    } else if (countdown === 0) {
      setIsResendActive(true);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleResendOTP = async () => {
    try {
      await signup(formDataFromStorage).unwrap();

      setCountdown(30);
      setIsResendActive(false);
      setResendError('');
    } catch (err) {
      console.error('Resend OTP failed:', err);
      setResendError(err?.data?.message || 'Failed to resend OTP');
    }
  };

  const handleVerify = async () => {
    if (!otp || otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }

    try {
      const response =
        pgFrom === 'login'
          ? await verifyOtpLogin({ otp }).unwrap()
          : await verifyOtp({ otp }).unwrap();

      const token = response?.access_token;
      if (!token) {
        alert('Verification failed. No token received.');
        return;
      }

      Cookies.set('authToken', token, {
        expires: 7,
        secure: true,
        sameSite: 'Strict',
      });

      router.push('/agent/profile');
    } catch (error) {
      console.error('OTP verification failed:', error);
      // ✅ Safely extract and show API error message
      const apiMessage = error?.data?.message || 'Something went wrong. Please try again.';
      alert(apiMessage);
    }
  };

  // Show OTP received from API (for demo/testing)
  const [apiOtp, setApiOtp] = useState('');

  useEffect(() => {
    // Fetch OTP from API when component mounts (simulate resend)
    const fetchOtp = async () => {
      try {
        const response = await signup(formDataFromStorage).unwrap();
        if (response?.otp) setApiOtp(response.otp);
      } catch (err) {
        // Ignore error for demo
      }
    };
    fetchOtp();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthLayout>
      <img
        src="https://readdy.ai/api/search-image?query=A%20modern%20illustration%20showing%20a%20person%20standing%20next%20to%20a%20digital%20signup%20form%2C%20with%20a%20checkmark%20icon%20in%20a%20purple%20bubble%20above%2C%20minimalist%20design%20with%20soft%20colors%2C%20showing%20a%20potted%20plant%20in%20the%20corner%2C%20on%20a%20light%20gray%20background%2C%20professional%20and%20clean%20style&width=600&height=600&seq=illustration1&orientation=squarish"
        alt="Registration Illustration"
        className="object-contain w-full h-full object-top"
      />

      <div className="w-full md:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">Verify your mobile number</h1>
          <p className="text-gray-600 mb-6">
            We've sent an OTP to {mobile}{' '}
            <a onClick={() => router.push('/agent/signup')} className="text-blue-600 hover:text-blue-800 cursor-pointer">
              Change number
            </a>
          </p>

          {/* Show OTP from API for demo/testing */}
          {apiOtp && (
            <div className="mb-4 text-green-600 text-sm">
              <span>Enter OTP: <b>{apiOtp}</b></span>
            </div>
          )}

          <div className="mb-6 text-gray-700">
            <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">Enter OTP </label>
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
            disabled={isLoading}
            className="w-full bg-blue-700 text-white py-3 px-4 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition duration-150"
          >
            {isLoading ? 'Verifying...' : 'Verify OTP'}
          </button>

          <div className="mt-6">
            <p className="text-gray-700 mb-2">Didn't receive the OTP?</p>
            <button
              onClick={handleResendOTP}
              disabled={!isResendActive}
              className={`text-sm ${isResendActive ? 'text-blue-600 hover:text-blue-800' : 'text-gray-400'}`}
            >
              Resend OTP {!isResendActive && `in ${countdown}s`}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Need help? Contact our support team at<br />
              <a href="mailto:pospsupport@solisinsurify.com" className="text-blue-600 hover:text-blue-800">pospsupport@solisinsurify.com</a> or <a href="tel:18002660000" className="text-blue-600 hover:text-blue-800">18002660000</a>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default OtpClient;
