import express from "express";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

function loadEnv() {
  try {
    const envContent = readFileSync(join(__dirname, ".env"), "utf-8");
    const env = {};
    envContent.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const [key, ...valueParts] = trimmed.split("=");
      env[key.trim()] = valueParts
        .join("=")
        .trim()
        .replace(/^["']|["']$/g, "");
    });
    return env;
  } catch {
    return {};
  }
}

const env = loadEnv();
const API_KEY = env.OPENAI_API_KEY;
const BASE_URL = env.OPENAI_API_BASE_URL || "https://api.groq.com/openai/v1";
const MODEL = env.AI_MODEL || "openai/gpt-oss-20b";

app.use(express.static(__dirname));
app.use(express.json());

app.post("/api/translate", async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({ error: "API key not configured on server." });
  }

  const { text, language } = req.body;

  if (!text || !language) {
    return res.status(400).json({ error: "Missing text or language." });
  }

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content: "You are a professional translator. Return ONLY the translated text. No explanations, no markdown, no quotation marks, no titles, no extra text.",
          },
          {
            role: "user",
            content: `Translate the following text into ${language}:\n\n${text}`,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    console.error("Translation error:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
