import { useState, useCallback, useRef } from 'react';
import { itineraryAPI } from '../services/api';

export const useAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  // 檢查 API 健康狀態
  const checkHealth = useCallback(async () => {
    try {
      const result = await itineraryAPI.checkHealth();
      return { success: true, data: result };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  // 生成行程
  const generateItinerary = useCallback(async (prompt) => {
    if (!prompt || !prompt.trim()) {
      setError('請輸入行程描述');
      return { success: false, error: '請輸入行程描述' };
    }

    // 取消之前的請求
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 建立新的 AbortController
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const result = await itineraryAPI.generateItinerary(prompt);
      
      // 檢查請求是否被取消
      if (abortControllerRef.current?.signal.aborted) {
        return { success: false, error: '請求已取消' };
      }
      
      return { success: true, data: result };
    } catch (err) {
      // 檢查是否為取消錯誤
      if (err.name === 'AbortError' || err.name === 'CanceledError') {
        return { success: false, error: '請求已取消' };
      }
      
      const errorMessage = err.message || '生成行程時發生未知錯誤';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  }, []);

  // 取消請求
  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setLoading(false);
    setError(null);
  }, []);

  // 清除錯誤
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // 重置狀態
  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setLoading(false);
    setError(null);
    abortControllerRef.current = null;
  }, []);

  return {
    loading,
    error,
    checkHealth,
    generateItinerary,
    cancelRequest,
    clearError,
    reset
  };
};
