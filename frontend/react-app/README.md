# Travel Way React Frontend

> AI 智慧旅遊行程規劃系統 - React 前端應用

## 🚀 專案概述

這是 Travel Way 的 React 前端應用，提供現代化的用戶介面來與 AI 行程規劃後端 API 互動。

## 🏗️ 技術棧

- **React 19** - 最新版本的 React 框架
- **React Router v7** - 現代路由解決方案
- **Tailwind CSS v4** - 實用優先的 CSS 框架
- **React Hook Form** - 高效能表單處理
- **Axios** - HTTP 客戶端
- **Vite** - 快速建置工具

## 📁 專案結構

```
src/
├── components/           # React 組件
│   ├── common/          # 共用組件
│   │   ├── Button.jsx
│   │   ├── Header.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   ├── forms/           # 表單組件
│   ├── layouts/         # 佈局組件
│   │   └── Layout.jsx
│   └── pages/           # 頁面組件
│       ├── HomePage.jsx
│       ├── LoadingPage.jsx
│       ├── OutputPage.jsx
│       ├── TravelListPage.jsx
│       └── CardViewPage.jsx
├── hooks/               # 自定義 Hooks
│   └── useItinerary.js
├── services/            # API 服務
│   └── api.js
├── utils/               # 工具函數
│   └── constants.js
├── styles/              # 樣式檔案
├── App.jsx              # 主應用組件
└── main.jsx             # 應用入口
```

## 🎨 設計系統

### 色彩方案
- **主背景**: `#111722` (深藍灰)
- **次要背景**: `#232f48` (中藍灰)
- **強調色**: `#0d40a5` (藍色)
- **文字**: 白色 (`#ffffff`)
- **次要文字**: `#92a4c9` (淺藍灰)

### 字體
- **主要字體**: "Space Grotesk", "Noto Sans", sans-serif

## 🛣️ 路由結構

- `/` - 首頁 (行程輸入表單)
- `/loading` - 載入頁面 (顯示生成進度)
- `/output` - 輸出頁面 (行程結果展示)
- `/itinerary/timeline` - 時間軸視圖
- `/itinerary/card` - 卡片視圖

## 🚀 快速開始

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```

### 建置生產版本
```bash
npm run build
```

### 預覽生產版本
```bash
npm run preview
```

## 🔧 開發說明

### 環境要求
- Node.js 18+ 
- npm 或 yarn

### 後端 API
確保後端服務運行在 `http://127.0.0.1:8000`

### 主要功能
1. **行程輸入表單** - 收集用戶的旅遊需求
2. **載入狀態管理** - 顯示 AI 生成進度
3. **行程結果展示** - 多種視圖模式
4. **響應式設計** - 支援桌面和移動設備

## 📱 頁面功能

### 首頁 (HomePage)
- 行程需求輸入表單
- 表單驗證
- 導航到載入頁面

### 載入頁面 (LoadingPage)
- 進度條動畫
- 載入訊息輪播
- 取消功能

### 輸出頁面 (OutputPage)
- 行程縮圖展示
- 視圖模式切換
- 導航到詳細視圖

### 時間軸視圖 (TravelListPage)
- 詳細行程時間軸
- 活動時間點
- 儲存功能

### 卡片視圖 (CardViewPage)
- 卡片式行程展示
- 圖片和文字並排
- 儲存功能

## 🔌 API 整合

### 行程生成 API
```javascript
POST /api/generate-itinerary
{
  "prompt": "目的地：東京，天數：3天，興趣：美食, 購物"
}
```

### 回應格式
```javascript
{
  "title": "3-Day Tokyo Adventure",
  "days": [
    {
      "day": 1,
      "theme": "City Exploration",
      "activities": [
        {
          "time": "9:00 AM - 12:00 PM",
          "type": "Sightseeing",
          "name": "Tokyo Station",
          "description": "Visit the historic Tokyo Station"
        }
      ]
    }
  ]
}
```

## 🎯 下一步開發

- [ ] 實作行程儲存功能
- [ ] 添加用戶認證
- [ ] 實作行程分享功能
- [ ] 添加更多視圖模式
- [ ] 實作離線支援
- [ ] 添加 PWA 功能

## 📄 授權

此專案為 Travel Way AI 旅行社系統的一部分。