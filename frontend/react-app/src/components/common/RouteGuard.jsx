import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';

const RouteGuard = ({ children, requireData = false, dataKey = 'formData' }) => {
  const location = useLocation();
  const hasRequiredData = location.state && location.state[dataKey];

  // 如果需要特定資料但沒有提供，重定向到首頁
  if (requireData && !hasRequiredData) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return children;
};

export default RouteGuard;
