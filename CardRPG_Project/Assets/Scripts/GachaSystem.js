class Card {
    constructor(id, name, rarity, dropRate) {
        this.id = id;
        this.name = name;
        this.rarity = rarity; // "R", "SR", "SSR"
        this.dropRate = dropRate;
    }
}

class GachaSystem {
    constructor() {
        this.pool = [
            new Card(1, "劍士阿爾托", "SR", 0.15),
            new Card(2, "魔法師莉娜", "SR", 0.15),
            new Card(3, "聖騎士亞瑟", "SSR", 0.02),
            new Card(4, "暗影刺客", "SSR", 0.02),
            new Card(5, "哥布林步兵", "R", 0.33),
            new Card(6, "史萊姆", "R", 0.33)
        ];
        this.pityCounter = 0; // 保底計數器
        this.PITY_THRESHOLD = 50; // 50抽保底 SSR
    }

    pullOnce() {
        this.pityCounter++;

        // 觸發保底
        if (this.pityCounter >= this.PITY_THRESHOLD) {
            this.pityCounter = 0; // 重置保底
            return this.getRandomCardByRarity("SSR");
        }

        let rand = Math.random();
        let cumulativeRate = 0;

        for (let card of this.pool) {
            cumulativeRate += card.dropRate;
            if (rand <= cumulativeRate) {
                if (card.rarity === "SSR") {
                    this.pityCounter = 0; // 抽到SSR，重置保底
                }
                return card;
            }
        }
        return this.pool[this.pool.length - 1]; // Fallback
    }

    pullTenTimes() {
        let results = [];
        let hasSR = false;

        for (let i = 0; i < 9; i++) {
            let card = this.pullOnce();
            results.push(card);
            if (card.rarity === "SR" || card.rarity === "SSR") {
                hasSR = true;
            }
        }

        // 第十抽保底機制：十連抽必得 SR 或以上
        if (!hasSR) {
            let guaranteeRand = Math.random();
            let card = guaranteeRand < 0.05 ? this.getRandomCardByRarity("SSR") : this.getRandomCardByRarity("SR");
            if (card.rarity === "SSR") this.pityCounter = 0;
            results.push(card);
        } else {
            results.push(this.pullOnce());
        }

        return results;
    }

    getRandomCardByRarity(rarity) {
        let filtered = this.pool.filter(c => c.rarity === rarity);
        return filtered[Math.floor(Math.random() * filtered.length)];
    }
}

// 測試抽卡
const gacha = new GachaSystem();
console.log("--- 進行一次十連抽 ---");
const result = gacha.pullTenTimes();
result.forEach((card, index) => {
    console.log(`第 ${index + 1} 抽：[${card.rarity}] ${card.name}`);
});
console.log(`目前保底計數：${gacha.pityCounter} / ${gacha.PITY_THRESHOLD}`);
