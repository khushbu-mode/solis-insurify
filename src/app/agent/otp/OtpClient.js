'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthLayout from '@components/layouts/AuthLayout';
import {
  useVerifyOtpLoginMutation,
  useVerifyOtpMutation,
} from '../../../redux/api/authApi';
import Cookies from 'js-cookie';
import SignupImage from '../../../../public/images/signup.png';

const OtpClient = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [otp, setOtp] = useState('');

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [verifyOtpLogin, { isLoading: isLoadingLogin }] = useVerifyOtpLoginMutation();

  // ✅ Decode mobile and read OTP from query string
  const mobile = atob(searchParams.get('mobile') || '') || '';
  const pgFrom = searchParams.get('pgFrom') || '';
  const serverOtp = searchParams.get('otp'); // ← OTP from backend response

  const handleVerify = async () => {
    if (!otp || otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }

    try {
      const response =
        pgFrom === 'login'
          ? await verifyOtpLogin({ otp, mobile }).unwrap()
          : await verifyOtp({ otp, mobile }).unwrap();

      console.log('🔍 API Response:', response);

      // ✅ Extract token safely
      let token = null;
      if (response?.data?.access_token) token = response.data.access_token;
      else if (response?.access_token) token = response.access_token;
      else if (typeof response?.data === 'string' && response.data.startsWith('token:'))
        token = response.data.replace('token:', '').trim();
      else if (typeof response === 'string' && response.startsWith('token:'))
        token = response.replace('token:', '').trim();

      if (!token) {
        alert('Verification failed. No token received.');
        console.error('Unexpected API response:', response);
        return;
      }

      Cookies.set('authToken', token);
      router.push('/agent-profile');
    } catch (error) {
      console.error('OTP verification failed:', error);
      const apiMessage = error?.data?.message || 'Something went wrong. Please try again.';
      alert(apiMessage);
    }
  };

  return (
    <AuthLayout>
      <Image
        src={SignupImage}
        alt="Sign up illustration"
        className="w-[400px] h-[350px] object-contain"
        width={600}
        height={500}
        priority
      />

      <div className="w-full md:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">
            Verify your Email
          </h1>

          <p className="text-gray-600 mb-6">
            We've sent an OTP registered email address {" "}
            {/* <a
              onClick={() => router.push('/agent/signup')}
              className="text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              Change number
            </a> */}
          </p>

          {/* ✅ Display OTP from backend for testing */}
          {serverOtp ? (
            <div className="mb-2 text-green-600 text-sm font-semibold">
              {/* (Enter OTP: {serverOtp}) */}
            </div>
          ) : (
            <div className="mb-2 text-gray-400 text-sm italic">
              Waiting for OTP...
            </div>
          )}

          <div className="mb-6 text-gray-700">
            <label
              htmlFor="otp"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {/* Enter OTP <span className="text-red-600">*</span> */}
            </label>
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
            disabled={isLoading || isLoadingLogin}
            className="w-full bg-blue-700 text-white py-3 px-4 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition duration-150"
          >
            {isLoading || isLoadingLogin ? 'Verifying...' : 'Verify OTP'}
          </button>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Need help? Contact our support team at<br />
              <a
                href="mailto:pospsupport@solisinsurify.com"
                className="text-blue-600 hover:text-blue-800"
              >
                pospsupport@solisinsurify.com
              </a>{' '}
              or{' '}
              <a
                href="tel:18002660000"
                className="text-blue-600 hover:text-blue-800"
              >
                18002660000
              </a>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default OtpClient;
