using UnityEngine;

namespace GameClient
{
    public class GameManager : MonoBehaviour
    {
        public static GameManager Instance;
        public string CurrentUserId = "testUser123";

        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
            }
            else
            {
                Destroy(gameObject);
            }
        }

        public void Start()
        {
            Debug.Log("GameManager Initialized.");
        }

        // Example method to trigger a gacha pull from UI
        public void RequestGachaPull()
        {
            Debug.Log("Requesting Gacha Pull from Server...");
            if (NetworkManager.Instance != null)
            {
                NetworkManager.Instance.PullGacha10(CurrentUserId,
                    onSuccess: (response) =>
                    {
                        Debug.Log($"Gacha Success! Pity is now at {response.currentPity}/{response.pityThreshold}");
                        foreach (var card in response.cards)
                        {
                            Debug.Log($"Obtained: [{card.rarity}] {card.name}");
                        }
                    },
                    onError: (error) =>
                    {
                        Debug.LogError($"Gacha Failed: {error}");
                    });
            }
        }
    }
}
