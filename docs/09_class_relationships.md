# 類別/組件關係文檔 (Class/Component Relationships Document) - AI 旅行社 MVP

---

**文件版本 (Document Version):** `v1.0`
**最後更新 (Last Updated):** `2025-09-09`
**主要作者 (Lead Author):** `[技術負責人]`
**狀態 (Status):** `已批准 (Approved)`

**相關設計文檔 (Related Design Documents):**
*   系統架構文檔 (SA): `[./03_SA.md]`
*   API 設計規格 (API): `[./04_API.md]`
*   專案結構指南: `[./06_project_structure.md]`

---

## 目錄 (Table of Contents)

1.  [概述 (Overview)](#1-概述-overview)
2.  [核心類別圖 (Core Class Diagram)](#2-核心類別圖-core-class-diagram)
3.  [主要類別/組件職責 (Key Class/Component Responsibilities)](#3-主要類別組件職責-key-classcomponent-responsibilities)
4.  [關係詳解 (Relationship Details)](#4-關係詳解-relationship-details)
5.  [設計模式應用 (Design Pattern Applications)](#5-設計模式應用-design-pattern-applications)
6.  [SOLID 原則遵循情況 (SOLID Principles Adherence)](#6-solid-原則遵循情況-solid-principles-adherence)
7.  [接口契約 (Interface Contracts)](#7-接口契約-interface-contracts)

---

## 1. 概述 (Overview)

### 1.1 文檔目的 (Document Purpose)
*   本文檔旨在通過 UML 類別圖和詳細描述，清晰地呈現 **AI 旅行社 MVP** 後端應用中主要 Pydantic 模型與服務組件之間的靜態結構關係。
*   它作為開發團隊理解和維護代碼庫結構的參考，確保設計遵循良好的物件導向和組件化原則。

### 1.2 建模範圍 (Modeling Scope)
*   **包含範圍**: 後端 `backend/app/` 目錄下的核心組件，包括 FastAPI 應用、服務邏輯函數，以及 Pydantic 資料模型。
*   **排除範圍**: 前端 UI 組件、`google-generativeai` 函式庫的內部類別、測試專用類別。
*   **抽象層級**: 專注於公開的 API、函數簽名和模型屬性。

### 1.3 UML 符號說明 (UML Notation Conventions)
*   **繼承 (Inheritance):** `--|>`
*   **實現 (Implementation):** `..|>`
*   **組合 (Composition):** `*--` (強擁有關係)
*   **依賴 (Dependency):** `..>` (使用關係)

---

## 2. 核心類別圖 (Core Class Diagram)

*   此圖展示了後端系統的核心 Pydantic 模型及其與服務和 API 層的關係。

```mermaid
classDiagram
    direction LR

    class BaseModel {
        <<Pydantic>>
    }

    class ItineraryRequest {
        +prompt: str
    }
    class ItineraryResponse {
        +title: str
    }
    class DayPlan {
        +day: int
        +theme: str
    }
    class Activity {
        +time: str
        +type: str
        +name: str
        +description: str
    }

    class ItineraryService {
        <<Service>>
        +generate(prompt: str): ItineraryResponse
    }

    class GeminiClient {
        <<External Library>>
        +generate_content(prompt)
    }
    
    class FastApiApp {
        <<API Endpoint>>
        +POST /api/generate-itinerary(req: ItineraryRequest)
    }

    BaseModel <|-- ItineraryRequest
    BaseModel <|-- ItineraryResponse
    BaseModel <|-- DayPlan
    BaseModel <|-- Activity

    ItineraryResponse "*"--"1..*" DayPlan : contains
    DayPlan "*"--"1..*" Activity : contains

    FastApiApp ..> ItineraryRequest : uses for validation
    FastApiApp ..> ItineraryService : calls
    ItineraryService ..> ItineraryResponse : creates
    ItineraryService ..> GeminiClient : uses
```
*   **圖表說明:**
    *   FastAPI 應用 (`FastApiApp`) 作為 API 入口，它使用 `ItineraryRequest` 模型來驗證傳入的請求。
    *   `FastApiApp` 接著調用 `ItineraryService` 來處理核心業務邏輯。
    *   `ItineraryService` 依賴外部的 `GeminiClient` 來與 AI 模型通信。
    *   `ItineraryService` 最終創建並返回一個 `ItineraryResponse` 物件。
    *   `ItineraryResponse` 物件由 `DayPlan` 組成，而 `DayPlan` 又由 `Activity` 組成，形成一個清晰的巢狀資料結構。所有這些資料模型都繼承自 Pydantic 的 `BaseModel`。

---

## 3. 主要類別/組件職責 (Key Class/Component Responsibilities)

| 類別/組件 (Class/Component) | 核心職責 | 主要協作者 | 所屬文件 |
| :--- | :--- | :--- | :--- |
| `FastApiApp` | 處理 HTTP 請求，定義 API 端點，進行請求驗證和回應序列化。 | `ItineraryRequest`, `ItineraryService` | `backend/app/main.py` |
| `ItineraryService` | 封裝行程生成的核心業務邏輯，包括構建 Prompt 和調用外部 AI 服務。 | `GeminiClient`, `ItineraryResponse` | `backend/app/services.py` |
| `ItineraryRequest` | 代表 API 的請求資料模型 (DTO)，用於資料驗證。 | - | `backend/app/models.py` |
| `ItineraryResponse` | 代表 API 的成功回應資料模型 (DTO)，定義了行程的完整結構。 | `DayPlan` | `backend/app/models.py` |
| `DayPlan` | 代表一天行程的資料模型。 | `Activity` | `backend/app/models.py` |
| `Activity` | 代表單個活動的資料模型。 | - | `backend/app/models.py` |
| `GeminiClient` | `google-generativeai` 函式庫的客戶端，負責與 Google Gemini API 進行實際的網路通信。 | - | (外部函式庫) |

---

## 4. 關係詳解 (Relationship Details)

### 4.1 繼承/實現 (Inheritance/Implementation)
*   **Pydantic `BaseModel` 繼承:** `ItineraryRequest`, `ItineraryResponse`, `DayPlan`, 和 `Activity` 都繼承自 `pydantic.BaseModel`。這使得它們能夠獲得 Pydantic 提供的所有功能，包括類型提示、資料驗證和序列化/反序列化。

### 4.2 組合/聚合 (Composition/Aggregation)
*   **`ItineraryResponse` contains `DayPlan` (Composition):** `ItineraryResponse` 與 `DayPlan` 是強烈的組合關係。一個行程由多個每日計畫組成，`DayPlan` 的生命週期完全依賴於其所屬的 `ItineraryResponse`。
*   **`DayPlan` contains `Activity` (Composition):** 同樣地，`DayPlan` 與 `Activity` 也是組合關係。一個每日計畫由多個活動組成。

### 4.3 依賴 (Dependency)
*   **`FastApiApp` uses `ItineraryService`:** API 層依賴服務層來完成其工作。這是一個單向依賴，服務層不知道是誰在調用它。
*   **`ItineraryService` uses `GeminiClient`:** 服務層依賴外部函式庫來與 AI 模型互動。這種依賴被隔離在 `services.py` 內部，保護了系統的其他部分免受外部 API 變化的影響。

---

## 5. 設計模式應用 (Design Pattern Applications)

| 設計模式 (Design Pattern) | 應用場景/涉及類別 | 設計目的/解決的問題 |
| :--- | :--- | :--- |
| **資料傳輸對象 (DTO)** | `ItineraryRequest`, `ItineraryResponse` | 使用 Pydantic 模型作為 DTO，為 API 的請求和回應提供了清晰、自我描述且自動驗證的資料契約。 |
| **外觀/適配器 (Facade/Adapter)** | `ItineraryService` | `ItineraryService` 為 `GeminiClient` 的使用提供了一個簡化的接口。它將構建 Prompt、調用 API 和解析回應等複雜性封裝起來，為 `FastApiApp` 提供了一個簡單的 `generate` 方法。 |

---

## 6. SOLID 原則遵循情況 (SOLID Principles Adherence)

*   `[X]` **S - 單一職責原則 (Single Responsibility Principle):**
    *   **遵循**。`main.py` 負責 Web 路由，`services.py` 負責業務邏輯，`models.py` 負責資料結構定義。每個模組的職責都非常單一。
*   `[ ]` **O - 開放/封閉原則 (Open/Closed Principle):**
    *   **部分遵循**。如果要增加新的功能（例如，從不同 AI 模型生成行程），需要修改 `ItineraryService`。但對於擴展（例如，在 `Activity` 中增加新欄位），只需修改 `models.py`，對現有服務邏輯的影響較小。
*   `[N/A]` **L - 里氏替換原則 (Liskov Substitution Principle):**
    *   不適用，因為專案中沒有複雜的類別繼承層次結構。
*   `[N/A]` **I - 介面隔離原則 (Interface Segregation Principle):**
    *   不適用，因為 MVP 中沒有定義正式的抽象接口。
*   `[X]` **D - 依賴反轉原則 (Dependency Inversion Principle):**
    *   **部分遵循**。雖然 `FastApiApp` 直接依賴具體的 `ItineraryService`，但 `ItineraryService` 成功地將對外部 `GeminiClient` 的依賴隔離在內部，高層的 API 邏輯不依賴於低層的外部 API 實現細節。

---

## 7. 接口契約 (Interface Contracts)

### 7.1 `ItineraryService`
*   **目的:** 提供生成旅遊行程的核心服務。
*   **方法 (Methods):**
    *   `generate(prompt: str) -> ItineraryResponse`
        *   **描述:** 根據使用者提供的文字提示，調用 AI 模型生成一個結構化的行程。
        *   **前置條件:** `prompt` 必須是一個非空的字串。
        *   **後置條件:** 如果成功，返回一個結構符合 `ItineraryResponse` 模型的物件。如果失敗（例如，AI 服務錯誤或回應格式無效），則會向上拋出異常，由 API 層捕獲並轉換為 `500 Internal Server Error`。
