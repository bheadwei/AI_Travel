好的，這是在您提供的「AI旅行社專案」分析基礎上，所規劃的 **一週 MVP Side Project 計畫** (Markdown 格式)。

-----

# AI 旅行社：一週 MVP Side Project 開發計畫

## 引言：從宏觀願景到微觀實現

[cite\_start]原提案擘劃了一個功能全面、技術先進的 AI 旅遊平台，其核心在於解決「資訊碎片化」與「規劃繁瑣」兩大痛點 [cite: 6, 21]。然而，完整的系統涉及複雜的數據工程、多樣化的 AI 模型與精細的使用者介面，難以在短期內完成。

[cite\_start]本 MVP 計畫將遵循「**極度簡化，但保留精髓**」的原則，專注於原提案中最具創新性且能快速展現「智慧感」的功能：**利用大型語言模型（LLM）從自然語言輸入直接生成結構化行程** [cite: 10, 23][cite\_start]。我們將暫時擱置「以圖搜點」、政府數據對接等複雜功能，專注打造一個能回應使用者模糊需求並產出清晰行程的核心引擎原型 [cite: 13, 107]。

-----

## 第一章：MVP 核心目標與範疇定義

### 1.1 核心目標 (Core Objective)

在一週內，開發一個 Web 應用程式原型，能夠：

1.  [cite\_start]接收使用者以**自然語言**輸入的旅遊需求（例如：地點、天數、風格、成員）[cite: 23]。
2.  呼叫一個大型語言模型（如 Google Gemini）API，將需求轉化為一個**結構化的 JSON 物件**，其中包含每日的景點、餐廳與建議的交通方式。
3.  在一個簡潔的介面上，將這個結構化行程**視覺化地呈現**給使用者。

此目標旨在驗證**使用 LLM 處理旅遊規劃意圖並產出可用行程**的核心技術路徑是否可行。

### 1.2 範疇界定 (Scope Definition)

為確保一週內的可行性，我們必須嚴格界定範疇：

| 包含於本次 MVP (In-Scope) | 排除於本次 MVP (Out-of-Scope) |
| :--- | :--- |
| 1. **單一輸入框**：接收自然語言旅遊需求。 | 1. [cite\_start]**使用者帳戶系統**：不進行登入、註冊或歷史紀錄保存 [cite: 154]。 |
| 2. **後端 API**：接收前端請求，與 LLM 服務溝通。 | 2. [cite\_start]**「以圖搜點」功能**：圖像辨識與向量搜尋過於複雜，留待 V2 [cite: 74, 151]。 |
| 3. **LLM 整合**：核心邏輯，專注於 Prompt Engineering。 | 3. [cite\_start]**政府開放資料整合**：ETL 過程複雜，初期依賴 LLM 的內建知識庫 [cite: 130]。 |
| 4. **結構化輸出**：強制 LLM 回應固定格式的 JSON。 | 4. [cite\_start]**動態行程編輯與地圖路線優化**：前端互動邏輯複雜 [cite: 114]。 |
| 5. **基礎前端呈現**：以卡片或列表形式展示每日行程。 | 5. [cite\_start]**平台內預訂或多人協作功能** [cite: 154]。 |
| | 6. [cite\_start]**PDF 匯出功能** [cite: 151]。 |

-----

## 第二章：技術架構與選型 (Technical Architecture & Stack Selection)

基於您的技術背景（Python, Linux, node.js），我們推薦一個輕量級、高效率且易於部署的技術棧。

  * **前端 (Frontend)**: **Vanilla HTML + CSS + JavaScript**

      * **理由**：無需複雜的框架（如 React/Vue）。僅需一個輸入表單和一個用於動態渲染結果的 `<div>` 容器。使用 `fetch` API 與後端非同步溝通，可將開發時間最大程度地集中在核心功能上。

  * **後端 (Backend)**: **Python + FastAPI**

      * **理由**：FastAPI 以其高效能、原生非同步支援以及基於 Python Type Hint 的自動化文件生成而著稱，非常適合快速開發 API 服務。您的 Python 經驗能在此得到充分發揮。

  * **核心 AI 模型 (Core AI Model)**: **Google Gemini API**

      * **理由**：Gemini 模型（特別是 `gemini-pro`）在處理遵循指令與生成結構化 JSON 方面表現優異。其 API 調用方式簡單，並提供充足的免費額度，是 Side Project 的理想選擇。

### 架構圖

```mermaid
graph TD
    A[Frontend (HTML/JS)] -- HTTP Request (Natural Language) --> B[Backend (FastAPI)];
    B -- API Call (Crafted Prompt) --> C[Google Gemini API];
    C -- JSON Response --> B;
    B -- JSON Response (Structured Itinerary) --> A;
```

-----

## 第三章：開發實施計畫 (Implementation Plan)

  * **Day 1-2: 後端建設與 AI 整合**

    1.  **環境設定**：建立 Python 虛擬環境，安裝 `fastapi`, `uvicorn`, `pydantic`, `google-generativeai`。
    2.  **API 端點建立**：使用 FastAPI 建立一個 POST 端點 `/api/generate-itinerary`。使用 Pydantic 模型定義請求的 Body（例如：`{"prompt": "..."}`）與回應的結構。
    3.  **Gemini API 串接**：編寫一個服務模組，用於初始化 Gemini Client，並封裝呼叫 LLM 的邏輯。在此階段，先用一個簡單的 Prompt 測試連線是否成功。

  * **Day 3-4: 核心 Prompt Engineering**

    1.  **設計輸出格式**：定義您期望 LLM 回傳的 JSON 結構。這一步是整個專案的關鍵。一個好的結構應如下所示：
        ```json
        {
          "title": "宜蘭親子二日遊",
          "days": [
            {
              "day": 1,
              "theme": "農場體驗與自然風光",
              "activities": [
                {"time": "10:00", "type": "ATTRACTION", "name": "張美阿嬤農場", "description": "與水豚、梅花鹿近距離互動。"},
                {"time": "12:30", "type": "RESTAURANT", "name": "附近特色午餐", "description": "品嚐當地風味菜。"},
                {"time": "14:00", "type": "ATTRACTION", "name": "清水地熱公園", "description": "體驗煮溫泉蛋和玉米。"},
                {"time": "18:00", "type": "NIGHT_MARKET", "name": "羅東夜市", "description": "享用多樣化的台灣小吃。"}
              ]
            },
            {
              "day": 2,
              "theme": "..."
            }
          ]
        }
        ```
    2.  **撰寫系統級 Prompt**：設計一個詳細的 Prompt，指示 LLM 扮演「AI 旅遊規劃師」的角色，並**嚴格**按照您定義的 JSON 格式回傳結果。這需要反覆測試與調整。

  * **Day 5-6: 前端開發與串接**

    1.  **介面佈局**：建立一個極簡的 HTML 頁面，包含一個標題、一個 `<textarea>` 供使用者輸入、一個「生成行程」按鈕，以及一個空的 `<div id="itinerary-result">`。
    2.  **API 呼叫**：編寫 JavaScript，監聽按鈕點擊事件。獲取 `<textarea>` 的內容，使用 `fetch` 將其 POST 到後端的 `/api/generate-itinerary` 端點。
    3.  **結果渲染**：收到後端回傳的 JSON 後，編寫 JavaScript 函數解析該物件，並動態生成 HTML 元素（例如，為每一天創建一個卡片，卡片內包含活動列表），將其插入到 `itinerary-result` 容器中。

  * **Day 7: 整合測試與部署**

    1.  **端到端測試**：測試整個流程，從前端輸入到後端處理再到前端顯示，確保一切正常。
    2.  **簡易部署**：使用 Docker 將 FastAPI 應用程式容器化，並部署到您熟悉的任何雲端服務或個人伺服器上。

-----

## 第四章：原型程式碼範例 (Prototype Code Example)

這是一個 FastAPI 後端的核心邏輯原型，您可以直接以此為基礎進行開發。

````python
# main.py
import os
import google.generativeai as genai
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any

# --- Configuration ---
# 建議使用環境變數來設置 API 金鑰
# export GOOGLE_API_KEY='YOUR_API_KEY'
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
genai.configure(api_key=GOOGLE_API_KEY)

# --- Pydantic Models for Type Hinting ---
class ItineraryRequest(BaseModel):
    prompt: str

class Activity(BaseModel):
    time: str
    type: str
    name: str
    description: str

class DayPlan(BaseModel):
    day: int
    theme: str
    activities: List[Activity]

class ItineraryResponse(BaseModel):
    title: str
    days: List[DayPlan]


# --- FastAPI App ---
app = FastAPI(
    title="AI Travel Planner MVP",
    description="A side project to generate travel itineraries using Google Gemini.",
)

# --- Core Logic: Prompt Engineering ---
# 這是成功的關鍵，需要反覆調校
SYSTEM_PROMPT = """
You are a professional travel planner for Taiwan. Your task is to generate a detailed, logical, and personalized travel itinerary based on the user's request.

You MUST follow these rules:
1.  Your response MUST be a single, valid JSON object. Do not include any text or markdown formatting before or after the JSON block.
2.  The JSON object must strictly adhere to the following structure:
    {
      "title": "A creative and fitting title for the trip",
      "days": [
        {
          "day": 1,
          "theme": "A short theme for the day",
          "activities": [
            {
              "time": "HH:MM",
              "type": "ATTRACTION | RESTAURANT | NIGHT_MARKET | OTHER",
              "name": "Name of the place",
              "description": "A brief, compelling description (max 30 words)."
            }
          ]
        }
      ]
    }
3.  The itinerary should be realistic. Consider travel times between locations. Do not cram too many activities into one day.
4.  Base your recommendations on popular and well-regarded locations in Taiwan.
"""

@app.post("/api/generate-itinerary", response_model=ItineraryResponse)
async def generate_itinerary(request: ItineraryRequest) -> ItineraryResponse:
    if not request.prompt:
        raise HTTPException(status_code=400, detail="Prompt cannot be empty.")

    try:
        model = genai.GenerativeModel('gemini-pro')
        # 結合系統級指令與使用者輸入
        full_prompt = f"{SYSTEM_PROMPT}\n\nUser Request: {request.prompt}"
        
        response = model.generate_content(full_prompt)
        
        # 簡單的清理，移除可能的 Markdown 標籤
        cleaned_response_text = response.text.strip().replace('```json', '').replace('```', '')

        # Pydantic 會自動驗證 JSON 結構是否符合 ItineraryResponse
        return ItineraryResponse.parse_raw(cleaned_response_text)

    except Exception as e:
        # 實際應用中應加入更詳細的日誌記錄
        print(f"An error occurred: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate itinerary from AI model.")

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Travel Planner API. Use the /docs endpoint to see the API documentation."}

````

-----

## 第五章：結論與後續擴展

這個為期一週的 MVP 計畫，能讓您以最小的成本，驗證「AI 旅行社」專案中最核心的技術假設。完成後，您將擁有一個具體的、可互動的原型，不僅能展示 LLM 在旅遊規劃領域的潛力，也能作為後續開發與募資的有力證明。

**後續擴展方向：**

1.  [cite\_start]**整合「以圖搜點」**：下一步可基於原提案的 `CLIP + Faiss` 技術路線，獨立開發一個圖像辨識 API，並將其整合進現有行程中，實現「看到美圖，加入行程」的驚喜時刻 [cite: 113, 125]。
2.  [cite\_start]**對接權威數據源**：在行程生成的基礎上，可逐步引入交通部 TDX 平台等官方數據，用於交叉驗證或豐富 LLM 生成的內容（如：景點的確切營業時間、票價等）[cite: 14, 107, 126]。
3.  [cite\_start]**精緻化前端**：引入地圖元件（如 Google Maps API 或 Leaflet.js），將每日行程的點位視覺化地呈現在地圖上，並估算路線 [cite: 151]。