'use client';

import React, { useState } from 'react';
import ProfileForm from '../../components/ProfileForm';
import MainLayout from '../../components/layouts/MainLayouts';
import BankForm from '../../components/BankForm';


const Profile = () => {

  return (
   <MainLayout>
      <ProfileForm />
    </MainLayout>
  );
};

export default Profile;