import React, { Suspense } from 'react';
import verifyOtp from './VerifyOtp';

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <verifyOtp />
    </Suspense>
  );
};

export default Page;
