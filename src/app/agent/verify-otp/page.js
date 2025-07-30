import React, { Suspense } from 'react';
import VerifyOtp from './VerifyOtp';

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOtp />
    </Suspense>
  );
};

export default Page;
