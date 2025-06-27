'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLoginUserMutation } from '../../../redux/api/authApi';
import AuthLayout from '../../../components/layouts/AuthLayout';
import Loader from '../../../components/Loader';
import BlueButton from '../../../components/custom/BlueButton';

const OtpVerify = () => {
  const [otp, setOtp] = useState('');
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const params = searchParams.get('phone');
  const phone = params ? atob(params) : '';

  const [login, { data, isLoading, error }] = useLoginUserMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await login({ phone: Number(otp), role: 'agent' }).unwrap();
      // dispatch(authDetails(...)); // if needed
      router.push('/agent/profile');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <>
      <AuthLayout>
        <img
          src="https://readdy.ai/api/search-image?query=Modern%20flat%20illustration..."
          alt="Sign up illustration"
          className="w-full h-auto"
        />

        <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-1">Verify your mobile number</h2>
          <div className="mb-6 font-thin text-sm">We've sent an OTP to {phone} <span className='text-[#2D3691]'>Change number</span></div>

          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Enter OTP<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="phone"
              name="phone"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <BlueButton onClickFn={handleSubmit} isDisabled={!otp} text={'Verify OTP'} />

          {error && <p className="text-red-600 mt-4">Failed to login!</p>}

          <div className="mt-6">
            <div className="text-gray-600 text-[14px]">Didn't receive OTP?</div>
            <div className="text-gray-300 text-[14px] font-medium">Resend OTP in 30 second?</div>
          </div>

          <div className="mt-6">
            <div className="text-gray-600 text-[14px]">Need help? Contact our support team at</div>
            <p className="text-[#2D3691]">
              <a href="mailto:pospsupport@solisinsurify.com" className="hover:underline">
                pospsupport@solisinsurify.com
              </a>
              <span className="text-black"> or </span>
              <a href="tel:18002660000" className="hover:underline">
                18002660000
              </a>
            </p>
          </div>
        </div>
      </AuthLayout>

      {isLoading && <Loader />}
    </>
  );
};

export default OtpVerify;
