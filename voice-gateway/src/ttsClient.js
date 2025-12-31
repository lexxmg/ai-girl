import axios from "axios";
import { config } from "./config.js";

export async function ttsToWav(text) {
  const params = {
    text,
    speaker: "eugene",       // сменишь на нужного женского спикера
    format: "wav",
    sample_rate: 48000
  };

  const res = await axios.get(`${config.ttsUrl}/tts`, {
    params,
    responseType: "arraybuffer",
    timeout: 60000
  });

  return Buffer.from(res.data);
}