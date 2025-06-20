'use client';

import React, { useEffect, useState } from 'react';
import ProfileForm from '../../../components/ProfileForm';
import MainLayout from '../../../components/layouts/MainLayouts';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import ProfileAgent from '../../../components/ProfileAgent';



const Profile = () => {
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get('authToken');

    if (!token) {
      alert('You are not authenticated!');
      router.push('/agent/login'); // or redirect to login/signup
    } else {
      console.log('Auth token found:', token);
      // You can now use this token for API calls or display user info
    }
  }, []);

  return (
   <MainLayout>
      {/* <ProfileForm /> */}
      <ProfileAgent/>
    </MainLayout>
  );
};

export default Profile;