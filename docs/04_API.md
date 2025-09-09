# API 設計規格 (API Design Specification) - AI 旅行社 MVP

---

**文件版本 (Document Version):** `v1.0`
**最後更新 (Last Updated):** `2025-09-09`
**主要作者 (Lead Author):** `[技術負責人]`
**狀態 (Status):** `已批准 (Approved)`

---

## 目錄 (Table of Contents)

- [1. 總覽 (Overview)](#1-總覽-overview)
- [2. 認證 (Authentication)](#2-認證-authentication)
- [3. 端點摘要 (Endpoint Summary)](#3-端點摘要-endpoint-summary)
- [4. 端點詳情 (Endpoint Details)](#4-端點詳情-endpoint-details)
  - [4.1 `POST /api/generate-itinerary`](#41-post-apigenerate-itinerary)
- [5. 資料模型 (Data Models)](#5-資料模型-data-models)
- [6. 錯誤處理 (Error Handling)](#6-錯誤處理-error-handling)

---

## 1. 總覽 (Overview)

本文件詳細定義了「AI 旅行社 MVP」專案後端服務所提供的 API。此 API 的核心功能是接收使用者的自然語言旅遊需求，並透過大型語言模型（LLM）生成一個結構化的旅遊行程。

- **API 基礎路徑 (Base Path):** `/`
- **協議 (Protocols):** `HTTPS`
- **資料格式 (Data Format):** `JSON`

## 2. 認證 (Authentication)

在 MVP 階段，此 API 為公開存取，**不需要任何認證機制**。

## 3. 端點摘要 (Endpoint Summary)

| HTTP 方法 | 路徑 (Path) | 描述 |
| :--- | :--- | :--- |
| `POST` | `/api/generate-itinerary` | 根據使用者輸入的文字提示生成一個旅遊行程。 |
| `GET` | `/` | API 根目錄，回傳歡迎訊息。 |
| `GET` | `/docs` | (由 FastAPI 自動生成) 顯示 Swagger UI API 文件。 |
| `GET` | `/redoc` | (由 FastAPI 自動生成) 顯示 ReDoc API 文件。 |

---

## 4. 端點詳情 (Endpoint Details)

### 4.1 `POST /api/generate-itinerary`

接收使用者的旅遊需求文字，回傳一個由 AI 生成的結構化行程 JSON 物件。

- **URL:** `/api/generate-itinerary`
- **Method:** `POST`
- **描述:** 這是本專案的核心功能端點。它會將請求中的 `prompt` 與一個系統級的指令結合，發送給 Google Gemini API，然後解析其回應，最後以標準化的 JSON 格式回傳給客戶端。

#### 請求 (Request)

- **Headers:**
  - `Content-Type: application/json`
- **Body:**
  - 描述: 包含使用者輸入的旅遊需求。
  - 結構: `ItineraryRequest` (參考 [資料模型](#5-資料模型-data-models))
  - **範例:**
    ```json
    {
      "prompt": "我想去宜蘭親子二日遊，希望有農場體驗與夜市"
    }
    ```

#### 回應 (Response)

- **成功回應 (Success Response):**
  - **Code:** `200 OK`
  - **Content-Type:** `application/json`
  - **Body:**
    - 描述: 一個結構化的旅遊行程。
    - 結構: `ItineraryResponse` (參考 [資料模型](#5-資料模型-data-models))
    - **範例:**
      ```json
      {
        "title": "宜蘭親子二日遊",
        "days": [
          {
            "day": 1,
            "theme": "農場體驗與自然風光",
            "activities": [
              {
                "time": "10:00",
                "type": "ATTRACTION",
                "name": "張美阿嬤農場",
                "description": "與水豚、梅花鹿近距離互動。"
              },
              {
                "time": "18:00",
                "type": "NIGHT_MARKET",
                "name": "羅東夜市",
                "description": "享用多樣化的台灣小吃。"
              }
            ]
          },
          {
            "day": 2,
            "theme": "文化與傳統藝術",
            "activities": [
              {
                "time": "11:00",
                "type": "ATTRACTION",
                "name": "國立傳統藝術中心",
                "description": "體驗台灣傳統工藝與表演藝術。"
              }
            ]
          }
        ]
      }
      ```

- **錯誤回應 (Error Response):**
  - 請參考 [錯誤處理](#6-錯誤處理-error-handling) 章節。

---

## 5. 資料模型 (Data Models)

*這些模型將使用 Pydantic 在 FastAPI 中實現，以進行自動的資料驗證與文件生成。*

#### `ItineraryRequest`

| 欄位名 | 類型 | 描述 | 必要 |
| :--- | :--- | :--- | :--- |
| `prompt` | `string` | 使用者的自然語言旅遊需求。 | 是 |

#### `Activity`

| 欄位名 | 類型 | 描述 | 必要 |
| :--- | :--- | :--- | :--- |
| `time` | `string` | 活動的建議時間 (格式: "HH:MM")。 | 是 |
| `type` | `string` | 活動類型 (例如: "ATTRACTION", "RESTAURANT")。 | 是 |
| `name` | `string` | 地點或活動的名稱。 | 是 |
| `description` | `string` | 活動的簡短描述。 | 是 |

#### `DayPlan`

| 欄位名 | 類型 | 描述 | 必要 |
| :--- | :--- | :--- | :--- |
| `day` | `integer` | 行程的第幾天 (從 1 開始)。 | 是 |
| `theme` | `string` | 當日的行程主題。 | 是 |
| `activities` | `Array[Activity]` | 當日的活動列表。 | 是 |

#### `ItineraryResponse`

| 欄位名 | 類型 | 描述 | 必要 |
| :--- | :--- | :--- | :--- |
| `title` | `string` | 整個行程的標題。 | 是 |
| `days` | `Array[DayPlan]` | 每日行程計畫的列表。 | 是 |

---

## 6. 錯誤處理 (Error Handling)

API 使用標準的 HTTP 狀態碼來表示請求的成功或失敗。

| 狀態碼 | 意義 | 觸發條件 | 回應 Body 範例 |
| :--- | :--- | :--- | :--- |
| `400 Bad Request` | **請求無效** | 當請求的 `prompt` 欄位為空字串時。 | `{"detail": "Prompt cannot be empty."}` |
| `500 Internal Server Error` | **伺服器內部錯誤** | 1. 呼叫 Google Gemini API 失敗。<br>2. AI 回傳的內容不是有效的 JSON 或格式不符合 `ItineraryResponse` 模型。 | `{"detail": "Failed to generate itinerary from AI model."}` |
