"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Loader from "../../../components/Loader";
import AuthLayout from "../../../components/layouts/AuthLayout";
import { useLoginUserMutation } from "../../../redux/api/authApi";
import BlueButton from "../../../components/custom/BlueButton";
import LoginImage from "../../../../public/images/loginimg.png";

const Login = () => {
  const [mobileno, setmobileno] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRequestInProgress = useRef(false);
  const lastRequestTime = useRef(0);
  const router = useRouter();
  const dispatch = useDispatch();

  const [login, { isLoading, error }] = useLoginUserMutation();

  const handleSubmit = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime.current;

    // Prevent duplicate submissions within 3 seconds
    if (timeSinceLastRequest < 3000) {
      console.log(`Duplicate request blocked. Last request was ${timeSinceLastRequest}ms ago`);
      return;
    }

    if (!mobileno || mobileno.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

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
      const result = await login({ mobile: mobileno }).unwrap();

      // OTP will NOT show on the screen — only in console
      console.log("OTP from backend:", result?.otp);

      // Redirect to verify page
      const encoded = btoa(mobileno);
      router.push(`/agent/verify-otp?mobile=${encoded}&pgFrom=login`);

    } catch (err) {
      console.error("Login failed:", err);
      setIsSubmitting(false);
      isRequestInProgress.current = false;
    }
  };

  return (
    <>
      <AuthLayout>
        {/* LEFT IMAGE */}
        <Image
          src={LoginImage}
          alt=""
          className="w-[400px] h-[350px] object-contain"
          width={600}
          height={500}
          priority
        />

        {/* RIGHT CARD */}
        <div className="bg-white rounded-lg shadow-sm p-8 w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700">Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4 text-gray-700">
              <label htmlFor="mobile" className="block text-sm font-medium mb-1">
                Enter Email ID<span className="text-red-500">*</span>
              </label>

              <div className="flex items-center border border-gray-300 rounded-md overflow-hidden hover:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                <span className="px-3 py-2 bg-gray-100 text-gray-700 text-sm border-r border-gray-300">
                  +91
                </span>

                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  placeholder="00000 00000"
                  value={mobileno}
                  onChange={(e) => {
                    const onlyDigits = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setmobileno(onlyDigits);
                  }}
                  className="w-full px-3 py-2 border-0 focus:outline-none"
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={!mobileno || isSubmitting}
              className={`w-full ${(!mobileno || isSubmitting) ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-900 cursor-pointer'} text-white py-2 px-7 rounded-sm hover:bg-gray-400 transition-colors duration-300`}
            >
              {isSubmitting ? "Sending OTP..." : "Get OTP"}
            </button>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-600 mt-4">
                {error?.data?.message || "Login failed. Please try again."}
              </p>
            )}
          </form>

          {/* SIGN UP LINK */}
          <div className="mt-6 text-center">
            <span className="text-gray-600">Don't have an account?</span>{" "}
            <a
              onClick={() => router.push("/agent/signup")}
              className="text-blue-900 hover:underline cursor-pointer"
            >
              Sign Up
            </a>
          </div>
        </div>
      </AuthLayout>

      {/* LOADER */}
      {isLoading && <Loader />}
    </>
  );
};

export default Login;
