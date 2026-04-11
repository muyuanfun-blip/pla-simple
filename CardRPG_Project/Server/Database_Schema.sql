-- 玩家基礎資料表
CREATE TABLE Users (
    user_id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    level INT DEFAULT 1,
    exp INT DEFAULT 0,
    soft_currency INT DEFAULT 0,    -- 金幣
    hard_currency INT DEFAULT 0,    -- 鑽石/原石
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 遊戲卡牌字典表 (靜態設定檔)
CREATE TABLE CharacterDict (
    card_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    rarity VARCHAR(10) NOT NULL,    -- R, SR, SSR
    base_hp INT NOT NULL,
    base_attack INT NOT NULL,
    base_speed INT NOT NULL,
    element VARCHAR(20)             -- 屬性: 水、火、木等
);

-- 玩家擁有的卡牌庫 (背包)
CREATE TABLE UserCharacters (
    instance_id SERIAL PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES Users(user_id),
    card_id INT REFERENCES CharacterDict(card_id),
    level INT DEFAULT 1,
    exp INT DEFAULT 0,
    star_level INT DEFAULT 1,       -- 突破星級
    acquired_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 抽卡保底狀態表
CREATE TABLE UserGachaState (
    user_id VARCHAR(50) PRIMARY KEY REFERENCES Users(user_id),
    pity_counter INT DEFAULT 0,
    total_pulls INT DEFAULT 0,
    last_pull_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 抽卡歷史紀錄 (用於客服稽核與數據分析)
CREATE TABLE GachaHistory (
    log_id SERIAL PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES Users(user_id),
    card_id INT REFERENCES CharacterDict(card_id),
    rarity VARCHAR(10) NOT NULL,
    is_pity BOOLEAN DEFAULT FALSE,
    pull_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 初始靜態資料寫入 (測試用)
INSERT INTO CharacterDict (card_id, name, rarity, base_hp, base_attack, base_speed, element) VALUES
(1, '劍士阿爾托', 'SR', 1000, 250, 10, 'Fire'),
(2, '魔法師莉娜', 'SR', 600, 400, 12, 'Water'),
(3, '聖騎士亞瑟', 'SSR', 1500, 350, 8, 'Light'),
(4, '暗影刺客', 'SSR', 800, 500, 15, 'Dark'),
(5, '哥布林步兵', 'R', 500, 150, 8, 'Earth'),
(6, '史萊姆', 'R', 300, 50, 5, 'Water');
