'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import AuthLayout from '../../../components/layouts/AuthLayout';
import { useSignupMutation } from '../../../redux/api/authApi';
import Loader from '../../../components/Loader';

const Signup = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'agent',
  });

  const [formError, setFormError] = useState('');
  const [signup, { isLoading, error }] = useSignupMutation();
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setFormError('');
  };

  const validateForm = () => {
    const newErrors = {};
    const { firstName, lastName, phone } = formData;

    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(phone)) newErrors.phone = 'Phone number must be 10 digits';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const isValid = validateForm();
  if (!isValid) return;

  try {
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      mobile: formData.phone, 
      email: formData.email,
    };

    const res = await signup(payload).unwrap();
    console.log('Signup successful:', res);
    // localStorage.setItem('signupResponse', JSON.stringify(res));
    router.push(`/agent/otp?phone=${btoa(formData.phone)}&pgFrom=signup`);
  } catch (err) {
    console.error('Signup failed:', err);
  }
};


  return (
    <AuthLayout>
      {/* Left Side */}
      <img
        src="https://readdy.ai/api/search-image?query=Modern%20flat%20illustration%20of%20a%20person%20pointing%20to%20a%20sign%20up%20form%2C%20with%20a%20bookshelf%20and%20potted%20plant%20in%20the%20background%2C%20clean%20minimal%20design%20with%20blue%20and%20gray%20color%20scheme%2C%20professional%20business%20illustration&width=600&height=500&seq=illustration1&orientation=landscape"
        alt="Sign up illustration"
        className="w-full h-auto"
      />

      {/* Right Side */}
      <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4 flex gap-4">
            {/* First Name */}
            <div className="w-1/2">
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                First Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 
        ${errors.firstName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
            </div>

            {/* Last Name */}
            <div className="w-1/2">
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                Last Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 
               ${errors.lastName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number<span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+91 99999 00000"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 
              ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email ID
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="test@abc.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Error Messages */}
          {formError && <p className="text-red-500 mb-4 text-sm">{formError}</p>}
          {error && <p className="text-red-500 mb-4 text-sm">Signup failed. Try again.</p>}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? 'Sending OTP...' : 'Get OTP'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-gray-600">Already a member?</span>{' '}
          <span
            onClick={() => router.push('/agent/login')}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Login
          </span>
        </div>
      </div>

      {isLoading && <Loader />}
    </AuthLayout>
  );
};

export default Signup;
