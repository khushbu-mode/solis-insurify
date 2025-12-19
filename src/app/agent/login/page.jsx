"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Loader from "../../../components/Loader";
import AuthLayout from "../../../components/layouts/AuthLayout";
import { useLoginUserMutation } from "../../../redux/api/authApi";
import BlueButton from "../../../components/custom/BlueButton";
import LoginImage from "../../../../public/images/loginimg.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();

  const [login, { isLoading, error }] = useLoginUserMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      const result = await login({ email }).unwrap();

      // OTP will NOT show on the screen — only in console
      console.log("OTP from backend:", result?.otp);

      // Redirect to verify page
      const encoded = btoa(email);
      router.push(`/agent/verify-otp?email=${encoded}&pgFrom=login`);

    } catch (err) {
      console.error("Login failed:", err);
      alert(err?.data?.message || err?.message || "Login failed. Please check your connection and try again.");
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

          <div className="mb-4 text-gray-700">
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Enter Email ID<span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* SUBMIT BUTTON */}
          <BlueButton onClickFn={handleSubmit} isDisabled={!email} text={"Get OTP"} />

          {/* ERROR MESSAGE */}
          {error && (
            <p className="text-red-600 mt-4">
              {error?.data?.message || "Login failed. Please try again."}
            </p>
          )}

          {/* SIGN UP LINK */}
          <div className="mt-6 text-center">
            <span className="text-gray-600">Don’t have an account?</span>{" "}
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