import os
from .voice_engine import VoiceOutputEngine

class LLMOrchestrator:
    def __init__(self):
        self.providers = {
            "gemini": None,  # GeminiClient(api_key=os.getenv("GEMINI_KEY"))
            "openai": None,  # OpenAIClient(api_key=os.getenv("OPENAI_KEY"))
            "local": None   # OllamaClient(base_url="http://local-grid:11434")
        }
        self.active_provider = "gemini"
        self.voice_engine = VoiceOutputEngine()
        self._system_audio_check()

    def _system_audio_check(self):
        # Initialisierungsroutine: Audio-Check beim Systemstart
        try:
            import asyncio
            asyncio.run(self.voice_engine.speak(
                "webOwie online. Alle Systeme nominal.", priority="HIGH"
            ))
        except Exception as e:
            print(f"[NCI] Audio-Check fehlgeschlagen: {e}")

    async def chat_request(self, prompt, context_files=None):
        # relevant_knowledge = vector_db.search(prompt)
        # response = await self.providers[self.active_provider].generate(
        #     prompt, context=relevant_knowledge
        # )
        # await self.providers["local"].archive(prompt, response)
        # return response
        pass
