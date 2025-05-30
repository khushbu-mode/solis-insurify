'use client';

import React, { useEffect, useState } from 'react';

import ViewProfile from '../../components/ViewProfile';
import axios from 'axios';
import Loader from '../../components/Loader';
import MainLayout from '../../components/layouts/MainLayouts';

const viewprofile = () => {

  const [profile, setProfile] = useState(null);


  // useEffect(() => {
  //   // Get user id from localStorage
  //   const user = JSON.parse(localStorage.getItem('user') || '{}');
  //   const userId = user?.id || user?._id; // adjust according to your user object

  //   if (!userId) {
  //     setLoading(false);
  //     return;
  //   }

  //   axios
  //     .get(`http://localhost:8080/agent/${userId}`)
  //     .then(res => setProfile(res.data?.data || res.data))
  //     .catch(() => setProfile(null))
  //     .finally(() => setLoading(false));
  // }, []);


  return (
    <MainLayout>
      <ViewProfile profileData={profile} />
    </MainLayout>


  );
};

export default viewprofile;