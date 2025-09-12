# React 前端遷移分析報告

## 📋 階段一：專案結構分析與準備

### 🎯 現有 HTML 頁面分析

#### 1. **首頁 (index.html)**
- **功能**: 行程輸入表單
- **主要元素**:
  - 品牌標題 "未旅 TRAVEL WAY"
  - 導航列 (關於我們、行程探索、聯絡我們)
  - 背景圖片覆蓋層
  - 表單輸入欄位:
    - 目的地 (destination)
    - 旅遊天數 (days) 
    - 興趣 (interests)
  - 提交按鈕 "自動生成行程"
- **設計風格**: 深色主題，青色強調色，全螢幕背景圖片
- **技術**: Tailwind CSS, Material Symbols 圖標

#### 2. **載入頁面 (loading.html)**
- **功能**: 顯示行程生成進度
- **主要元素**:
  - 相同的導航列結構
  - 進度條 (50% 完成)
  - 載入訊息 "Generating your itinerary"
  - 取消按鈕
- **設計風格**: 與首頁一致的深色主題
- **技術**: Tailwind CSS

#### 3. **輸出頁面 (output.html)**
- **功能**: 行程結果展示和視圖切換
- **主要元素**:
  - 導航列 (Explore, Create, Trips, Inbox)
  - 表單重新輸入區域
  - 視圖切換按鈕 (Thumbnail/Card)
  - 行程縮圖網格顯示
  - "View Itinerary" 按鈕
- **設計風格**: 深色主題，網格佈局
- **技術**: Tailwind CSS

#### 4. **時間軸行程 (travellist.html)**
- **功能**: 詳細行程時間軸展示
- **主要元素**:
  - 麵包屑導航
  - 行程標題和描述
  - 每日行程時間軸:
    - 圓形時間點
    - 活動標題和時間
    - 連接線
  - "Save Itinerary" 按鈕
- **設計風格**: 深色主題，時間軸佈局
- **技術**: Tailwind CSS

#### 5. **卡片行程 (card.html)**
- **功能**: 卡片式行程展示
- **主要元素**:
  - 與時間軸相同的導航結構
  - 每日活動卡片:
    - 左側文字描述
    - 右側圖片
  - "Save Itinerary" 按鈕
- **設計風格**: 深色主題，卡片佈局
- **技術**: Tailwind CSS

### 🔧 現有 JavaScript 功能分析

#### API 整合
- **端點**: `http://127.0.0.1:8000/api/generate-itinerary`
- **請求格式**: `{ prompt: string }`
- **回應格式**:
  ```json
  {
    "title": "string",
    "days": [
      {
        "day": number,
        "theme": "string", 
        "activities": [
          {
            "time": "string",
            "type": "string",
            "name": "string",
            "description": "string"
          }
        ]
      }
    ]
  }
  ```

#### 前端功能
- 表單驗證
- 載入狀態管理
- 錯誤處理
- 動態 DOM 渲染
- 響應式設計

### 🎨 設計系統分析

#### 色彩方案
- **主背景**: `#111722` (深藍灰)
- **次要背景**: `#232f48` (中藍灰)
- **強調色**: `#0d40a5` (藍色)
- **文字**: 白色 (`#ffffff`)
- **次要文字**: `#92a4c9` (淺藍灰)

#### 字體
- **主要字體**: "Space Grotesk", "Noto Sans", sans-serif
- **字重**: 400, 500, 700, 900

#### 組件模式
- 圓角按鈕 (`rounded-lg`)
- 深色輸入框
- 網格佈局
- 彈性佈局 (Flexbox)
- 響應式設計

### 📱 響應式設計分析
- 使用 Tailwind CSS 響應式類別
- 移動端適配
- 彈性網格系統
- 自適應圖片

### 🔄 頁面流程分析
1. **首頁** → 輸入行程需求
2. **載入頁** → 顯示生成進度
3. **輸出頁** → 選擇視圖模式
4. **時間軸/卡片頁** → 查看詳細行程

### 🏗️ React 組件架構設計

#### 建議的組件層次結構
```
App
├── Layout
│   ├── Header
│   │   ├── Logo
│   │   ├── Navigation
│   │   └── UserProfile
│   └── Main
├── Pages
│   ├── HomePage
│   │   └── TravelForm
│   ├── LoadingPage
│   │   └── ProgressBar
│   ├── OutputPage
│   │   ├── ViewToggle
│   │   └── ItineraryGrid
│   ├── TravelListPage
│   │   └── TimelineView
│   └── CardViewPage
│       └── CardView
└── Components
    ├── Button
    ├── Input
    ├── LoadingSpinner
    └── ErrorMessage
```

#### 狀態管理需求
- 行程表單資料
- 載入狀態
- 錯誤狀態
- 視圖模式 (時間軸/卡片)
- 行程資料

#### 路由結構
- `/` - 首頁
- `/loading` - 載入頁
- `/output` - 輸出頁
- `/itinerary/timeline` - 時間軸視圖
- `/itinerary/card` - 卡片視圖

### 📦 技術棧建議

#### 核心依賴
- **React 18** - 最新版本，支援 Concurrent Features
- **React Router v6** - 現代路由解決方案
- **Tailwind CSS** - 保持現有設計風格
- **React Hook Form** - 高效能表單處理
- **Axios** - HTTP 客戶端

#### 開發工具
- **Vite** - 快速建置工具
- **ESLint** - 代碼品質檢查
- **Prettier** - 代碼格式化

### 🎯 遷移策略

#### 階段性遷移
1. **保持現有功能** - 確保所有現有功能在 React 版本中完整保留
2. **設計一致性** - 維持現有的視覺設計和用戶體驗
3. **性能優化** - 利用 React 的虛擬 DOM 提升性能
4. **可維護性** - 建立清晰的組件架構，便於後續擴展

#### 風險評估
- **低風險**: 靜態 UI 組件遷移
- **中風險**: 表單處理和狀態管理
- **高風險**: API 整合和路由切換

### ✅ 準備就緒檢查清單
- [x] 分析所有 HTML 頁面結構
- [x] 識別共用組件和樣式
- [x] 分析 JavaScript 功能
- [x] 設計 React 組件架構
- [x] 規劃路由結構
- [x] 評估技術棧需求
- [x] 制定遷移策略

---

**階段一完成** ✅  
**準備進入階段二：React 專案初始化**
