import { useState, useCallback, useRef } from 'react';
import { itineraryAPI } from '../services/api';
import { ERROR_MESSAGES } from '../utils/constants';

export const useItinerary = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const abortControllerRef = useRef(null);

  // 生成行程
  const generateItinerary = useCallback(async (prompt) => {
    if (!prompt || !prompt.trim()) {
      setError('請輸入行程描述');
      return null;
    }

    // 取消之前的請求
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // 建立新的 AbortController
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);
    setItinerary(null);

    try {
      const result = await itineraryAPI.generateItinerary(prompt);
      
      // 檢查請求是否被取消
      if (abortControllerRef.current?.signal.aborted) {
        return null;
      }
      
      setItinerary(result);
      return result;
    } catch (err) {
      // 檢查是否為取消錯誤
      if (err.name === 'AbortError' || err.name === 'CanceledError') {
        return null;
      }
      
      const errorMessage = err.message || ERROR_MESSAGES.UNKNOWN_ERROR;
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  }, []);

  // 取消生成
  const cancelGeneration = useCallback(() => {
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
    setItinerary(null);
    abortControllerRef.current = null;
  }, []);

  return {
    loading,
    error,
    itinerary,
    generateItinerary,
    cancelGeneration,
    clearError,
    reset
  };
};
