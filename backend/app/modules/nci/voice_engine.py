import os
import requests

class VoiceOutputEngine:
    def __init__(self):
        self.api_key = os.getenv("ELEVENLABS_API_KEY")
        self.voice_id = os.getenv("ELEVENLABS_VOICE_ID", "21m05zkkW4u2481L3H")
        self.fallback_enabled = True

    async def speak(self, text, priority="LOW"):
        if priority == "LOW":
            return
        print(f"[PVE] Generiere Sprachausgabe für Prio {priority}: {text}")
        url = f"https://api.elevenlabs.io/v1/text-to-speech/{self.voice_id}/stream"
        headers = {
            "Accept": "audio/mpeg",
            "Content-Type": "application/json",
            "xi-api-key": self.api_key
        }
        data = {
            "text": text,
            "model_id": "eleven_multilingual_v2",
            "voice_settings": {"stability": 0.5, "similarity_boost": 0.75}
        }
        try:
            response = requests.post(url, json=data, headers=headers, stream=True)
            if response.status_code == 200:
                return response.content
        except Exception as e:
            print(f"[PVE] Fehler in ElevenLabs: {e}. Nutze Fallback.")
            return self._local_tts_fallback(text)

    def _local_tts_fallback(self, text):
        # Hier Integration von lokaler Engine (z.B. Piper oder pyttsx3)
        pass
