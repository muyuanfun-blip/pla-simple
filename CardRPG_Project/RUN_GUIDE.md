# 遊戲專案執行指南 (How to Run)

目前專案包含了**後端 API 伺服器雛形**、**前端 UI 版型 (Mockup)** 以及**核心邏輯測試腳本**。以下是如何在本地端執行與預覽的方法：

## 1. 預覽 UI 版型 (Frontend UI Mockup)
我們設計了三款具有「2D 水墨漫畫風格」的 UI 畫面，它們是純 HTML/CSS 檔案，您可以直接在瀏覽器中開啟查看：
1. 找到專案資料夾 `CardRPG_Project`。
2. 直接雙擊開啟以下檔案 (會使用您預設的瀏覽器如 Chrome, Edge 開啟)：
   - `UI_Mockup.html` (主畫面與抽卡入口)
   - `UI_GachaResult.html` (抽卡十連抽結果展示)
   - `UI_CharacterProgression.html` (角色詳情與升級介面)

## 2. 啟動後端 API 伺服器 (Backend Server)
這是一個使用 Node.js 建立的模擬伺服器，處理登入、抽卡與角色升級。
**前置作業**：請確保您的電腦已安裝 [Node.js](https://nodejs.org/)。

1. 打開終端機 (Terminal / 命令提示字元)。
2. 進入伺服器資料夾：
   ```bash
   cd CardRPG_Project/Server
   ```
3. 安裝必要的套件 (第一次執行時需要)：
   ```bash
   npm install
   ```
4. 啟動伺服器：
   ```bash
   node server.js
   ```
   *如果看到 `Backend Server listening at http://localhost:3001` 代表啟動成功。*

### 2.1 測試 API
您可以開啟另一個終端機，使用 `curl` 指令測試抽卡功能 (需保持伺服器運行)：
```bash
curl -X POST http://localhost:3001/api/gacha/pull10 -H "Content-Type: application/json" -d '{"userId": "testUser123"}'
```

## 3. 測試核心戰鬥與抽卡邏輯腳本 (Logic Prototypes)
在早期階段，我們撰寫了純邏輯腳本來驗證遊戲機制。
1. 打開終端機。
2. 進入腳本資料夾：
   ```bash
   cd CardRPG_Project/Assets/Scripts
   ```
3. 執行戰鬥系統測試 (自動化對戰演算)：
   ```bash
   node CombatDemo.js
   ```
4. 執行抽卡系統測試 (模擬機率與保底機制)：
   ```bash
   node GachaSystem.js
   ```

## 4. 關於 Unity 客戶端
目前 `Assets/Scripts` 內的 `.cs` 檔案 (如 `CombatController.cs`, `NetworkManager.cs`) 是為 Unity 準備的 C# 腳本框架。
若要完整執行，您需要：
1. 安裝 Unity Hub 與 Unity 編輯器 (建議版本 2022.3 LTS 或更新)。
2. 在 Unity Hub 中選擇「Add (加入專案)」，並選擇 `CardRPG_Project` 資料夾開啟。
3. 未來的美術與 UI 將會整合至 Unity 場景中。
