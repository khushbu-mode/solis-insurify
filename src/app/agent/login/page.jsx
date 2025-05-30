'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, useLoginMutation } from '../../lib/redux/agent/Auth/loginSlice';
import Loader from '../../components/Loader';

const login = () => {
  const router = useRouter();
  const [phoneno, setPhoneno] = useState('');
  const { user, loading, error } = useSelector((state) => state.login);
  
  const dispatch = useDispatch();


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("phoneno", phoneno);
    dispatch(loginUser({ phone: Number(phoneno), role: "agent" }));
  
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
              <h2 className="text-2xl font-semibold mb-6">Sign In</h2>
              <div>
              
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
                    required
                  />
                </div>
                {/* Hidden role field */}
                <input type="hidden" name="role" value="agent" />
                <button
                 onClick={handleSubmit}
                  className={`w-full ${!phoneno ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#2D3691]'}  text-white py-2 px-4 rounded-md hover:bg-gray-400 transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                  disabled={!phoneno}
                >
                  Get OTP
                </button>
              </div>
              {error && <p className="text-red-600 mt-4">{error}</p>}
              <div className="mt-6 text-center">
                <span className="text-gray-600">Don’t have an account?</span>{' '}
                <a href="#" className="text-blue-600 hover:underline cursor-pointer">Sign Up</a>
              </div>
            </div>
          </div>
        </div>
      </main>
      {loading && <Loader />}
    </div>
  );
};
export default login;