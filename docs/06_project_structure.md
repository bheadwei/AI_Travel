# 專案結構指南 (Project Structure Guide) - AI 旅行社 MVP

---

**文件版本 (Document Version):** `v1.0`
**最後更新 (Last Updated):** `2025-09-09`
**主要作者 (Lead Author):** `[技術負責人]`
**狀態 (Status):** `活躍 (Active)`

---

## 目錄 (Table of Contents)

- [1. 指南目的 (Purpose of This Guide)](#1-指南目的-purpose-of-this-guide)
- [2. 核心設計原則 (Core Design Principles)](#2-核心設計原則-core-design-principles)
- [3. 頂層目錄結構 (Top-Level Directory Structure)](#3-頂層目錄結構-top-level-directory-structure)
- [4. 目錄詳解 (Directory Breakdown)](#4-目錄詳解-directory-breakdown)
  - [4.1 `backend/` - 後端應用程式原始碼](#41-backend---後端應用程式原始碼)
  - [4.2 `frontend/` - 前端靜態檔案](#42-frontend---前端靜態檔案)
  - [4.3 `tests/` - 測試代碼](#43-tests---測試代碼)
  - [4.4 `docs/` - 專案文件](#44-docs---專案文件)
- [5. 文件命名約定 (File Naming Conventions)](#5-文件命名約定-file-naming-conventions)
- [6. 演進原則 (Evolution Principles)](#6-演進原則-evolution-principles)

---

## 1. 指南目的 (Purpose of This Guide)

*   為 **AI 旅行社 MVP** 提供一個標準化、清晰且易於理解的目錄和文件結構。
*   確保開發者能夠快速定位後端 (Python/FastAPI)、前端 (HTML/JS) 和文檔，降低專案的維護成本。
*   促進前後端分離，為未來的擴展奠定良好基礎。

## 2. 核心設計原則 (Core Design Principles)

*   **職責明確 (Clear Responsibilities):** 每個頂層目錄 (`backend`, `frontend`, `docs`) 都有其單一、明確的職責。
*   **根目錄簡潔 (Clean Root Directory):** 根目錄只包含專案級別的配置文件（如 `README.md`, `.gitignore`），所有原始碼和文檔都應放在對應的目錄下。
*   **配置外部化 (Externalized Configuration):** 應用程式的配置（如 API 金鑰）應與代碼分離，透過環境變數加載。
*   **MVP 優先 (MVP First):** 結構保持極簡，以滿足 MVP 快速開發的需求，避免過度設計。

## 3. 頂層目錄結構 (Top-Level Directory Structure)

```plaintext
travel-ai-mvp/
├── backend/              # 後端 FastAPI 應用程式
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py       # FastAPI 應用實例與 API 端點
│   │   ├── models.py     # Pydantic 資料模型
│   │   └── services.py   # 呼叫外部 AI 服務的邏輯
│   ├── .env.example      # 環境變數範本
│   └── requirements.txt  # Python 依賴
│
├── frontend/             # 前端 Vanilla HTML/CSS/JS
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── tests/                # 測試代碼
│   ├── __init__.py
│   └── test_api.py       # 針對 API 端點的測試
│
├── docs/                 # 專案文檔 (PRD, BDD, SA, API...)
│   ├── 01_Travel_prd.md
│   ├── 02_BDD.md
│   ├── 03_SA.md
│   ├── 04_API.md
│   └── 06_project_structure.md
│
├── .gitignore            # Git 忽略文件
└── README.md             # 專案介紹和快速入門指南
```

## 4. 目錄詳解 (Directory Breakdown)

### 4.1 `backend/` - 後端應用程式原始碼

*   這是專案的後端核心，所有 Python 原始碼都放在這裡。
*   **結構詳解:**
    *   `app/main.py`: 包含 FastAPI 應用程式的初始化，以及 `/api/generate-itinerary` 端點的定義。這是 Presentation Layer。
    *   `app/models.py`: 定義 `ItineraryRequest` 和 `ItineraryResponse` 等 Pydantic 模型。這是 Domain Layer。
    *   `app/services.py`: 封裝與 Google Gemini API 互動的邏輯，例如構建 Prompt 和解析回應。這是 Application/Infrastructure Layer 的結合。
    *   `.env.example`: 提供必要的環境變數範本，如 `GOOGLE_API_KEY`。
    *   `requirements.txt`: 列出後端所需的 Python 套件，如 `fastapi`, `uvicorn`, `pydantic`, `google-generativeai`。

### 4.2 `frontend/` - 前端靜態檔案

*   存放所有使用者介面相關的檔案。
*   **結構詳解:**
    *   `index.html`: 應用程式的主頁面，包含輸入框、按鈕和顯示結果的容器。
    *   `style.css`: 頁面的樣式表。
    *   `script.js`: 處理前端邏輯，包括監聽按鈕點擊、使用 `fetch` 呼叫後端 API、以及將回傳的 JSON 動態渲染成 HTML。

### 4.3 `tests/` - 測試代碼

*   存放針對後端 API 的自動化測試。
*   **結構詳解:**
    *   `test_api.py`: 使用 `pytest` 和 `httpx` 來測試 `/api/generate-itinerary` 端點的各種情境（成功、失敗、邊界情況）。

### 4.4 `docs/` - 專案文件

*   存放所有與專案規劃、設計和決策相關的 Markdown 文件。此目錄的內容應與專案的開發狀態保持同步。

## 5. 文件命名約定 (File Naming Conventions)

*   **Python 模組:** `snake_case.py` (e.g., `main.py`, `services.py`)。
*   **測試文件:** 以 `test_` 開頭 (e.g., `test_api.py`)。
*   **前端文件:** `kebab-case` 或 `snake_case` (e.g., `script.js`, `style.css`)。
*   **Markdown 文件:** 保持現有的數字前綴命名 (`01_Travel_prd.md`)。

## 6. 演進原則 (Evolution Principles)

*   本結構是為 MVP 設計的，重點是簡潔和快速。
*   如果專案進入下一階段，需要增加更多功能（如使用者認證、行程儲存），`backend/app/` 目錄可以進一步演進，按照 [03_SA.md](./03_SA.md) 中提到的 Clean Architecture 思想，拆分出更明確的 `domains`, `application`, `infrastructure` 子目錄。
*   任何對頂層目錄結構的重大變更，都應更新此文件。
