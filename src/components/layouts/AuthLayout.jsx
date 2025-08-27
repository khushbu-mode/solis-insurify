// components/layouts/AuthLayout.jsx
'use client';

import React from "react";
import Link from "next/link";

const AuthLayout = ({ children }) => {
  const [leftContent, rightContent] = React.Children.toArray(children);

  return (
    <div className="min-h-screen flex flex-col h-[100vh]">
      {/* Header */}
      <header className="bg-white py-4 px-6 shadow-sm">
        <div className="flex items-center px-6 font-bold text-purple-700">
          <Link href="https://dev.d20kg0w6sctiky.amplifyapp.com/" target="_blank" rel="noopener noreferrer">
            <img
              src="/logo/Insurify_logo.png"
              alt="My Logo"
              height={40}
              width="auto"
              className="cursor-pointer"
            />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="h-[100%] grid grid-cols-1 lg:grid-cols-2">
        {/* Left */}
        <div className="hidden lg:flex items-center justify-center p-8 bg-[#D9D9D9]">
          <div className="max-w-md mx-auto">{leftContent}</div>
        </div>

        {/* Right */}
        <div className="flex items-center justify-center p-8 bg-primary-grey">
          {rightContent}
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
