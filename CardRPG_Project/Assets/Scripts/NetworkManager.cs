using System;
using System.Collections;
using System.Text;
using UnityEngine;
using UnityEngine.Networking;

namespace GameClient
{
    public class NetworkManager : MonoBehaviour
    {
        public static NetworkManager Instance;
        private string baseUrl = "http://localhost:3001/api";

        [Serializable]
        public class GachaRequest
        {
            public string userId;
        }

        [Serializable]
        public class CardData
        {
            public int id;
            public string name;
            public string rarity;
        }

        [Serializable]
        public class GachaResponse
        {
            public CardData[] cards;
            public int currentPity;
            public int pityThreshold;
        }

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

        public void PullGacha10(string userId, Action<GachaResponse> onSuccess, Action<string> onError)
        {
            StartCoroutine(PostRequestCoroutine($"{baseUrl}/gacha/pull10", JsonUtility.ToJson(new GachaRequest { userId = userId }), onSuccess, onError));
        }

        private IEnumerator PostRequestCoroutine(string url, string jsonBody, Action<GachaResponse> onSuccess, Action<string> onError)
        {
            var request = new UnityWebRequest(url, "POST");
            byte[] bodyRaw = Encoding.UTF8.GetBytes(jsonBody);
            request.uploadHandler = new UploadHandlerRaw(bodyRaw);
            request.downloadHandler = new DownloadHandlerBuffer();
            request.SetRequestHeader("Content-Type", "application/json");

            yield return request.SendWebRequest();

            if (request.result != UnityWebRequest.Result.Success)
            {
                onError?.Invoke(request.error);
            }
            else
            {
                try
                {
                    var response = JsonUtility.FromJson<GachaResponse>(request.downloadHandler.text);
                    onSuccess?.Invoke(response);
                }
                catch (Exception e)
                {
                    onError?.Invoke($"Parse error: {e.Message}");
                }
            }
        }
    }
}
