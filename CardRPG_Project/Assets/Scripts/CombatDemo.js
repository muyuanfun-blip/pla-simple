class Character {
    constructor(name, hp, attack, speed) {
        this.name = name;
        this.maxHp = hp;
        this.hp = hp;
        this.attack = attack;
        this.speed = speed;
    }

    get isAlive() {
        return this.hp > 0;
    }

    takeDamage(damage) {
        this.hp -= damage;
        if (this.hp < 0) this.hp = 0;
        console.log(`${this.name} 受到 ${damage} 點傷害。剩餘 HP: ${this.hp}/${this.maxHp}`);
        if (!this.isAlive) {
            console.log(`${this.name} 已經陣亡！`);
        }
    }
}

class CombatManager {
    startBattle(players, enemies) {
        this.playerTeam = players;
        this.enemyTeam = enemies;
        console.log("--- 戰鬥開始 ---");

        let turn = 1;
        while (this.hasAlive(this.playerTeam) && this.hasAlive(this.enemyTeam) && turn <= 10) {
            console.log(`\n--- 第 ${turn} 回合 ---`);

            let allCharacters = [...this.playerTeam.filter(c => c.isAlive), ...this.enemyTeam.filter(c => c.isAlive)];
            allCharacters.sort((a, b) => b.speed - a.speed);

            for (let character of allCharacters) {
                if (!character.isAlive) continue;
                if (!this.hasAlive(this.playerTeam) || !this.hasAlive(this.enemyTeam)) break;

                let isPlayer = this.playerTeam.includes(character);
                let targetTeam = isPlayer ? this.enemyTeam : this.playerTeam;

                let target = targetTeam.find(c => c.isAlive);

                if (target) {
                    console.log(`${character.name} 攻擊了 ${target.name}！`);
                    target.takeDamage(character.attack);
                }
            }
            turn++;
        }

        if (this.hasAlive(this.playerTeam)) {
            console.log("\n--- 戰鬥結果：玩家獲勝！ ---");
        } else {
            console.log("\n--- 戰鬥結果：敵人獲勝！ ---");
        }
    }

    hasAlive(team) {
        return team.some(c => c.isAlive);
    }
}

const players = [
    new Character("劍士阿爾托", 1000, 250, 10),
    new Character("魔法師莉娜", 600, 400, 12)
];

const enemies = [
    new Character("哥布林戰士", 500, 150, 8),
    new Character("半獸人酋長", 1200, 300, 5)
];

const combat = new CombatManager();
combat.startBattle(players, enemies);
