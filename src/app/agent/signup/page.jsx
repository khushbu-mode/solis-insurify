'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const signup = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'agent', // default value
  });
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Signup successful:', data);
        localStorage.setItem('signupResponse', JSON.stringify(data));


        router.push('/agent/otp');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Signup failed');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    } finally {
      //  router.push('/otp')
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white py-4 px-6 shadow-sm">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center">
            <div className="text-2xl font-bold">
              <span className="text-blue-600">SOLIS</span>
              <span className="text-indigo-700">INSURI</span>
              <span className="text-orange-500">fy</span>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-grow flex">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row">
          {/* Left Section with Illustration */}
          <div className="w-full md:w-1/2 bg-gray-200 flex items-center justify-center p-8 relative">
            <div className="relative max-w-md mx-auto">
              <img
                src="https://readdy.ai/api/search-image?query=Modern%20flat%20illustration%20of%20a%20person%20pointing%20to%20a%20sign%20up%20form%2C%20with%20a%20bookshelf%20and%20potted%20plant%20in%20the%20background%2C%20clean%20minimal%20design%20with%20blue%20and%20gray%20color%20scheme%2C%20professional%20business%20illustration&width=600&height=500&seq=illustration1&orientation=landscape"
                alt="Sign up illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
          {/* Right Section with Form */}
          <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8">
            <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
              <h2 className="text-2xl font-semibold mb-6">Sign Up</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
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
                {/* Hidden role field */}
                <input type="hidden" name="role" value="agent" />
                <button
                  type="submit"
                  className="w-full bg-[#2D3691] text-white py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer"
                >
                  Get OTP
                </button>
              </form>
              <div className="mt-6 text-center">
                <span className="text-gray-600">Already a member?</span>{' '}
                <a href="#" className="text-blue-600 hover:underline cursor-pointer">Login</a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
export default signup;