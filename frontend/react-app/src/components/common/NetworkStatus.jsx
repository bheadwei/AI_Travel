import React from 'react';
import { useApp } from '../../contexts/AppContext';

const NetworkStatus = ({ className = '' }) => {
  const { isOnline } = useApp();

  if (isOnline) {
    return null;
  }

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 bg-red-600 text-white text-center py-2 text-sm ${className}`}>
      <div className="flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-lg">
          wifi_off
        </span>
        <span>網路連接已中斷，部分功能可能無法使用</span>
      </div>
    </div>
  );
};

export default NetworkStatus;
