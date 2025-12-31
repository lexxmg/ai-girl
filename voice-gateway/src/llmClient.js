import axios from "axios";
import { config } from "./config.js";

export async function askLLM(text) {
  const payload = {
    model: "gpt-4o-mini",        // или название модели, которое настроишь в OpenWebUI
    messages: [
      {
        role: "system",
        content: "Ты русскоязычная девушка-ассистент. Отвечай дружелюбно, но по делу."
      },
      { role: "user", content: text }
    ],
    temperature: 0.7,
    stream: false
  };

  const res = await axios.post(config.llmBaseUrl, payload, {
    headers: {
      "Authorization": `Bearer ${config.llmApiKey}`,
      "Content-Type": "application/json"
    },
    timeout: 60000
  });

  // адаптируй под реальный формат ответа OpenWebUI
  const choice = res.data.choices?.[0];
  return choice?.message?.content || "";
}