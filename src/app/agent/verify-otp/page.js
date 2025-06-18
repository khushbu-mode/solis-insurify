'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Loader from '../../../components/Loader';
import AuthLayout from '../../../components/layouts/AuthLayout';
import { useLoginUserMutation } from '../../../lib/redux/services/authApi'
import BlueButton from '../../../components/custom/BlueButton';
import { useSearchParams } from 'next/navigation';


const OtpVerify = () => {
    const [otp, setOtp] = useState('');
    const router = useRouter();
    const dispatch = useDispatch();

    const searchParams = useSearchParams();
    const params = searchParams.get('phone');
    const phone = params ? atob(params) : '';

    console.log("phone number", phone)

    const [login, { data, isLoading, error, isSuccess }] = useLoginUserMutation();

    const handleSubmit = async (e) => {
            router.push('/agent/profile'); // or wherever you want

        return

        e.preventDefault();
        try {
            const result = await login({ phone: Number(otp), role: 'agent' }).unwrap();

            console.log('Login successful:', result);
            // Optional: store user/token in Redux
            dispatch(authDetails({ user: result.user, token: result.token }));

            // Redirect or do something after login
            router.push('/agent/verify-otp'); // or wherever you want
        } catch (err) {
            console.log('Login failed:', err);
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
                        // required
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
