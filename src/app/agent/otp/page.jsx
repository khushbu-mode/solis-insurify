import React, { Suspense } from 'react';
import OtpClient from './OtpClient';

const Page = () => {
  return (
    <Suspense fallback={<div>Loading OTP screen...</div>}>
      <OtpClient />
    </Suspense>
  );
};

export default Page;
