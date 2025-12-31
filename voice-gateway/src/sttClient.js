import { WebSocket } from "ws";
import { config } from "./config.js";

export async function sttFromBuffer(audioBuffer) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(config.voskUrl);

    let finalText = "";

    ws.on("open", () => {
      ws.send(audioBuffer);
      ws.send(JSON.stringify({ "eof": 1 }));
    });

    ws.on("message", (data) => {
      try {
        const msg = JSON.parse(data.toString());
        if (msg.text) {
          finalText = msg.text;
        }
      } catch (e) {
        // игнорируем
      }
    });

    ws.on("close", () => {
      resolve(finalText);
    });

    ws.on("error", (err) => {
      reject(err);
    });
  });
}