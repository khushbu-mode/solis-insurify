'use client';

import { usePathname } from 'next/navigation';
import Header from '../../components/layouts/Header';
import Sidebar from '../../components/layouts/Sidebar';

const MainLayout = ({ children, sellFunc, hideHeader = false }) => {
  const pathname = usePathname();

  // Pages where header should be hidden - only on very specific pages
  const pagesWithoutHeader = pathname === '/agent/training/life' ||
                             pathname === '/agent/training/life/start-assessment';

  const shouldHideHeader = hideHeader || pagesWithoutHeader;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header - conditionally rendered */}
      {!shouldHideHeader && <Header sellFunc={sellFunc} />}

      {/* Flex container for Sidebar and Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className={`flex-1 lg:ml-64 lg:p-6 p-2 ${shouldHideHeader ? 'pt-0' : 'pt-20'} bg-primary-grey overflow-y-auto`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;