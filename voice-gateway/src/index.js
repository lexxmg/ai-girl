import express from "express";
import multer from "multer";
import { config } from "./config.js";
import { sttFromBuffer } from "./sttClient.js";
import { askLLM } from "./llmClient.js";
import { ttsToWav } from "./ttsClient.js";

const app = express();
const upload = multer();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// POST /voice-chat, form-data: audio (file)
app.post("/voice-chat", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ error: "no audio file" });
    }

    const audioBuffer = req.file.buffer;

    // 1) STT
    const text = await sttFromBuffer(audioBuffer);
    if (!text) {
      return res.status(400).json({ error: "stt-empty-text" });
    }

    // 2) LLM
    const answer = await askLLM(text);

    // 3) TTS
    const wavBuffer = await ttsToWav(answer);

    res.setHeader("Content-Type", "audio/wav");
    res.send(wavBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "internal-error" });
  }
});

app.listen(config.port, () => {
  console.log(`Voice gateway listening on port ${config.port}`);
});