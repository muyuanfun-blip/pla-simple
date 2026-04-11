const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// Gacha Logic Ported from earlier prototype
class Card {
    constructor(id, name, rarity, dropRate) {
        this.id = id;
        this.name = name;
        this.rarity = rarity;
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
        // In a real app, pity counters would be stored per-user in a database
        this.userPityCounters = {};
        this.PITY_THRESHOLD = 50;
    }

    getPityCounter(userId) {
        return this.userPityCounters[userId] || 0;
    }

    setPityCounter(userId, value) {
        this.userPityCounters[userId] = value;
    }

    pullOnce(userId) {
        let pity = this.getPityCounter(userId) + 1;
        this.setPityCounter(userId, pity);

        if (pity >= this.PITY_THRESHOLD) {
            this.setPityCounter(userId, 0);
            return this.getRandomCardByRarity("SSR");
        }

        let rand = Math.random();
        let cumulativeRate = 0;

        for (let card of this.pool) {
            cumulativeRate += card.dropRate;
            if (rand <= cumulativeRate) {
                if (card.rarity === "SSR") {
                    this.setPityCounter(userId, 0);
                }
                return card;
            }
        }
        return this.pool[this.pool.length - 1];
    }

    pullTenTimes(userId) {
        let results = [];
        let hasSR = false;

        for (let i = 0; i < 9; i++) {
            let card = this.pullOnce(userId);
            results.push(card);
            if (card.rarity === "SR" || card.rarity === "SSR") {
                hasSR = true;
            }
        }

        if (!hasSR) {
            let guaranteeRand = Math.random();
            let card = guaranteeRand < 0.05 ? this.getRandomCardByRarity("SSR") : this.getRandomCardByRarity("SR");
            if (card.rarity === "SSR") this.setPityCounter(userId, 0);
            results.push(card);
        } else {
            results.push(this.pullOnce(userId));
        }

        return results;
    }

    getRandomCardByRarity(rarity) {
        let filtered = this.pool.filter(c => c.rarity === rarity);
        return filtered[Math.floor(Math.random() * filtered.length)];
    }
}

const gacha = new GachaSystem();

// Routes
app.get('/', (req, res) => {
    res.send('Card RPG API is running.');
});

app.post('/api/login', (req, res) => {
    // Mock login
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: "Username required" });

    // Return a mock token and user info
    res.json({
        token: `mock-token-${username}`,
        userId: username,
        message: "Login successful"
    });
});

app.post('/api/gacha/pull10', (req, res) => {
    const { userId } = req.body;
    if (!userId) return res.status(401).json({ error: "Unauthorized. UserId required." });

    const results = gacha.pullTenTimes(userId);
    const pity = gacha.getPityCounter(userId);

    res.json({
        cards: results,
        currentPity: pity,
        pityThreshold: gacha.PITY_THRESHOLD
    });
});

app.listen(port, () => {
    console.log(`Backend Server listening at http://localhost:${port}`);
});

// --- Progression System ---

// Mock Database arrays
const usersDB = {
    "testUser123": { soft_currency: 50000, exp_potions: 15 }
};

const userCharactersDB = {
    "char_inst_1": { user_id: "testUser123", card_id: 1, name: "劍士阿爾托", level: 1, exp: 0, rarity: "SR" }
};

// Config
const LEVEL_UP_COST = {
    coins_per_level: 1000,
    potions_per_level: 1
};

app.post('/api/character/levelup', (req, res) => {
    const { userId, instanceId, levelsToUp } = req.body;

    if (!userId || !instanceId || !levelsToUp) {
        return res.status(400).json({ error: "Missing parameters." });
    }

    const user = usersDB[userId];
    const character = userCharactersDB[instanceId];

    if (!user || !character || character.user_id !== userId) {
        return res.status(404).json({ error: "User or character not found." });
    }

    const totalCoinsCost = LEVEL_UP_COST.coins_per_level * levelsToUp;
    const totalPotionsCost = LEVEL_UP_COST.potions_per_level * levelsToUp;

    if (user.soft_currency < totalCoinsCost || user.exp_potions < totalPotionsCost) {
        return res.status(400).json({ error: "Not enough resources." });
    }

    // Deduct resources
    user.soft_currency -= totalCoinsCost;
    user.exp_potions -= totalPotionsCost;

    // Level up
    character.level += levelsToUp;

    // In a real app, base stats would be fetched and recalculated here based on the level.

    res.json({
        message: "Level up successful",
        character: character,
        remaining_currency: user.soft_currency,
        remaining_potions: user.exp_potions
    });
});
