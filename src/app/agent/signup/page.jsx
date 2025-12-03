'use client';

import { useRouter } from 'next/navigation';
import React, { useState, useRef } from 'react';
import Image from 'next/image';
import AuthLayout from '../../../components/layouts/AuthLayout';
import { useSignupMutation } from '../../../redux/api/authApi';
import Loader from '../../../components/Loader';
import SignupImage from '../../../../public/images/signup.png';
import toast from "react-hot-toast";


const Signup = () => {
  const router = useRouter();
  const isRequestInProgress = useRef(false);
  const lastRequestTime = useRef(0);

  const [formData, setFormData] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('signupFormData');
      return saved ? JSON.parse(saved) : {
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        referredByRmName: '',
      };
    }
    return {
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      referredByRmName: '',
    };
  });


  const [formError, setFormError] = useState('');
  const [signup, { isLoading, error }] = useSignupMutation();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Real-time validation for firstName and lastName - only alphabets and spaces
    if (name === 'firstName' || name === 'lastName') {
      // Only allow alphabets and spaces (no digits or special characters)
      if (value === '' || /^[a-zA-Z\s]*$/.test(value)) {
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
        // Clear error for this field
        setErrors((prev) => ({ ...prev, [name]: '' }));
      }
      return; // Don't process further if it's firstName/lastName
    }

    // Convert email to lowercase
    // if (name === 'email') {
    //   setFormData((prev) => ({
    //     ...prev,
    //     [name]: value.toLowerCase(),
    //   }));
    //   setFormError('');
    //   return;
    // }

    // Default case for other fields
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setFormError('');
  };

  const validateForm = () => {
    const newErrors = {};
    const { firstName, lastName, mobile, referredByRmName } = formData;

    // First Name validation
    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (!/^[a-zA-Z\s]+$/.test(firstName.trim())) {
      newErrors.firstName = 'First name should contain only alphabets';
    } else if (firstName.trim().length < 2) {
      newErrors.firstName = 'First name should be at least 2 characters';
    }

    // Last Name validation
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (!/^[a-zA-Z\s]+$/.test(lastName.trim())) {
      newErrors.lastName = 'Last name should contain only alphabets';
    } else if (lastName.trim().length < 2) {
      newErrors.lastName = 'Last name should be at least 2 characters';
    }

    // Mobile validation
    if (!mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(mobile)) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  e.stopPropagation();

  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime.current;

  // Prevent duplicate submissions within 3 seconds
  if (timeSinceLastRequest < 3000) {
    console.log(`Duplicate request blocked. Last request was ${timeSinceLastRequest}ms ago`);
    return;
  }

  const isValid = validateForm();
  if (!isValid) return;

  // Prevent duplicate submissions using both state and ref
  if (isSubmitting || isRequestInProgress.current) {
    console.log("Request already in progress, ignoring duplicate submission");
    return;
  }

  console.log("Sending OTP request...");
  setIsSubmitting(true);
  isRequestInProgress.current = true;
  lastRequestTime.current = now;

  try {
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      mobile: formData.mobile,
      email: formData.email,
      referredByRmName: formData.referredByRmName,
    };

    const res = await signup(payload).unwrap();
    console.log("Signup successful:", res);

    // ✅ Extract OTP from backend response
    const otpFromServer = res?.data?.otp || '';

    // ✅ Save form data locally (if needed later)
    sessionStorage.setItem("signupFormData", JSON.stringify(formData));

    // ✅ Redirect to OTP verification page WITH OTP in URL
    router.push(
      `/agent/otp?mobile=${btoa(formData.mobile)}&otp=${otpFromServer}&pgFrom=signup`
    );

  } catch (err) {
    let errorMessage = "Something went wrong!";
    if (err?.data?.message) {
      errorMessage = err.data.message;
    } else if (err?.error) {
      errorMessage = err.error;
    }

    console.error("Signup failed:", errorMessage);
    toast.error(errorMessage);
    setIsSubmitting(false);
    isRequestInProgress.current = false;
  }
};


  return (
    <AuthLayout>
      {/* Left Side */}
      <Image
        src={SignupImage}
        alt="Sign up illustration"
        className="w-[400px] h-[350px] object-contain" // or use object-cover
        // Optionally set width and height for better optimization
        width={600}
        height={500}
        priority // if this image is above the fold
      />

      {/* Right Side */}
      <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4 flex gap-4">
            {/* First Name */}
            <div className="w-1/2 text-gray-700">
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
            <div className="w-1/2 text-gray-700">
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

          {/* mobile */}
          <div className="mb-4 text-gray-700">
            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number<span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="px-3 py-2 bg-gray-100 border border-r-0 border-gray-300 rounded-l-md text-gray-700 text-sm select-none">
                +91
              </span>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                placeholder="00000 00000"
                value={formData.mobile}
                onChange={(e) => {
                  const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 10); // allow only 10 digits
                  handleChange({ target: { name: 'mobile', value: onlyDigits } });
                }}
                className={`w-full px-3 py-2 border rounded-r-md focus:outline-none focus:ring-2 
        ${errors.mobile ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
            </div>
            {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
          </div>


          {/* Email */}
          <div className="mb-6 text-gray-700">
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

          {/* RM */}
          <div className="mb-6 text-gray-700">
            <label htmlFor="referredByRmName" className="block text-sm font-medium text-gray-700 mb-1">
              Referred By
            </label>
            <input
              type="text"
              id="referredByRmName"
              name="referredByRmName"
              placeholder="Referral Name"
              value={formData.referredByRmName}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Error Messages */}
          {formError && <p className="text-red-500 mb-4 text-sm">{formError}</p>}
          {error && (
            <p className="text-red-500 text-sm">
              {error.data?.message || "Something went wrong!"}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading || isSubmitting}
            className={`w-full bg-blue-900 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 ${(isLoading || isSubmitting) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {(isLoading || isSubmitting) ? 'Sending OTP...' : 'Get OTP'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-gray-600">Already a member?</span>{' '}
          <span
            onClick={() => router.push('/')}
            className="text-blue-900 hover:underline cursor-pointer"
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
