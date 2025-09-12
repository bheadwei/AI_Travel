# 🚀 AI Travel Planner MVP

> **一個基於大型語言模型的智慧旅遊行程規劃系統**

這是一個最小可行產品 (MVP)，利用 Google Gemini AI 模型，將使用者的自然語言旅遊需求轉化為結構化的詳細行程規劃。

## ✨ 核心功能

- **自然語言輸入**：使用者可以用自然語言描述旅遊需求（地點、天數、風格、成員等）
- **AI 行程生成**：使用 Google Gemini 2.5 Pro 模型生成個性化行程
- **結構化輸出**：產生包含每日主題、時間安排、景點推薦的詳細行程
- **現代化介面**：簡潔直觀的 Web 介面，支援即時生成和錯誤處理

## 🏗️ 技術架構

### 後端 (Backend)
- **框架**：FastAPI (Python 3.12+)
- **AI 模型**：Google Gemini 2.5 Pro
- **依賴管理**：Poetry
- **API 文檔**：自動生成 Swagger/OpenAPI 文檔

### 前端 (Frontend)
- **技術棧**：原生 HTML5, CSS3, JavaScript (ES6+)
- **設計**：響應式設計，支援桌面和行動裝置
- **功能**：即時 API 呼叫、載入狀態、錯誤處理

### 專案結構
```
AI_Travel/
├── backend/                 # FastAPI 後端應用程式
│   ├── app/
│   │   ├── main.py         # FastAPI 應用程式入口
│   │   ├── models.py       # Pydantic 資料模型
│   │   ├── services.py     # 行程生成服務
│   │   └── __init__.py
│   └── requirements.txt    # Python 依賴
├── frontend/               # 靜態前端檔案
│   ├── index.html         # 主頁面
│   ├── style.css          # 樣式表
│   └── script.js          # 前端邏輯
├── docs/                  # 專案文檔
│   ├── 01_Travel_prd.md   # 產品需求文件
│   ├── 03_SA.md           # 系統架構文件
│   ├── 04_API.md          # API 文檔
│   └── ...
├── tests/                 # 測試程式碼
│   ├── test_api.py        # API 測試
│   └── __init__.py
├── pyproject.toml         # Poetry 專案配置
├── poetry.lock           # 依賴鎖定檔案
└── README.md             # 專案說明
```

## 🚀 完整操作指南

### 📋 環境需求檢查

在開始之前，請確認您的系統滿足以下需求：

```bash
# 檢查 Python 版本 (需要 3.12+)
python --version
# 或
python3 --version

# 檢查 pip 是否可用
pip --version

# 檢查 Poetry (可選，但推薦)
poetry --version
```

**最低需求**：
- Python 3.12 或更高版本
- pip (Python 套件管理器)
- 網路連線 (用於 API 呼叫)
- 現代瀏覽器 (Chrome, Firefox, Safari, Edge)

**推薦工具**：
- Poetry (Python 依賴管理)
- Git (版本控制)
- VS Code 或 PyCharm (程式碼編輯器)

### 🔑 步驟 1：取得 Google Gemini API 金鑰

1. **前往 Google AI Studio**
   - 開啟瀏覽器，訪問：https://makersuite.google.com/app/apikey
   - 使用您的 Google 帳號登入

2. **建立新的 API 金鑰**
   - 點擊「Create API Key」
   - 選擇「Create API key in new project」或選擇現有專案
   - 複製生成的 API 金鑰 (格式類似：`AIzaSy...`)

3. **保存 API 金鑰**
   - 將金鑰保存在安全的地方
   - ⚠️ **重要**：不要將 API 金鑰分享給他人或提交到公開儲存庫

### 📥 步驟 2：下載專案

**方法 A：使用 Git (推薦)**
```bash
# 克隆專案到本地
git clone <repository-url>
cd AI_Travel

# 確認專案結構
ls -la
```

**方法 B：下載 ZIP 檔案**
```bash
# 如果沒有 Git，可以下載 ZIP 檔案並解壓
# 然後進入專案目錄
cd AI_Travel
```

### 🐍 步驟 3：設定 Python 環境

**方法 A：使用 Poetry (推薦)**

```bash
# 安裝 Poetry (如果尚未安裝)
curl -sSL https://install.python-poetry.org | python3 -

# 進入專案目錄
cd AI_Travel

# 安裝依賴
poetry install

# 啟動虛擬環境
poetry env activate

# 驗證安裝
python -c "import fastapi, uvicorn; print('✅ 依賴安裝成功')"
```

**方法 B：使用 pip + venv**

```bash
# 進入專案目錄
cd AI_Travel/backend

# 建立虛擬環境
python -m venv venv

# 啟動虛擬環境
# Linux/WSL:
source venv/bin/activate
# Windows:
# venv\Scripts\activate

# 升級 pip
pip install --upgrade pip

# 安裝依賴
pip install -r requirements.txt

# 驗證安裝
python -c "import fastapi, uvicorn; print('✅ 依賴安裝成功')"
```

### 🔧 步驟 4：設定環境變數

```bash
# 進入後端目錄
cd backend

# 建立 .env 檔案
touch .env  # Linux/WSL
# 或
# echo. > .env  # Windows

# 編輯 .env 檔案，添加您的 API 金鑰
echo "GOOGLE_API_KEY=your_actual_api_key_here" > .env

# 驗證 .env 檔案內容
cat .env
```

**手動編輯 .env 檔案**：
```bash
# 使用文字編輯器開啟 .env 檔案
nano .env  # Linux/WSL
# 或
# notepad .env  # Windows

# 在檔案中添加：
GOOGLE_API_KEY=AIzaSy...your_actual_key_here
```

### 🚀 步驟 5：啟動後端服務

```bash
# 確保在 backend/ 目錄下
cd backend

# 啟動 FastAPI 伺服器
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**成功啟動的標誌**：
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [xxxxx] using StatReload
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**驗證後端服務**：
```bash
# 在另一個終端視窗中測試 API
curl http://localhost:8000/
# 應該回傳：{"message": "Welcome to the AI Travel Planner API..."}

# 或開啟瀏覽器訪問：
# http://localhost:8000/docs (Swagger API 文檔)
# http://localhost:8000/ (API 狀態)
```

### 🌐 步驟 6：啟動前端介面

**方法 A：直接開啟 HTML 檔案**
```bash
# 在檔案管理器中找到 frontend/index.html
# 雙擊開啟，或右鍵選擇「用瀏覽器開啟」
```

**方法 B：使用本地伺服器 (推薦)**
```bash
# 開啟新的終端視窗
cd frontend

# 啟動簡單的 HTTP 伺服器
python -m http.server 3000

# 成功啟動後會顯示：
# Serving HTTP on 0.0.0.0 port 3000 (http://0.0.0.0:3000/) ...
```

**訪問前端介面**：
- 開啟瀏覽器
- 訪問：http://localhost:3000
- 您應該看到 AI Travel Planner 的介面

### ✅ 步驟 7：測試完整功能

1. **測試前端介面**
   - 在文字框中輸入：`3天東京家庭旅遊，專注於動漫和寺廟`
   - 點擊「Generate Itinerary」按鈕
   - 等待 AI 生成行程

2. **檢查後端日誌**
   - 在後端終端中應該看到 API 請求日誌
   - 確認沒有錯誤訊息

3. **驗證回應**
   - 前端應該顯示生成的行程
   - 包含標題、每日主題和活動安排

### 🔍 故障排除

**常見問題與解決方案**：

1. **Python 版本不符**
   ```bash
   # 檢查版本
   python --version
   # 如果版本過低，請升級 Python 或使用 pyenv
   ```

2. **依賴安裝失敗**
   ```bash
   # 清理並重新安裝
   pip cache purge
   pip install --upgrade pip
   pip install -r requirements.txt
   ```

3. **API 金鑰錯誤**
   ```bash
   # 檢查 .env 檔案
   cat backend/.env
   # 確認金鑰格式正確且沒有多餘的空格
   ```

4. **端口被占用**
   ```bash
   # 檢查端口使用情況
   lsof -i :8000  # Linux/WSL
   # 或使用不同端口
   uvicorn app.main:app --reload --port 8001
   ```

5. **CORS 錯誤**
   - 確保使用本地伺服器而非直接開啟 HTML 檔案
   - 檢查瀏覽器開發者工具中的錯誤訊息

### 🎯 快速驗證清單

完成所有步驟後，您應該能夠：

- [ ] 在瀏覽器中看到 AI Travel Planner 介面
- [ ] 輸入旅遊需求並成功生成行程
- [ ] 在 http://localhost:8000/docs 看到 API 文檔
- [ ] 後端日誌顯示正常的 API 請求
- [ ] 沒有錯誤訊息或警告

**如果所有項目都完成，恭喜！您已成功設定 AI Travel Planner MVP！** 🎉

## 📖 API 使用說明

### 主要端點

- **GET** `/` - API 狀態檢查
- **POST** `/api/generate-itinerary` - 生成行程

### 行程生成 API

**請求格式**：
```json
{
  "prompt": "3天東京家庭旅遊，專注於動漫和寺廟"
}
```

**回應格式**：
```json
{
  "title": "東京動漫文化與傳統寺廟之旅",
  "days": [
    {
      "day": 1,
      "theme": "動漫文化探索",
      "activities": [
        {
          "time": "09:00",
          "type": "ATTRACTION",
          "name": "秋葉原",
          "description": "動漫聖地，電器街購物體驗"
        }
      ]
    }
  ]
}
```

### API 文檔
啟動後端服務後，訪問 `http://localhost:8000/docs` 查看完整的 Swagger API 文檔。

## 🧪 測試

執行測試：
```bash
cd backend
python -m pytest tests/ -v
```

## 📚 文檔

詳細的專案文檔位於 `docs/` 目錄：

- [產品需求文件](./docs/01_Travel_prd.md) - 專案目標和使用者需求
- [系統架構文件](./docs/03_SA.md) - 技術架構和設計決策
- [API 文檔](./docs/04_API.md) - 詳細的 API 規格
- [專案結構指南](./docs/06_project_structure.md) - 程式碼組織原則

## 🔧 開發指南

### 程式碼風格
- 遵循 PEP 8 Python 程式碼規範
- 使用 Pydantic 進行資料驗證
- 採用 Clean Architecture 分層設計

### 貢獻流程
1. Fork 專案
2. 建立功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交變更 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 開啟 Pull Request

## 🚨 注意事項

- **API 金鑰安全**：請勿將 `.env` 檔案提交到版本控制系統
- **CORS 設定**：目前設定為允許所有來源，生產環境應限制特定域名
- **錯誤處理**：API 會回傳 500 錯誤，生產環境應實作更詳細的錯誤分類

## 📄 授權

本專案採用 MIT 授權條款。

## 🤝 支援

如有問題或建議，請開啟 Issue 或聯繫開發團隊。

---

**版本**：v1.0.0  
**最後更新**：2025-01-09  
**開發者**：bheadwei
