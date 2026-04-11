# 水墨卡牌 RPG - 專案交接指南 (Project Handoff Guide)

本文件旨在為後續加入的美術團隊、Unity 開發者與後端工程師提供清晰的專案架構與開發指引。

## 1. 專案視覺與設計核心
- **視覺風格**：2D 水墨漫畫風格 (Ink Wash Comic Style)。UI 應大量使用宣紙底色、書法字體、印章紅等元素。
- **參考 Mockup**：
  - 主畫面 / 抽卡入口：`UI_Mockup.html`
  - 抽卡結果展示：`UI_GachaResult.html`
  - 角色詳細與升級：`UI_CharacterProgression.html`
- **美術需求清單 (首批)**：
  - 各稀有度 (R, SR, SSR) 角色的水墨立繪。
  - 骨骼動畫 (Spine) 的待機與攻擊動作。
  - 水墨筆刷效果的 UI 框與按鈕。

## 2. Unity 客戶端開發指南 (Client)
專案目錄位於 `CardRPG_Project/Assets/Scripts`。
- **網路通訊 (`NetworkManager.cs`)**：目前使用 `UnityWebRequest` 串接本地的 Node.js 伺服器 (`http://localhost:3001/api`)，後續請配合後端部署更新 URL。
- **戰鬥系統 (`CombatController.cs`)**：已實作基礎的協程 (Coroutine) 回合制戰鬥。**下一步需將程式碼與美術的 Spine 動畫事件綁定**，讓攻擊判定在動畫打擊點發生。
- **UI 管理 (`GameManager.cs`)**：目前作為簡單的入口，後續需重構並加入 Addressables (AssetBundle) 進行資源動態加載。

## 3. 後端 API 與資料庫指南 (Server)
專案目錄位於 `CardRPG_Project/Server`。
- **執行方式**：在該目錄下執行 `npm install` 後執行 `node server.js` 即可啟動 (Port: 3001)。
- **資料庫架構 (`Database_Schema.sql`)**：
  - 目前的 `server.js` 僅使用記憶體模擬資料。**後端工程師的第一個任務是將 PostgreSQL 連線池 (如使用 `pg` 或 `Sequelize` 套件) 整合進 Node.js**，並套用 `Database_Schema.sql`。
- **主要 API 端點**：
  - `/api/login` (POST): 登入。
  - `/api/gacha/pull10` (POST): 十連抽與保底邏輯。
  - `/api/character/levelup` (POST): 角色升級與資源扣除。

## 4. 未來開發路徑 (Milestones)
1. **M1: 垂直切片 (Vertical Slice)**
   - 串聯完整流程：登入 -> 首頁 UI -> 點擊抽卡 (真實呼叫 API) -> 抽卡結果展示 -> 進入戰鬥場景。
2. **M2: 視覺實裝**
   - 替換所有的 Mockup UI 為 Unity UGUI。實裝 Spine 角色動畫。
3. **M3: 系統完善**
   - 實作資料庫持久化、關卡進度推進、任務系統。
