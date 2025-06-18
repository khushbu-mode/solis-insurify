'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import AuthLayout from '../../../components/layouts/AuthLayout';
import { useSignupMutation } from '../../../redux/api/authApi';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Signup = () => {
  const router = useRouter();
  const [signup, { isLoading }] = useSignupMutation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'agent',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


    const validateForm = () => {
    const { name, phone, email } = formData;

    if (!name.trim()) {
      toast.error('Name is required');
      return false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      toast.error('Enter a valid 10-digit Indian mobile number');
      return false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Enter a valid email address');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success('OTP sent successfully!');
        localStorage.setItem('signupResponse', JSON.stringify(data));
        router.push(`/agent/otp?phone=${btoa(formData.phone)}`);
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || 'Signup failed');
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <AuthLayout>
      <img
        src="https://readdy.ai/api/search-image?query=Modern%20flat%20illustration..."
        alt="Sign up illustration"
        className="w-full h-auto"
      />

      <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          {['name', 'phone', 'email'].map((field) => (
            <div className="mb-4" key={field}>
              <label
                htmlFor={field}
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                {field === 'phone' ? 'Mobile Number' : field.charAt(0).toUpperCase() + field.slice(1)}
                {field !== 'email' && <span className="text-red-500">*</span>}
              </label>
              <input
                type={field === 'email' ? 'email' : 'text'}
                id={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder={field === 'phone' ? '+91 99999 00000' : `Enter ${field}`}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                required={field !== 'email'}
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-400 text-white py-2 px-4 rounded-md hover:bg-gray-500"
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
    </AuthLayout>
  );
};

export default Signup;
