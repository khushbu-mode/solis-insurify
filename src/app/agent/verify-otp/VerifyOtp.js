'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  useVerifyOtpLoginMutation, 
  useLoginUserMutation 
} from '../../../redux/api/authApi';
import AuthLayout from '../../../components/layouts/AuthLayout';
import Loader from '../../../components/Loader';
import BlueButton from '../../../components/custom/BlueButton';
import Cookies from 'js-cookie';
import LoginImage from '../../../../public/images/loginimg.png';

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [serverOtp, setServerOtp] = useState(null);
  const [otpError, setOtpError] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();

  const mobileParam = searchParams.get('mobile');
  const pgFrom = searchParams.get('pgFrom') || '';
  const mobile = mobileParam ? atob(mobileParam) : '';

  // ✅ RTK Query hooks
  const [verifyOtpLogin, { isLoading: isVerifying, error }] = useVerifyOtpLoginMutation();
  const [loginUser, { isLoading: isSending }] = useLoginUserMutation();

  // ✅ Prevent multiple OTP API calls
  const otpSentRef = useRef(false);

  useEffect(() => {
    const sendOtp = async () => {
      if (!mobile || otpSentRef.current) return;
      otpSentRef.current = true; // Mark as already called

      try {
        const res = await loginUser({ mobile }).unwrap();
        const otpFromServer = res?.data?.otp || null;
        setServerOtp(otpFromServer);
        console.log('✅ OTP sent:', otpFromServer);
      } catch (err) {
        console.error('❌ Failed to send OTP:', err);
      }
    };

    sendOtp();
  }, [mobile, loginUser]);

  const handleOtpChange = (e) => {
    const value = e.target.value;
    // Only allow digits
    if (value === '' || /^\d*$/.test(value)) {
      setOtp(value);
      setOtpError('');

      // Validate length in real-time
      if (value.length > 0 && value.length !== 6) {
        setOtpError('OTP must be exactly 6 digits');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp) {
      setOtpError('OTP is required');
      return;
    }

    if (!/^\d+$/.test(otp)) {
      setOtpError('OTP should contain only digits');
      return;
    }

    if (otp.length !== 6) {
      setOtpError('OTP must be exactly 6 digits');
      return;
    }

    setOtpError('');

    try {
      const response = await verifyOtpLogin({ mobile, otp }).unwrap();

      // ✅ Extract token
      let token = null;
      if (response?.data?.startsWith('token:')) {
        token = response.data.replace('token:', '').trim();
      }

      if (!token) {
        alert('Verification failed. No token received.');
        return;
      }

      // ✅ Save token & redirect
      Cookies.set('authToken', token);
      router.push('/agent-profile');
    } catch (err) {
      console.error('OTP verification failed:', err);
      alert(err?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      <AuthLayout>
        <Image
          src={LoginImage}
          alt="Sign up illustration"
          className="w-[400px] h-[350px] object-contain"
          width={600}
          height={500}
          priority
        />

        <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
          <h2 className="text-2xl font-semibold text-gray-700 mb-1">
            Verify your Email
          </h2>

          <div className="mb-6 font-thin text-sm text-gray-600">
            We've sent an OTP to your registered email address {" "}
            {/* <span
              onClick={() => router.push('/agent/login')}
              className="text-[#2D3691] cursor-pointer"
            >
              Change number
            </span> */}
          </div>

          {/* ✅ Show OTP from API response for testing */}
          {/* {serverOtp && (
            <div className="mb-2 text-green-600 text-sm font-semibold">
              (Enter OTP: {serverOtp})
            </div>
          )} */}

          <div className="mb-4 text-gray-700">
            <label
              htmlFor="otp"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Enter OTP<span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              id="otp"
              name="otp"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={handleOtpChange}
              maxLength={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {otpError && <p className="text-red-500 text-xs mt-1">{otpError}</p>}
            {!otpError && otp && (
              <p className="text-gray-500 text-xs mt-1">{otp.length}/6 digits</p>
            )}
          </div>

          <BlueButton onClickFn={handleSubmit} isDisabled={!otp} text={'Verify OTP'} />

          {error && (
            <p className="text-red-600 mt-4">
              {error?.data?.message || 'OTP verification failed!'}
            </p>
          )}

          <div className="mt-6">
            <p className="text-gray-600 text-sm">
              Need help? Contact our support team at
            </p>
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

      {(isSending || isVerifying) && <Loader />}
    </>
  );
};

export default VerifyOtp;
