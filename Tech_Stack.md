# 技術選型與架構規劃 (Technology Stack & Architecture)

## 1. 客戶端 (Client / Frontend)
考量到是 2D 水墨漫畫風格的卡牌 RPG，跨平台 (iOS/Android) 需求，以及市面上的資源與人才招募：

- **首選方案：Unity (C#)**
  - **優點**：
    - 業界最成熟的跨平台手機遊戲引擎。
    - 龐大的 Asset Store 生態系 (特效、UI 套件、Spine 動畫外掛)。
    - C# 效能好，架構易於維護。
    - 若未來想擴充 3D 內容也非常容易。
  - **UI 解決方案**：UGUI 或 FairyGUI。
  - **動畫方案**：Spine (骨骼動畫，最適合 2D 卡牌立繪) 或 Live2D。

- **備選方案：Cocos Creator (TypeScript)**
  - **優點**：非常適合純 2D 專案，輕量，若有轉成網頁版 (Web/H5) 或小遊戲的需求，具有極大優勢。

**結論**：建議採用 **Unity** 作為主要客戶端開發引擎。

## 2. 伺服器端 (Server / Backend)
卡牌 RPG 屬於**弱聯網**遊戲 (非即時連線對戰，戰鬥多由客戶端演算後將結果傳回伺服器驗證，或伺服器先算好戰鬥過程再傳給客戶端播放)。

- **自建後端 (Custom Backend)**
  - **語言**：Golang (高併發效能佳) 或 Node.js (開發速度快) 或 C# (與 Unity 統一語言，可共用代碼)。
  - **資料庫**：
    - **PostgreSQL / MySQL**：儲存玩家持久化數據 (帳號、角色、背包、訂單)。
    - **Redis**：快取層，處理排行榜、Session 狀態。
  - **通訊協定**：HTTP/HTTPS (用於抽卡、結算等) + WebSockets (若有即時聊天或簡易 PVP 需求)。

- **BaaS (Backend as a Service) 方案**
  - **PlayFab (Microsoft)**：專為遊戲設計的 BaaS，內建帳號管理、虛擬經濟(商店/抽卡)、排行榜、雲端腳本(防作弊)。
  - **Firebase**：易用，但缺乏遊戲專屬的虛擬經濟模組。

**結論**：若團隊有後端開發者，建議以 **Golang + PostgreSQL** 自建。若初期想極速驗證市場或團隊全為前端，建議使用 **PlayFab**。

## 3. 專案架構與開發工具
- **版本控制**：Git (使用 GitHub 或 GitLab)，大檔 (美術資源) 使用 Git LFS。
- **CI/CD**：Jenkins 或 GitHub Actions，自動化打包 APK/AAB 與 iOS IPA。
- **配置表管理**：Excel 或 Google Sheets，匯出成 JSON 或 CSV 給遊戲讀取。
