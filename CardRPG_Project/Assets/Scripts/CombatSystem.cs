using System;
using System.Collections.Generic;

namespace GamePrototypes
{
    // 簡易戰鬥系統原型 (C#)

    public class Character
    {
        public string Name { get; set; }
        public int HP { get; set; }
        public int MaxHP { get; set; }
        public int Attack { get; set; }
        public int Speed { get; set; }
        public bool IsAlive => HP > 0;

        public Character(string name, int hp, int attack, int speed)
        {
            Name = name;
            MaxHP = hp;
            HP = hp;
            Attack = attack;
            Speed = speed;
        }

        public void TakeDamage(int damage)
        {
            HP -= damage;
            if (HP < 0) HP = 0;
            Console.WriteLine($"{Name} 受到 {damage} 點傷害。剩餘 HP: {HP}/{MaxHP}");
            if (!IsAlive)
            {
                Console.WriteLine($"{Name} 已經陣亡！");
            }
        }
    }

    public class CombatManager
    {
        public List<Character> PlayerTeam;
        public List<Character> EnemyTeam;

        public void StartBattle(List<Character> players, List<Character> enemies)
        {
            PlayerTeam = players;
            EnemyTeam = enemies;
            Console.WriteLine("--- 戰鬥開始 ---");

            // 簡易回合制邏輯 (以速度排序)
            int turn = 1;
            while (HasAlive(PlayerTeam) && HasAlive(EnemyTeam) && turn <= 10)
            {
                Console.WriteLine($"\n--- 第 {turn} 回合 ---");

                // 收集所有存活角色
                List<Character> allCharacters = new List<Character>();
                allCharacters.AddRange(PlayerTeam.FindAll(c => c.IsAlive));
                allCharacters.AddRange(EnemyTeam.FindAll(c => c.IsAlive));

                // 依速度降序排列決定出手順序
                allCharacters.Sort((a, b) => b.Speed.CompareTo(a.Speed));

                foreach (var character in allCharacters)
                {
                    if (!character.IsAlive) continue;
                    if (!HasAlive(PlayerTeam) || !HasAlive(EnemyTeam)) break;

                    bool isPlayer = PlayerTeam.Contains(character);
                    List<Character> targetTeam = isPlayer ? EnemyTeam : PlayerTeam;

                    // 尋找目標 (簡易 AI: 攻擊第一個存活的敵人)
                    Character target = targetTeam.Find(c => c.IsAlive);

                    if (target != null)
                    {
                        Console.WriteLine($"{character.Name} 攻擊了 {target.Name}！");
                        target.TakeDamage(character.Attack);
                    }
                }
                turn++;
            }

            if (HasAlive(PlayerTeam))
            {
                Console.WriteLine("\n--- 戰鬥結果：玩家獲勝！ ---");
            }
            else
            {
                Console.WriteLine("\n--- 戰鬥結果：敵人獲勝！ ---");
            }
        }

        private bool HasAlive(List<Character> team)
        {
            return team.Exists(c => c.IsAlive);
        }
    }
}
