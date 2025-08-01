'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useVerifyOtpLoginMutation, useLoginUserMutation } from '../../../redux/api/authApi';
import AuthLayout from '../../../components/layouts/AuthLayout';
import Loader from '../../../components/Loader';
import BlueButton from '../../../components/custom/BlueButton';
import Cookies from 'js-cookie';

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isResendActive, setIsResendActive] = useState(true);
  const [resendError, setResendError] = useState('');
  const [serverOtp, setServerOtp] = useState(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  const mobileParam = searchParams.get('mobile');
  const pgFrom = searchParams.get('pgFrom') || '';
  const mobile = mobileParam ? atob(mobileParam) : '';

  const [verifyOtpLogin, { isLoading, error }] = useVerifyOtpLoginMutation();
  const [loginUser] = useLoginUserMutation(); // Used for resending OTP

  useEffect(() => {
  const sendOtp = async () => {
    if (!mobile) return;
    try {
      const res = await loginUser({ mobile }).unwrap();
      setServerOtp(res?.otp || null); // ✅ show OTP
      setCountdown(30); // Optional: cooldown
      setIsResendActive(false);
      setResendError('');
    } catch (err) {
      setResendError(err?.data?.message || 'Failed to send OTP');
      console.error('OTP error:', err);
    }
  };

  sendOtp();
}, [mobile]); // ✅ triggers when mobile param is available


  // Countdown timer effect
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
    } else {
      setIsResendActive(true);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!otp || otp.length !== 6) {
    alert('Please enter a valid 6-digit OTP');
    return;
  }

  try {
    const response = await verifyOtpLogin({ mobile, otp }).unwrap();

    const token = response?.access_token;
    if (!token) {
      alert('Verification failed. No token received.');
      return;
    }

    // ✅ Store token in cookie
    Cookies.set('authToken', token, {
      expires: 7,
      secure: true,
      sameSite: 'Strict',
    });

    router.push('/agent/profile');
  } catch (err) {
    console.error('OTP verification failed:', err);
    alert(err?.data?.message || 'Something went wrong. Please try again.');
  }
};


  const handleResendOTP = async () => {
    try {
      await loginUser({ mobile }).unwrap();
      setCountdown(30);
      setIsResendActive(false);
      setResendError('');
    } catch (err) {
      console.error('Resend OTP failed:', err);
      setResendError(err?.data?.message || 'Failed to resend OTP');
    }
  };

  return (
    <>
      <AuthLayout>
        <img
          src="https://readdy.ai/api/search-image?query=A%20modern%20illustration%20showing%20a%20person%20standing%20next%20to%20a%20digital%20signup%20form%2C%20with%20a%20checkmark%20icon%20in%20a%20purple%20bubble%20above%2C%20minimalist%20design%20with%20soft%20colors%2C%20showing%20a%20potted%20plant%20in%20the%20corner%2C%20on%20a%20light%20gray%20background%2C%20professional%20and%20clean%20style&width=600&height=600&seq=illustration1&orientation=squarish"
          alt="Registration Illustration"
          className="object-contain w-full h-full object-top"
        />

        <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
          <h2 className="text-2xl font-semibold text-gray-700 mb-1">Verify your mobile number</h2>
          <div className="mb-6 font-thin text-sm text-gray-600">
            We've sent an OTP to {mobile}{' '}
            <span onClick={() => router.push('/agent/login')} className="text-[#2D3691] cursor-pointer">
              Change number
            </span>
          </div>

          <div className="mb-4 text-gray-700">
            <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-1">
  Enter OTP<span className="text-red-700">*</span>
  {serverOtp && (
    <span className="ml-2 text-green-600 text-sm font-semibold">(OTP: {serverOtp})</span>
  )}
</label>

            <input
              type="text"
              id="otp"
              name="otp"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <BlueButton onClickFn={handleSubmit} isDisabled={!otp} text={'Verify OTP'} />

          {error && (
            <p className="text-red-600 mt-4">
              {error?.data?.message || 'OTP verification failed!'}
            </p>
          )}

          <div className="mt-6">
            <p className="text-gray-700 mb-2">Didn't receive the OTP?</p>
            <button
              onClick={handleResendOTP}
              disabled={!isResendActive}
              className={`text-sm ${isResendActive ? 'text-blue-600 hover:text-blue-800' : 'text-gray-400'}`}
            >
              Resend OTP {countdown > 0 && `in ${countdown}s`}
            </button>
            {resendError && <p className="text-red-600 text-sm mt-2">{resendError}</p>}
          </div>

          <div className="mt-6">
            <p className="text-gray-600 text-sm">Need help? Contact our support team at</p>
            <p className="text-[#2D3691]">
              <a href="mailto:pospsupport@solisinsurify.com" className="hover:underline">pospsupport@solisinsurify.com</a>
              <span className="text-black"> or </span>
              <a href="tel:18002660000" className="hover:underline">18002660000</a>
            </p>
          </div>
        </div>
      </AuthLayout>

      {isLoading && <Loader />}
    </>
  );
};

export default VerifyOtp;
