import { createServer } from "node:http";
import * as baileys from "@whiskeysockets/baileys";
import pino from "pino";
import qrcode from "qrcode-terminal";

const makeWASocket = baileys.default?.default || baileys.default || baileys.makeWASocket;
const { DisconnectReason, useMultiFileAuthState } = baileys;

if (typeof makeWASocket !== "function") {
  throw new Error("Baileys socket export is unavailable. Check the installed @whiskeysockets/baileys version.");
}

const AI_URL = process.env.OH_RIHAN_AI_URL || "https://ohraiassistant.rihan-rintaha43.workers.dev/";
const AUTH_DIR = process.env.WA_AUTH_DIR || "/data/auth_info_baileys";
const logger = pino({ level: process.env.LOG_LEVEL || "warn" });

let isStarting = false;
const recentMessages = new Set();

async function askOHRihanAI(message) {
  const response = await fetch(AI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`AI Worker returned ${response.status}: ${detail.slice(0, 300)}`);
  }
  const data = await response.json();
  if (!data?.ok || !data?.answer) {
    throw new Error(data?.error || "AI Worker returned no answer.");
  }
  return String(data.answer).slice(0, 4000);
}

async function startWhatsApp() {
  if (isStarting) return;
  isStarting = true;

  try {
    const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
    const sock = makeWASocket({
      auth: state,
      logger,
      printQRInTerminal: false,
      browser: ["OH Rihan AI", "Chrome", "1.0.0"],
      markOnlineOnConnect: false,
      syncFullHistory: false
    });

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", ({ connection, lastDisconnect, qr }) => {
      if (qr) {
        console.log("\nScan this QR from WhatsApp > Linked devices > Link a device:\n");
        qrcode.generate(qr, { small: true });
      }

      if (connection === "open") {
        console.log("OH Rihan AI WhatsApp connected.");
        isStarting = false;
      }

      if (connection === "close") {
        isStarting = false;
        const statusCode = lastDisconnect?.error?.output?.statusCode;
        const disconnectError = lastDisconnect?.error;
        const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
        console.error("WhatsApp connection closed. Status:", statusCode ?? "unknown");
        console.error("Disconnect details:", disconnectError?.message || disconnectError || "No error details supplied");
        console.log("Reconnect:", shouldReconnect);
        if (shouldReconnect) {
          setTimeout(() => startWhatsApp().catch(err => console.error("Reconnect error:", err)), 3000);
        } else {
          console.error("WhatsApp logged out. Remove the saved auth folder and deploy again to pair a new device.");
        }
      }
    });

    sock.ev.on("messages.upsert", async ({ messages, type }) => {
      if (type !== "notify") return;

      for (const msg of messages) {
        if (!msg.message || msg.key.fromMe || !msg.key.remoteJid) continue;
        const jid = msg.key.remoteJid;
        if (jid === "status@broadcast" || jid.endsWith("@g.us")) continue;

        const messageId = msg.key.id;
        if (messageId && recentMessages.has(messageId)) continue;
        if (messageId) {
          recentMessages.add(messageId);
          if (recentMessages.size > 500) recentMessages.clear();
        }

        const text = msg.message.conversation
          || msg.message.extendedTextMessage?.text
          || msg.message.imageMessage?.caption
          || msg.message.videoMessage?.caption
          || "";

        if (!text.trim()) continue;

        try {
          await sock.sendPresenceUpdate("composing", jid);
          const answer = await askOHRihanAI(text.trim());
          await sock.sendMessage(jid, { text: answer }, { quoted: msg });
        } catch (error) {
          console.error("Message handling error:", error);
          await sock.sendMessage(jid, {
            text: "দুঃখিত! OH Rihan AI সাময়িকভাবে ব্যস্ত। একটু পরে আবার চেষ্টা করো।"
          });
        } finally {
          try { await sock.sendPresenceUpdate("paused", jid); } catch {}
        }
      }
    });
  } catch (error) {
    isStarting = false;
    console.error("WhatsApp startup error:", error);
    setTimeout(() => startWhatsApp().catch(err => console.error(err)), 5000);
  }
}

const port = Number(process.env.PORT || 3000);
createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, service: "OH Rihan AI WhatsApp bridge" }));
    return;
  }
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("OH Rihan AI WhatsApp bridge is running.");
}).listen(port, "0.0.0.0", () => {
  console.log(`HTTP health server listening on port ${port}`);
});

console.log("Starting OH Rihan AI WhatsApp bridge...");
startWhatsApp().catch(console.error);
