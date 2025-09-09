# 行為驅動情境 (BDD) - AI 旅行社 MVP

---

**文件版本 (Document Version):** `v1.0`
**最後更新 (Last Updated):** `2025-09-09`
**主要作者 (Lead Author):** `[技術負責人, 產品經理]`
**狀態 (Status):** `草稿 (Draft)`

---

## 目錄 (Table of Contents)

- [Ⅰ. BDD 核心原則](#-bdd-核心原則)
- [Ⅱ. Gherkin 語法速查](#-gherkin-語法速查)
- [Ⅲ. BDD 核心功能 (`.feature` file)](#-bdd-核心功能-feature-file)
- [Ⅳ. 最佳實踐](#-最佳實踐)

---

**目的**: 本文件旨在根據 [專案簡報與產品需求文件 (PRD)](./01_Travel_prd.md) 和 [MVP 開發計畫](./files/MVP.md)，為「AI 旅行社」專案的核心功能定義具體的行為情境。這將作為後續開發與測試的唯一事實來源。

---

## Ⅰ. BDD 核心原則

1.  **從對話開始**: BDD 不是關於寫測試，而是關於團隊成員（業務、開發、測試）之間的對話，以確保對需求的共同理解。
2.  **由外而內**: 我們從使用者與系統的互動（外部行為）開始定義，然後才深入到內部實現。
3.  **使用通用語言 (Ubiquitous Language)**: 在 BDD 情境中使用的術語，應與在 PRD 和程式碼中使用的術語保持一致。

---

## Ⅱ. Gherkin 語法速查

Gherkin 是編寫 BDD 情境的語言。一個 `.feature` 檔案通常包含以下關鍵字：

*   `Feature`: 描述一個高層次的功能，通常對應 PRD 中的一個 Epic 或使用者故事。
*   `Scenario`: 描述 `Feature` 下的一個具體業務場景或測試案例。
*   `Given`: **(給定)** 描述場景開始前的初始狀態或上下文（Arrange）。
*   `When`: **(當)** 描述使用者執行的某個具體操作或觸發的事件（Act）。
*   `Then`: **(那麼)** 描述在 `When` 發生後，系統應有的輸出或結果（Assert）。
*   `And`, `But`: 用於連接多個 `Given`, `When`, 或 `Then` 步驟，使其更具可讀性。
*   `Background`: 用於定義在該 Feature 的所有 Scenarios 之前都需要執行的 `Given` 步驟，以減少重複。

---

## Ⅲ. BDD 核心功能 (`.feature` file)

這是根據 PRD 中 `US-001` 使用者故事所定義的核心功能 BDD。

**檔案名稱**: `itinerary_generation.feature`

```gherkin
# Feature: AI 行程自動生成
# 目的: 讓使用者能透過自然語言輸入，快速獲得一個結構化的行程建議。
# 對應 PRD: [Link to 01_Travel_prd.md#US-001]

Feature: AI Itinerary Generation

  Background:
    Given I am a user on the travel planning web page

  @happy-path @smoke-test
  Scenario: 成功生成一個旅遊行程
    Given the backend AI service is available
    When I enter my travel request "我想去宜蘭親子二日遊，希望有農場體驗與夜市" into the input box
    And I press the "生成行程" button
    Then the system should send the request to the backend API
    And I should see a structured itinerary displayed on the page
    And the itinerary should have a title like "宜蘭親子二日遊"
    And the itinerary should contain plans for 2 days
    And the day 1 activities should include an "ATTRACTION" like "張美阿嬤農場"
    And the day 1 activities should include a "NIGHT_MARKET" like "羅東夜市"

  @sad-path
  Scenario: 提交空的旅遊需求
    Given I am on the travel planning web page
    When I leave the travel request input box empty
    And I press the "生成行程" button
    Then I should remain on the same page
    And I should see an error message "旅遊需求不能為空。"
    And no request should be sent to the backend API

  @edge-case
  Scenario: AI 服務回傳格式錯誤或失敗
    Given the backend AI service is configured to return an invalid JSON format
    When I enter my travel request "請給我一個台南三日美食之旅" into the input box
    And I press the "生成行程" button
    Then I should see a user-friendly error message "行程生成失敗，請稍後再試。"
    And the system should log the detailed error for debugging purposes
```

---

## Ⅳ. 最佳實踐

1.  **一個 Scenario 只測一件事**: 保持每個場景的專注性和簡潔性。
2.  **使用陳述式而非命令式**: `Then` 應該描述「系統的狀態是什麼」，而不是「系統應該做什麼」。
    *   **好的**: `Then I should be on the itinerary results page`
    *   **不好的**: `Then the system shows me the itinerary results page`
3.  **避免 UI 細節**: BDD 關注的是「行為」，而不是「實現方式」。盡量避免提及具體的按鈕顏色、元素 ID 等。
    *   **好的**: `When I request to generate an itinerary`
    *   **不好的**: `When I click the blue button with id "btn-generate"`
4.  **從使用者的角度編寫**: 讓非技術人員也能輕鬆讀懂。

**LLM Prompting Guide:**
*`「請根據以下的 BDD 情境，使用 Python FastAPI 和 Pydantic，為我生成對應的 API 端點、服務邏輯，以及一個初步的 Pytest 失敗測試。情境如下：[貼上 Gherkin Scenario 文本]」`*
