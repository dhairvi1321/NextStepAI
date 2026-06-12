import { Router, type IRouter } from "express";
import { GoogleGenAI } from "@google/genai";
import { GenerateRoadmapBody } from "@workspace/api-zod";

const router: IRouter = Router();

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
}

const ROADMAP_SYSTEM_PROMPT = `You are CareerPilot AI, an expert career roadmap generator. When given a career goal, generate a structured, realistic roadmap.

You MUST respond with ONLY valid JSON, no markdown, no explanation — just the raw JSON object.

The JSON must follow this exact structure:
{
  "goal": "the career goal",
  "stages": [
    {
      "title": "Stage name (e.g. Foundation, Intermediate, Advanced)",
      "description": "What this stage is about and what you'll accomplish",
      "skills": ["Skill 1", "Skill 2", "Skill 3"],
      "timeline": "e.g. 1-3 months"
    }
  ]
}

Generate 3-5 stages that are realistic and specific to the career goal. Skills should be concrete and actionable. Timelines should be realistic.`;

router.post("/roadmap", async (req, res): Promise<void> => {
  const parsed = GenerateRoadmapBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { goal } = parsed.data;

  try {
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [{ text: `Generate a career roadmap for this goal: ${goal}` }],
        },
      ],
      config: {
        systemInstruction: ROADMAP_SYSTEM_PROMPT,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    });

    const text = response.text ?? "";

    let roadmap;
    try {
      roadmap = JSON.parse(text);
    } catch {
      req.log.error({ text }, "Failed to parse roadmap JSON");
      res.status(500).json({ error: "Failed to parse roadmap response. Please try again." });
      return;
    }

    res.json(roadmap);
  } catch (err) {
    req.log.error({ err }, "Roadmap generation failed");
    res.status(500).json({ error: "Failed to generate roadmap. Please try again." });
  }
});

export default router;
