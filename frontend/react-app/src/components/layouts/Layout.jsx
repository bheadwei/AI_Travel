import React from 'react';
import Header from '../common/Header';
import NetworkStatus from '../common/NetworkStatus';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white" 
         style={{ fontFamily: '"Noto Sans TC", "Space Grotesk", sans-serif' }}>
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
