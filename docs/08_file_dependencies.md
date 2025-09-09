# 模組依賴關係分析 (Module Dependency Analysis) - AI 旅行社 MVP

---

**文件版本 (Document Version):** `v1.0`
**最後更新 (Last Updated):** `2025-09-09`
**主要作者 (Lead Author):** `[技術負責人]`
**狀態 (Status):** `已批准 (Approved)`

---

## 目錄 (Table of Contents)

1.  [概述 (Overview)](#1-概述-overview)
2.  [核心依賴原則 (Core Dependency Principles)](#2-核心依賴原則-core-dependency-principles)
3.  [高層級模組依賴 (High-Level Module Dependencies)](#3-高層級模組-dependencies)
4.  [模組/文件職責定義 (Module/File Responsibility Definition)](#4-模組文件職責定義-modulefile-responsibility-definition)
5.  [關鍵依賴路徑分析 (Key Dependency Path Analysis)](#5-關鍵依賴路徑分析-key-dependency-path-analysis)
6.  [依賴風險與管理 (Dependency Risks and Management)](#6-依賴風險與管理-dependency-risks-and-management)
7.  [外部依賴管理 (External Dependency Management)](#7-外部依賴管理-external-dependency-management)

---

## 1. 概述 (Overview)

### 1.1 文檔目的 (Document Purpose)
*   本文檔旨在分析和定義 **AI 旅行社 MVP** 專案中，前端、後端及外部服務之間的依賴關係。
*   目的是確保專案遵循一個清晰、解耦的依賴結構，即使在 MVP 的簡化架構下，也能為未來的擴展打下良好基礎。

### 1.2 分析範圍 (Analysis Scope)
*   **分析層級**: 文件級 (File-level)。
*   **包含範圍**: 前後端原始碼的內部依賴、對外部函式庫及 API 的依賴。
*   **排除項目**: 標準庫、開發工具、測試專用依賴。

---

## 2. 核心依賴原則 (Core Dependency Principles)

本專案雖結構簡單，但仍遵循以下核心原則：

*   **單向依賴 (Unidirectional Dependency):** 依賴關係是單向的，從前端指向後端，再由後端指向外部服務。內部模組間也應避免循環依賴。
*   **關注點分離 (Separation of Concerns):** 每個文件和模組都有其明確的職責（如 API 路由、資料模型、服務邏輯），依賴關係反映了這種分離。
*   **穩定依賴原則 (Stable Dependencies Principle):** 核心業務邏輯（如行程生成的 Prompt 設計）應被視為較穩定的部分，不應依賴於經常變動的具體實現細節。

---

## 3. 高層級模組依賴 (High-Level Module Dependencies)

### 3.1 系統組件依賴圖 (System Component Dependency Diagram)

此圖展示了系統的主要組件及其單向依賴關係。

```mermaid
graph TD
    subgraph "使用者端"
        A["Frontend (script.js)"]
    end

    subgraph "後端應用程式 (Backend)"
        B["API Layer (main.py)"]
        C["Service Layer (services.py)"]
        D["Domain Layer (models.py)"]
    end

    subgraph "外部服務"
        E["Google Gemini API"]
    end

    A -- "HTTP Request -->" B
    B -- "Imports & Calls -->" C
    B -- "Imports for Validation -->" D
    C -- "Imports for Data Structure -->" D
    C -- "API Call -->" E

    classDef frontend fill:#e3f2fd,stroke:#333
    classDef backend fill:#f3e5f5,stroke:#333
    classDef external fill:#e8f5e9,stroke:#333

    class A frontend
    class B,C,D backend
    class E external
```

### 3.2 依賴規則說明 (Dependency Rule Explanation)
*   **前端到後端:** `frontend/script.js` 透過 `fetch` API 依賴 `backend/app/main.py` 提供的 HTTP 端點。這是一個運行時的網路依賴。
*   **後端內部:**
    *   `main.py` (API 層) 依賴 `services.py` (服務層) 來執行業務邏輯，並依賴 `models.py` (領域層) 來進行請求和回應的驗證。
    *   `services.py` (服務層) 依賴 `models.py` (領域層) 來理解和構建資料結構。
    *   所有後端內部的依賴都是單向的，不存在循環 `import`。
*   **後端到外部:** `services.py` 依賴外部的 `google-generativeai` 函式庫來與 Google Gemini API 進行通信。

---

## 4. 模組/文件職責定義 (Module/File Responsibility Definition)

| 文件路徑 | 主要職責 |
| :--- | :--- |
| `frontend/script.js` | 處理 UI 事件，發送 API 請求，並將結果渲染到 HTML。 |
| `backend/app/main.py` | 定義 FastAPI 端點，處理 HTTP 請求/回應，調用服務層。 |
| `backend/app/services.py` | 封裝核心業務邏輯：構建 Prompt，呼叫外部 Gemini API。 |
| `backend/app/models.py` | 定義 Pydantic 資料模型，作為領域對象和資料傳輸對象 (DTO)。 |

---

## 5. 關鍵依賴路徑分析 (Key Dependency Path Analysis)

*   **場景:** 使用者輸入需求並點擊「生成行程」按鈕。
*   **路徑:**
    1.  `frontend/script.js` 捕獲點擊事件，讀取輸入框內容，並向 `POST /api/generate-itinerary` 發送 `fetch` 請求。
    2.  `backend/app/main.py` 中的 API 端點接收請求，並使用 `models.ItineraryRequest` 驗證請求 Body。
    3.  `main.py` 調用 `services.generate_itinerary_service` 函數，傳入 `prompt`。
    4.  `services.py` 中的函數呼叫 `google-generativeai` 函式庫與 **Google Gemini API** 進行通信。
    5.  `services.py` 獲得回應後，使用 `models.ItineraryResponse` 進行解析和驗證。
    6.  `main.py` 將驗證後的 `ItineraryResponse` 物件作為 JSON 回應返回給 `script.js`。
    7.  `script.js` 解析 JSON 並更新網頁 DOM。
*   **結論:** 該路徑清晰地展示了從表現層到服務層再到外部基礎設施的單向依賴流，符合設計原則。

---

## 6. 依賴風險與管理 (Dependency Risks and Management)

### 6.1 循環依賴 (Circular Dependencies)
*   **風險評估:** 低。在當前的 MVP 結構中，`main.py` -> `services.py` -> `models.py` 的依賴鏈非常簡單，幾乎不可能產生循環依賴。
*   **預防策略:** 在未來的開發中，若 `models.py` 需要依賴 `services.py` 中的邏輯，應考慮將該邏輯提取到一個新的、更低層的 `core` 或 `utils` 模組中，以避免循環。

### 6.2 不穩定依賴 (Unstable Dependencies)
*   **識別:** 專案中最不穩定的依賴是 **Google Gemini API** 及其客戶端函式庫 `google-generativeai`。其 API 簽名或行為可能會變更。
*   **管理策略 (隔離層):** 所有與 Gemini API 的直接互動都被嚴格限制在 `backend/app/services.py` 文件中。這形成了一個隔離層（或稱適配器），使得如果未來需要更換 LLM 供應商或客戶端函式庫升級，修改將被限制在該文件內，不會影響到 `main.py` 或 `models.py`。

---

## 7. 外部依賴管理 (External Dependency Management)

### 7.1 外部依賴清單 (External Dependencies List)

| 外部依賴 (函式庫) | 版本 | 用途說明 | 風險評估 (社群活躍度/穩定性) |
| :--- | :--- | :--- | :--- |
| `fastapi` | `*` | 提供後端 Web 框架。 | 低 (主流、活躍) |
| `uvicorn` | `*` | ASGI 伺服器，用於運行 FastAPI。 | 低 (成熟、穩定) |
| `pydantic` | `*` | 用於資料驗證和模型定義。 | 低 (成熟、穩定) |
| `google-generativeai` | `*` | Google Gemini API 的官方 Python 客戶端。 | 中 (API 可能會演進，但由 Google 維護) |

### 7.2 依賴更新策略 (Dependency Update Strategy)
*   **工具:** 使用 `pip freeze > requirements.txt` 來鎖定依賴版本。
*   **流程:** 建議定期（例如，每季度）審查並更新 `requirements.txt` 中的套件版本，並在更新後運行完整的測試，以確保兼容性。
