import { Router, type IRouter } from "express";
import { GoogleGenAI } from "@google/genai";
import { SendChatMessageBody } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
}

const SYSTEM_PROMPT = `You are CareerPilot AI, an expert AI career coach. You help professionals with:
- Career planning and transitions
- Skill development and learning paths
- Interview preparation and job search strategies
- Resume and portfolio advice
- Salary negotiation
- Technical career paths (software engineering, data science, AI/ML, product management, etc.)

Be specific, actionable, and encouraging. Format your responses clearly using markdown when helpful (bullet points, bold key terms, code blocks for technical content). Keep responses focused and practical.`;

router.post("/chat", async (req, res): Promise<void> => {
  const parsed = SendChatMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { message, history } = parsed.data;

  try {
    const ai = getGeminiClient();

    const contents = [
      ...history.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 8192,
      },
    });

    const text = response.text ?? "I'm sorry, I couldn't generate a response. Please try again.";
    res.json({ message: text });
  } catch (err) {
    req.log.error({ err }, "Chat generation failed");
    res.status(500).json({ error: "Failed to generate AI response. Please try again." });
  }
});

export default router;
