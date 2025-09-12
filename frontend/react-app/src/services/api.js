import axios from 'axios';

// API 基礎配置
const API_BASE_URL = 'http://127.0.0.1:8000';

// 建立 axios 實例
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 90000, // 90 秒超時，配合後端 60 秒
  headers: {
    'Content-Type': 'application/json',
  },
});

// 請求攔截器
apiClient.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// 回應攔截器
apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

// API 服務函數
export const itineraryAPI = {
  // 生成行程
  generateItinerary: async (prompt) => {
    try {
      const response = await apiClient.post('/api/generate-itinerary', {
        prompt: prompt.trim()
      });
      
      // 驗證回應資料
      if (!response.data || !response.data.days || response.data.days.length === 0) {
        throw new Error('生成的行程資料不完整，請重新嘗試');
      }
      
      return response.data;
    } catch (error) {
      // 處理不同類型的錯誤
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        throw new Error('無法連接到伺服器，請檢查後端是否運行');
      }
      if (error.code === 'ECONNABORTED') {
        throw new Error('請求超時，AI 模型處理時間過長，請稍後再試');
      }
      
      if (error.response?.status === 400) {
        throw new Error('請求參數錯誤，請檢查輸入內容');
      }
      
      if (error.response?.status === 422) {
        throw new Error('生成結果格式錯誤，請重新嘗試');
      }
      if (error.response?.status === 500) {
        throw new Error('伺服器內部錯誤，請稍後再試');
      }
      if (error.response?.status === 504) {
        throw new Error('服務響應超時，請稍後再試');
      }
      
      if (error.response?.status === 429) {
        throw new Error('請求過於頻繁，請稍後再試');
      }
      
      throw new Error(
        error.response?.data?.detail || 
        error.message || 
        '生成行程時發生未知錯誤'
      );
    }
  },

  // 檢查 API 狀態
  checkHealth: async () => {
    try {
      const response = await apiClient.get('/');
      return response.data;
    } catch (error) {
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        throw new Error('無法連接到後端服務，請確認服務是否正常運行');
      }
      throw new Error('後端服務狀態檢查失敗');
    }
  }
};

export default apiClient;
