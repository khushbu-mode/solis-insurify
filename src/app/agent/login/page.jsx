'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Loader from '../../../components/Loader';
import AuthLayout from '../../../components/layouts/AuthLayout';
import { useLoginUserMutation } from '../../../redux/api/authApi';
import BlueButton from '../../../components/custom/BlueButton';

const Login = () => {
  const [phoneno, setPhoneno] = useState('');
  const router = useRouter();
  const dispatch = useDispatch();

  const [login, { data, isLoading, error, isSuccess }] = useLoginUserMutation();

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!phoneno || phoneno.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    try {
      const result = await login({ mobile: phoneno }).unwrap();

      console.log('Login successful:', result);

      // Optionally: dispatch to Redux
      // dispatch(authDetails({ user: result.user, token: result.token }));

      // Encode phone number and redirect to verify page
      const encoded = btoa(phoneno);
      router.push(`/agent/otp?phone=${encoded}&pgFrom=login`);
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
          <h2 className="text-2xl font-semibold mb-6">Sign In</h2>
          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="phone"
              name="phone"
              placeholder="+91 99999 00000"
              value={phoneno}
              onChange={(e) => setPhoneno(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            // required
            />
          </div>


          <BlueButton onClickFn={handleSubmit} isDisabled={!phoneno} text={'Get OTP'} />

          {error && <p className="text-red-600 mt-4">Failed to login!</p>}

          <div className="mt-6 text-center">
            <span className="text-gray-600">Don’t have an account?</span>{' '}
            <a onClick={() => router.push('/agent/signup')} className="text-blue-600 hover:underline cursor-pointer">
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
