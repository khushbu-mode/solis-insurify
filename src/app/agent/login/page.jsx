'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Loader from '../../../components/Loader';
import AuthLayout from '../../../components/layouts/AuthLayout';
import { useLoginUserMutation } from '../../../redux/api/authApi';
import BlueButton from '../../../components/custom/BlueButton';

const Login = () => {
  const [mobileno, setmobileno] = useState('');
  const router = useRouter();
  const dispatch = useDispatch();

  const [login, { data, isLoading, error, isSuccess }] = useLoginUserMutation();


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mobileno || mobileno.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    try {
      const result = await login({ mobile: mobileno }).unwrap();

      console.log('Login successful:', result);

      // Optionally: dispatch to Redux
      // dispatch(authDetails({ user: result.user, token: result.token }));

      // Encode mobile number and redirect to verify page
      const encoded = btoa(mobileno);
      router.push(`/agent/verify-otp?mobile=${encoded}&pgFrom=login`);
    } catch (err) {
      console.error('Login failed:', err);
    }
  };


  console.log("error check", error)

  return (
    <>
      <AuthLayout>
        {/* Left Side */}
        <img
          src="https://readdy.ai/api/search-image?query=Modern%20flat%20illustration%20of%20a%20person%20pointing%20to%20a%20sign%20up%20form%2C%20with%20a%20bookshelf%20and%20potted%20plant%20in%20the%20background%2C%20clean%20minimal%20design%20with%20blue%20and%20gray%20color%20scheme%2C%20professional%20business%20illustration&width=600&height=500&seq=illustration1&orientation=landscape"
          alt="Sign up illustration"
          className="w-full h-auto"
        />

        {/* Right Side */}
        <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Sign In</h2>
          <div className="mb-4 text-gray-700">
            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number<span className="text-red-500">*</span>
            </label>
            <div className="flex items-center">
              <span className="px-3 py-2 bg-gray-100 border border-r-0 border-gray-300 rounded-l-md text-gray-700 text-sm">
                +91
              </span>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                placeholder="00000 00000"
                value={mobileno}
                onChange={(e) => {
                  const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setmobileno(onlyDigits);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>


          </div>


          <BlueButton onClickFn={handleSubmit} isDisabled={!mobileno} text={'Get OTP'} />

          {error && (
            <p className="text-red-600 mt-4">
              {error?.data?.message || 'Login failed. Please try again.'}
            </p>
          )}


          <div className="mt-6 text-center">
            <span className="text-gray-600">Don’t have an account?</span>{' '}
            <a onClick={() => router.push('/agent/signup')} className="text-blue-900 hover:underline cursor-pointer">
              Sign Up
            </a>
          </div>
        </div>
      </AuthLayout>

      {isLoading && <Loader />}
    </>
  );
};

export default Login;
