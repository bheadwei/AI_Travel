# Travel Way React 組件使用指南

## 📋 組件概覽

### 🎨 共用組件 (Common Components)

#### Button
可重用的按鈕組件，支援多種變體和狀態。

```jsx
import Button from '../common/Button';

// 基本使用
<Button onClick={handleClick}>點擊我</Button>

// 不同變體
<Button variant="primary">主要按鈕</Button>
<Button variant="secondary">次要按鈕</Button>
<Button variant="outline">外框按鈕</Button>
<Button variant="ghost">幽靈按鈕</Button>

// 不同尺寸
<Button size="sm">小按鈕</Button>
<Button size="md">中按鈕</Button>
<Button size="lg">大按鈕</Button>
<Button size="xl">超大按鈕</Button>

// 載入狀態
<Button loading={true}>載入中...</Button>

// 禁用狀態
<Button disabled={true}>禁用按鈕</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `loading`: boolean
- `disabled`: boolean
- `onClick`: function
- `className`: string

#### Header
響應式導航列組件，根據當前路由自動調整導航項目。

```jsx
import Header from '../common/Header';

<Header />
```

#### LoadingSpinner
載入動畫組件。

```jsx
import LoadingSpinner from '../common/LoadingSpinner';

<LoadingSpinner size="md" />
```

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `className`: string

#### ProgressBar
進度條組件，支援動畫和百分比顯示。

```jsx
import ProgressBar from '../common/ProgressBar';

<ProgressBar 
  progress={75} 
  animated={true}
  showPercentage={true}
/>
```

**Props:**
- `progress`: number (0-100)
- `animated`: boolean
- `showPercentage`: boolean
- `className`: string

#### ErrorMessage
錯誤訊息顯示組件。

```jsx
import ErrorMessage from '../common/ErrorMessage';

<ErrorMessage 
  message="發生錯誤" 
  onClose={() => setError('')} 
/>
```

**Props:**
- `message`: string
- `onClose`: function
- `className`: string

#### ItineraryCard
行程卡片組件，支援縮圖和卡片兩種視圖模式。

```jsx
import ItineraryCard from '../common/ItineraryCard';

// 縮圖模式
<ItineraryCard
  day={1}
  theme="城市探索"
  activities={activities}
  viewMode="thumbnail"
/>

// 卡片模式
<ItineraryCard
  day={1}
  theme="城市探索"
  activities={activities}
  viewMode="card"
/>
```

**Props:**
- `day`: number
- `theme`: string
- `activities`: array
- `viewMode`: 'thumbnail' | 'card'
- `className`: string

#### Timeline
時間軸組件，用於顯示活動時間線。

```jsx
import Timeline from '../common/Timeline';

<Timeline activities={activities} />
```

**Props:**
- `activities`: array
- `className`: string

#### ViewToggle
視圖模式切換組件。

```jsx
import ViewToggle from '../common/ViewToggle';

<ViewToggle
  currentView={viewMode}
  onViewChange={setViewMode}
/>
```

**Props:**
- `currentView`: string
- `onViewChange`: function
- `className`: string

### 📝 表單組件 (Form Components)

#### TravelForm
行程輸入表單組件。

```jsx
import TravelForm from '../forms/TravelForm';

<TravelForm
  onSubmit={handleSubmit}
  loading={loading}
  error={error}
  onErrorClear={handleErrorClear}
/>
```

**Props:**
- `onSubmit`: function
- `loading`: boolean
- `error`: string
- `onErrorClear`: function

### 🏗️ 佈局組件 (Layout Components)

#### Layout
主要佈局組件，包含 Header 和主內容區域。

```jsx
import Layout from '../layouts/Layout';

<Layout>
  <YourPageContent />
</Layout>
```

**Props:**
- `children`: ReactNode

### 📄 頁面組件 (Page Components)

#### HomePage
首頁組件，包含行程輸入表單。

#### LoadingPage
載入頁面組件，顯示生成進度。

#### OutputPage
輸出頁面組件，展示行程結果。

#### TravelListPage
時間軸視圖頁面組件。

#### CardViewPage
卡片視圖頁面組件。

## 🎨 設計系統

### 色彩方案
```css
:root {
  --primary-bg: #111722;
  --secondary-bg: #232f48;
  --accent: #0d40a5;
  --text: #ffffff;
  --text-secondary: #92a4c9;
}
```

### 字體
- 主要字體: "Space Grotesk", "Noto Sans", sans-serif
- 字重: 400, 500, 700, 900

### 間距系統
- 使用 Tailwind CSS 的間距系統
- 主要間距: 4px, 8px, 12px, 16px, 24px, 32px, 48px

## 🔧 自定義 Hooks

### useItinerary
行程生成和管理 Hook。

```jsx
import { useItinerary } from '../hooks/useItinerary';

const { 
  loading, 
  error, 
  itinerary, 
  generateItinerary, 
  cancelGeneration, 
  clearError, 
  reset 
} = useItinerary();
```

**返回值:**
- `loading`: boolean - 載入狀態
- `error`: string | null - 錯誤訊息
- `itinerary`: object | null - 行程資料
- `generateItinerary`: function - 生成行程
- `cancelGeneration`: function - 取消生成
- `clearError`: function - 清除錯誤
- `reset`: function - 重置狀態

## 📱 響應式設計

所有組件都支援響應式設計，使用 Tailwind CSS 的響應式類別：

- `sm:` - 640px 以上
- `md:` - 768px 以上
- `lg:` - 1024px 以上
- `xl:` - 1280px 以上

## 🎯 最佳實踐

1. **組件重用**: 優先使用現有組件，避免重複開發
2. **Props 驗證**: 使用 TypeScript 或 PropTypes 進行類型檢查
3. **錯誤處理**: 始終處理錯誤狀態和邊界情況
4. **無障礙性**: 使用適當的 ARIA 屬性和語義化標籤
5. **性能優化**: 使用 React.memo 和 useMemo 優化性能
6. **測試**: 為組件編寫單元測試

## 🚀 開發流程

1. 在 `src/components/` 下建立新組件
2. 遵循現有的命名和結構慣例
3. 添加適當的 TypeScript 類型定義
4. 編寫組件文檔和使用範例
5. 進行測試和優化
6. 更新此文檔
