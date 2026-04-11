using System;
using System.Collections.Generic;

namespace GamePrototypes
{
    class Program
    {
        static void Main(string[] args)
        {
            // 建立隊伍
            var players = new List<Character>
            {
                new Character("劍士阿爾托", 1000, 250, 10),
                new Character("魔法師莉娜", 600, 400, 12)
            };

            var enemies = new List<Character>
            {
                new Character("哥布林戰士", 500, 150, 8),
                new Character("半獸人酋長", 1200, 300, 5)
            };

            // 初始化戰鬥管理員
            var combatManager = new CombatManager();
            combatManager.StartBattle(players, enemies);
        }
    }
}
