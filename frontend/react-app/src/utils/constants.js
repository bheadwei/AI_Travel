// 應用程式常數
export const APP_CONFIG = {
  name: 'Travel Way',
  version: '1.0.0',
  description: 'AI 智慧旅遊行程規劃系統'
};

// 路由路徑
export const ROUTES = {
  HOME: '/',
  LOADING: '/loading',
  OUTPUT: '/output',
  ITINERARY_TIMELINE: '/itinerary/timeline',
  ITINERARY_CARD: '/itinerary/card'
};

// 視圖模式
export const VIEW_MODES = {
  THUMBNAIL: 'thumbnail',
  CARD: 'card',
  TIMELINE: 'timeline'
};

// 表單驗證規則
export const VALIDATION_RULES = {
  destination: {
    required: '請輸入目的地',
    minLength: {
      value: 2,
      message: '目的地至少需要 2 個字符'
    }
  },
  days: {
    required: '請輸入旅遊天數',
    min: {
      value: 1,
      message: '旅遊天數至少需要 1 天'
    },
    max: {
      value: 30,
      message: '旅遊天數不能超過 30 天'
    }
  },
  interests: {
    required: '請輸入您的興趣',
    minLength: {
      value: 3,
      message: '興趣描述至少需要 3 個字符'
    }
  }
};

// 載入狀態訊息
export const LOADING_MESSAGES = [
  '正在分析您的需求...',
  '正在搜尋最佳景點...',
  '正在安排行程路線...',
  '正在優化時間安排...',
  '即將完成您的專屬行程！'
];

// 錯誤訊息
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '網路連接錯誤，請檢查您的網路連接',
  SERVER_ERROR: '伺服器錯誤，請稍後再試',
  TIMEOUT_ERROR: '請求超時，請稍後再試',
  VALIDATION_ERROR: '請檢查輸入的資料是否正確',
  UNKNOWN_ERROR: '發生未知錯誤，請稍後再試'
};
