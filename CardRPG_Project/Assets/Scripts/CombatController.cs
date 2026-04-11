using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

namespace GameClient
{
    // Represents character data in Unity
    [Serializable]
    public class CharacterEntity
    {
        public string Name;
        public int HP;
        public int MaxHP;
        public int Attack;
        public int Speed;
        public bool IsPlayerTeam;

        public bool IsAlive => HP > 0;

        public CharacterEntity(string name, int hp, int attack, int speed, bool isPlayer)
        {
            Name = name;
            MaxHP = hp;
            HP = hp;
            Attack = attack;
            Speed = speed;
            IsPlayerTeam = isPlayer;
        }

        public void TakeDamage(int damage)
        {
            HP -= damage;
            if (HP < 0) HP = 0;
            Debug.Log($"[{Name}] 受到 {damage} 點傷害。剩餘 HP: {HP}/{MaxHP}");
            if (!IsAlive)
            {
                Debug.Log($"[{Name}] 已經陣亡！");
            }
        }
    }

    public class CombatController : MonoBehaviour
    {
        public List<CharacterEntity> PlayerTeam = new List<CharacterEntity>();
        public List<CharacterEntity> EnemyTeam = new List<CharacterEntity>();

        private bool isBattleActive = false;

        public void InitializeBattle()
        {
            // Mock data for testing integration
            PlayerTeam.Clear();
            EnemyTeam.Clear();

            PlayerTeam.Add(new CharacterEntity("劍士阿爾托", 1000, 250, 10, true));
            PlayerTeam.Add(new CharacterEntity("魔法師莉娜", 600, 400, 12, true));

            EnemyTeam.Add(new CharacterEntity("哥布林戰士", 500, 150, 8, false));
            EnemyTeam.Add(new CharacterEntity("半獸人酋長", 1200, 300, 5, false));

            Debug.Log("--- 戰鬥初始化完成 ---");
            StartCoroutine(BattleRoutine());
        }

        private IEnumerator BattleRoutine()
        {
            isBattleActive = true;
            int turn = 1;

            while (HasAlive(PlayerTeam) && HasAlive(EnemyTeam) && turn <= 10)
            {
                Debug.Log($"\n--- 第 {turn} 回合 ---");

                List<CharacterEntity> allCharacters = new List<CharacterEntity>();
                allCharacters.AddRange(PlayerTeam.FindAll(c => c.IsAlive));
                allCharacters.AddRange(EnemyTeam.FindAll(c => c.IsAlive));

                // Sort by Speed (Descending)
                allCharacters.Sort((a, b) => b.Speed.CompareTo(a.Speed));

                foreach (var character in allCharacters)
                {
                    if (!character.IsAlive) continue;
                    if (!HasAlive(PlayerTeam) || !HasAlive(EnemyTeam)) break;

                    List<CharacterEntity> targetTeam = character.IsPlayerTeam ? EnemyTeam : PlayerTeam;
                    CharacterEntity target = targetTeam.Find(c => c.IsAlive);

                    if (target != null)
                    {
                        Debug.Log($"{character.Name} 攻擊了 {target.Name}！");
                        target.TakeDamage(character.Attack);

                        // Simulate animation delay
                        yield return new WaitForSeconds(1.0f);
                    }
                }
                turn++;
            }

            isBattleActive = false;

            if (HasAlive(PlayerTeam))
            {
                Debug.Log("\n--- 戰鬥結果：玩家獲勝！ ---");
                // TODO: Send victory to server via NetworkManager to claim rewards
            }
            else
            {
                Debug.Log("\n--- 戰鬥結果：敵人獲勝！ ---");
            }
        }

        private bool HasAlive(List<CharacterEntity> team)
        {
            return team.Exists(c => c.IsAlive);
        }
    }
}
