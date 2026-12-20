
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing!");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Backend health check
app.get("/", (req, res) => {
  res.json({ status: "Smart Future AI Backend is running" });
});

// AI Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are Smart Future AI India.
Answer simply and directly.
Keep normal answers around 50-100 words.
Avoid unnecessary headings and repetition.
Give detailed answers only when requested.

User: ${message}`,
      config: {
        maxOutputTokens: 300,
        thinkingConfig: {
          thinkingBudget: 0
        }
      }
    });

    res.json({
      reply: response.text || "Please try again."
    });

  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      error: "AI response failed. Please try again."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
