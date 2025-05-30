'use client';

import React, { useState } from 'react';

import Header from '../../components/layouts/Header';
import Sidebar from '../../components/layouts/Sidebar';
const MainLayout = ({ children }) => {

    return (
        <div className="min-h-screen ">
            {/* Header */}
           <Header />
            <div className="flex">
                {/* Sidebar */}
              <Sidebar/>

                {/* Main Content */}
                <main className="ml-64 flex-1 p-6 bg-primary-grey">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;