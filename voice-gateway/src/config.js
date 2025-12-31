export const config = {
  port: process.env.PORT || 8080,
  llmBaseUrl: process.env.LLM_BASE_URL || "http://openwebui:8080/v1/chat/completions",
  llmApiKey: process.env.LLM_API_KEY || "docker",
  voskUrl: process.env.VOSK_URL || "ws://vosk-ru:2700",
  ttsUrl: process.env.TTS_URL || "http://silero-tts:8000"
};