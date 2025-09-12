# Travel Way React 路由和導航指南

## 🛣️ 路由系統概覽

Travel Way React 應用使用 React Router v7 實現單頁應用程式 (SPA) 路由，提供流暢的頁面導航體驗。

## 📋 路由結構

### 主要路由
- `/` - 首頁 (行程輸入表單)
- `/loading` - 載入頁面 (顯示生成進度)
- `/output` - 輸出頁面 (行程結果展示)
- `/itinerary/timeline` - 時間軸視圖
- `/itinerary/card` - 卡片視圖

### 路由配置
```jsx
<Routes>
  <Route path={ROUTES.HOME} element={<HomePage />} />
  <Route 
    path={ROUTES.LOADING} 
    element={
      <RouteGuard requireData={true} dataKey="formData">
        <LoadingPage />
      </RouteGuard>
    } 
  />
  <Route 
    path={ROUTES.OUTPUT} 
    element={
      <RouteGuard requireData={true} dataKey="itinerary">
        <OutputPage />
      </RouteGuard>
    } 
  />
  <Route 
    path={ROUTES.ITINERARY_TIMELINE} 
    element={
      <RouteGuard requireData={true} dataKey="itinerary">
        <TravelListPage />
      </RouteGuard>
    } 
  />
  <Route 
    path={ROUTES.ITINERARY_CARD} 
    element={
      <RouteGuard requireData={true} dataKey="itinerary">
        <CardViewPage />
      </RouteGuard>
    } 
  />
</Routes>
```

## 🔒 路由守衛

### RouteGuard 組件
用於保護需要特定資料的路由，確保用戶無法直接訪問缺少必要資料的頁面。

```jsx
import RouteGuard from '../common/RouteGuard';

<RouteGuard requireData={true} dataKey="formData">
  <LoadingPage />
</RouteGuard>
```

**Props:**
- `requireData`: boolean - 是否需要特定資料
- `dataKey`: string - 需要的資料鍵名
- `children`: ReactNode - 受保護的組件

**功能:**
- 檢查路由狀態中是否包含必要的資料
- 如果缺少資料，自動重定向到首頁
- 提供路由保護和資料驗證

## 🧭 導航系統

### NavigationContext
提供全域導航狀態管理和導航方法。

```jsx
import { useNavigation } from '../../contexts/NavigationContext';

const { 
  currentPath,
  currentState,
  navigationHistory,
  navigateTo,
  goBack,
  goHome,
  goToLoading,
  goToOutput,
  goToTimeline,
  goToCardView,
  canGoBack
} = useNavigation();
```

### 導航方法

#### 基本導航
```jsx
// 導航到指定路由
navigateTo('/path', { state: { data: 'value' } });

// 返回上一頁
goBack();

// 導航到首頁
goHome();
```

#### 專用導航方法
```jsx
// 導航到載入頁面
goToLoading(formData);

// 導航到輸出頁面
goToOutput(itinerary, formData);

// 導航到時間軸視圖
goToTimeline(itinerary, formData);

// 導航到卡片視圖
goToCardView(itinerary, formData);
```

### 導航歷史
系統會自動記錄導航歷史，支援返回功能：

```jsx
const { navigationHistory, canGoBack } = useNavigation();

// 檢查是否可以返回
if (canGoBack) {
  // 顯示返回按鈕
}
```

## 🍞 麵包屑導航

### Breadcrumb 組件
自動根據當前路由生成麵包屑導航。

```jsx
import Breadcrumb from '../common/Breadcrumb';

<Breadcrumb />
```

**功能:**
- 自動生成基於當前路由的麵包屑
- 支援點擊返回上一級
- 顯示當前頁面位置

**麵包屑規則:**
- 首頁: 不顯示麵包屑
- 載入頁面: 首頁 > 生成中...
- 輸出頁面: 首頁 > 行程結果
- 行程詳情: 首頁 > 行程結果 > 具體行程名稱

## ⬅️ 返回按鈕

### BackButton 組件
智能返回按鈕，只在可以返回時顯示。

```jsx
import BackButton from '../common/BackButton';

<BackButton variant="ghost" size="md" />
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `className`: string

**功能:**
- 自動檢查是否可以返回
- 使用導航歷史進行返回
- 支援自定義樣式

## 🔄 頁面流程

### 典型用戶流程
1. **首頁** → 用戶輸入行程需求
2. **載入頁面** → 顯示生成進度
3. **輸出頁面** → 展示行程結果
4. **詳情頁面** → 查看詳細行程 (時間軸/卡片)

### 資料傳遞
頁面間通過路由狀態傳遞資料：

```jsx
// 從首頁到載入頁面
goToLoading(formData);

// 從載入頁面到輸出頁面
goToOutput(itinerary, formData);

// 從輸出頁面到詳情頁面
goToTimeline(itinerary, formData);
```

## 🎯 最佳實踐

### 1. 使用導航上下文
```jsx
// ✅ 推薦
const { goToLoading } = useNavigation();
goToLoading(formData);

// ❌ 不推薦
const navigate = useNavigate();
navigate('/loading', { state: { formData } });
```

### 2. 路由保護
```jsx
// ✅ 使用路由守衛保護需要資料的頁面
<RouteGuard requireData={true} dataKey="itinerary">
  <OutputPage />
</RouteGuard>
```

### 3. 錯誤處理
```jsx
// ✅ 在組件中處理缺少資料的情況
if (!itinerary) {
  goHome();
  return null;
}
```

### 4. 麵包屑導航
```jsx
// ✅ 在需要顯示位置的頁面使用麵包屑
<Breadcrumb />
```

## 🚀 進階功能

### 1. 路由動畫
可以添加頁面切換動畫：

```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -20 }}
  transition={{ duration: 0.3 }}
>
  {children}
</motion.div>
```

### 2. 路由懶加載
```jsx
import { lazy, Suspense } from 'react';

const LazyPage = lazy(() => import('./LazyPage'));

<Route 
  path="/lazy" 
  element={
    <Suspense fallback={<LoadingSpinner />}>
      <LazyPage />
    </Suspense>
  } 
/>
```

### 3. 路由元資料
```jsx
// 在路由配置中添加元資料
const routes = [
  {
    path: '/',
    element: <HomePage />,
    meta: {
      title: '首頁',
      description: 'AI 智慧旅遊行程規劃'
    }
  }
];
```

## 🔧 故障排除

### 常見問題

1. **路由不工作**
   - 檢查 BrowserRouter 是否正確包裹應用
   - 確認路由路徑是否正確

2. **資料丟失**
   - 檢查路由守衛是否正確配置
   - 確認資料傳遞是否正確

3. **返回功能不工作**
   - 檢查導航歷史是否正確記錄
   - 確認 canGoBack 狀態

4. **麵包屑不顯示**
   - 檢查當前路由是否在支援列表中
   - 確認路由狀態是否包含必要資料

## 📱 響應式導航

所有導航組件都支援響應式設計：

```jsx
// 移動端隱藏某些導航元素
<div className="hidden md:block">
  <Breadcrumb />
</div>

// 移動端顯示簡化導航
<div className="md:hidden">
  <BackButton />
</div>
```

## 🎨 自定義樣式

導航組件支援自定義樣式：

```jsx
<Breadcrumb className="custom-breadcrumb" />
<BackButton className="custom-back-button" />
```

使用 Tailwind CSS 類別或自定義 CSS 進行樣式調整。
