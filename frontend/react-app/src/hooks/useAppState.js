import { useState, useCallback, useEffect } from 'react';
import { useAPI } from './useAPI';

export const useAppState = () => {
  const [currentItinerary, setCurrentItinerary] = useState(null);
  const [currentFormData, setCurrentFormData] = useState(null);
  const [savedItineraries, setSavedItineraries] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  const { 
    loading, 
    error, 
    generateItinerary, 
    cancelRequest, 
    clearError, 
    reset: resetAPI 
  } = useAPI();

  // 監聽網路狀態
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // 生成新行程
  const createItinerary = useCallback(async (formData) => {
    setCurrentFormData(formData);
    
    const prompt = `目的地：${formData.destination}，天數：${formData.days}天，興趣：${formData.interests}`;
    const result = await generateItinerary(prompt);
    
    if (result.success) {
      setCurrentItinerary(result.data);
      return { success: true, data: result.data };
    } else {
      return { success: false, error: result.error };
    }
  }, [generateItinerary]);

  // 儲存行程
  const saveItinerary = useCallback((itinerary, formData) => {
    const savedItinerary = {
      id: Date.now().toString(),
      itinerary,
      formData,
      savedAt: new Date().toISOString(),
      title: itinerary.title || `${formData.days}天${formData.destination}行程`
    };

    setSavedItineraries(prev => [savedItinerary, ...prev]);
    
    // 儲存到 localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
      const updated = [savedItinerary, ...existing];
      localStorage.setItem('savedItineraries', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }

    return savedItinerary;
  }, []);

  // 載入已儲存的行程
  const loadSavedItineraries = useCallback(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
      setSavedItineraries(saved);
      return saved;
    } catch (err) {
      console.error('Failed to load from localStorage:', err);
      return [];
    }
  }, []);

  // 刪除已儲存的行程
  const deleteSavedItinerary = useCallback((id) => {
    setSavedItineraries(prev => prev.filter(item => item.id !== id));
    
    try {
      const existing = JSON.parse(localStorage.getItem('savedItineraries') || '[]');
      const updated = existing.filter(item => item.id !== id);
      localStorage.setItem('savedItineraries', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to delete from localStorage:', err);
    }
  }, []);

  // 載入特定行程
  const loadItinerary = useCallback((itinerary, formData) => {
    setCurrentItinerary(itinerary);
    setCurrentFormData(formData);
  }, []);

  // 清除當前行程
  const clearCurrentItinerary = useCallback(() => {
    setCurrentItinerary(null);
    setCurrentFormData(null);
  }, []);

  // 重置所有狀態
  const resetAll = useCallback(() => {
    setCurrentItinerary(null);
    setCurrentFormData(null);
    resetAPI();
  }, [resetAPI]);

  // 初始化時載入已儲存的行程
  useEffect(() => {
    loadSavedItineraries();
  }, [loadSavedItineraries]);

  return {
    // 狀態
    currentItinerary,
    currentFormData,
    savedItineraries,
    isOnline,
    loading,
    error,
    
    // 操作
    createItinerary,
    saveItinerary,
    loadSavedItineraries,
    deleteSavedItinerary,
    loadItinerary,
    clearCurrentItinerary,
    cancelRequest,
    clearError,
    resetAll
  };
};
