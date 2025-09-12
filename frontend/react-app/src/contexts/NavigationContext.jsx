import React, { createContext, useContext, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

const NavigationContext = createContext();

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

export const NavigationProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [navigationHistory, setNavigationHistory] = useState([]);

  // 導航到指定路由
  const navigateTo = useCallback((path, state = {}) => {
    // 記錄導航歷史
    setNavigationHistory(prev => [...prev, { path: location.pathname, state: location.state }]);
    navigate(path, { state });
  }, [navigate, location]);

  // 返回上一頁
  const goBack = useCallback(() => {
    if (navigationHistory.length > 0) {
      const previous = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory(prev => prev.slice(0, -1));
      navigate(previous.path, { state: previous.state });
    } else {
      navigate(ROUTES.HOME);
    }
  }, [navigate, navigationHistory]);

  // 導航到首頁
  const goHome = useCallback(() => {
    navigateTo(ROUTES.HOME);
  }, [navigateTo]);

  // 導航到載入頁面
  const goToLoading = useCallback((formData) => {
    navigateTo(ROUTES.LOADING, { formData });
  }, [navigateTo]);

  // 導航到輸出頁面
  const goToOutput = useCallback((itinerary, formData) => {
    navigateTo(ROUTES.OUTPUT, { itinerary, formData });
  }, [navigateTo]);

  // 導航到時間軸視圖
  const goToTimeline = useCallback((itinerary, formData) => {
    navigateTo(ROUTES.ITINERARY_TIMELINE, { itinerary, formData });
  }, [navigateTo]);

  // 導航到卡片視圖
  const goToCardView = useCallback((itinerary, formData) => {
    navigateTo(ROUTES.ITINERARY_CARD, { itinerary, formData });
  }, [navigateTo]);

  // 檢查是否可以返回
  const canGoBack = navigationHistory.length > 0;

  const value = {
    currentPath: location.pathname,
    currentState: location.state,
    navigationHistory,
    navigateTo,
    goBack,
    goHome,
    goToLoading,
    goToOutput,
    goToTimeline,
    goToCardView,
    canGoBack
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};
