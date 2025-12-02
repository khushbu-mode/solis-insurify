'use client';

import Header from '../../components/layouts/Header';
import Sidebar from '../../components/layouts/Sidebar';

const MainLayout = ({ children, sellFunc }) => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <Header sellFunc={sellFunc} />
      
      {/* Flex container for Sidebar and Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 lg:p-6 p-2 pt-20 bg-primary-grey overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;