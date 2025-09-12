import React from 'react';
import Header from '../common/Header';
import NetworkStatus from '../common/NetworkStatus';

const Layout = ({ children }) => {
  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[#111722] dark group/design-root overflow-x-hidden" 
         style={{ fontFamily: '"Space Grotesk", "Noto Sans", sans-serif' }}>
      <NetworkStatus />
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
