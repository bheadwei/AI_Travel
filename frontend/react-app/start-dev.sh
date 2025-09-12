#!/bin/bash

# Travel Way React 前端開發環境啟動腳本

echo "🚀 啟動 Travel Way React 前端開發環境..."

# 檢查 Node.js 版本
echo "📋 檢查環境..."
node_version=$(node --version 2>/dev/null)
if [ $? -eq 0 ]; then
    echo "✅ Node.js 版本: $node_version"
else
    echo "❌ 未找到 Node.js，請先安裝 Node.js 18+"
    exit 1
fi

# 檢查 npm 版本
npm_version=$(npm --version 2>/dev/null)
if [ $? -eq 0 ]; then
    echo "✅ npm 版本: $npm_version"
else
    echo "❌ 未找到 npm"
    exit 1
fi

# 檢查依賴是否已安裝
if [ ! -d "node_modules" ]; then
    echo "📦 安裝依賴..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依賴安裝失敗"
        exit 1
    fi
fi

# 檢查後端服務狀態
echo "🔍 檢查後端服務狀態..."
curl -s http://127.0.0.1:8000/ > /dev/null
if [ $? -eq 0 ]; then
    echo "✅ 後端服務正常運行"
else
    echo "⚠️  後端服務未運行，請先啟動後端服務"
    echo "   在 backend 目錄執行: uvicorn app.main:app --reload"
fi

echo ""
echo "🎯 啟動開發伺服器..."
echo "📱 前端將在 http://localhost:5173 運行"
echo "🔗 後端 API 在 http://127.0.0.1:8000"
echo ""
echo "按 Ctrl+C 停止服務"
echo ""

# 啟動開發伺服器
npm run dev
