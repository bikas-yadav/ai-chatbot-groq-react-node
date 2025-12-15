import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 4000;

// ✅ IMPORTANT: accept GROQ_API_KEY
const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error("Missing GROQ_API_KEY or OPENAI_API_KEY in .env");
  process.exit(1);
}

// ✅ Groq OpenAI-compatible client
const openai = new OpenAI({
  apiKey,
  baseURL: "https://api.groq.com/openai/v1"
});

app.get("/", (req, res) => {
  res.send("Chatbot server (Groq) running");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const model = process.env.OPENAI_MODEL || "llama3-8b-8192";

    const completion = await openai.chat.completions.create({
      model,
      messages,
      temperature: 0.2,
      max_tokens: 500
    });

    res.json({
      reply: completion.choices[0].message.content
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Groq API error",
      details: err.message
    });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
