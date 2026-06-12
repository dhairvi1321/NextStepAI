import { Router, type IRouter } from "express";
import { GoogleGenAI } from "@google/genai";
import { AnalyzeResumeBody } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
}

const RESUME_SYSTEM_PROMPT = `You are NextStep AI, an expert resume coach and career advisor. Analyze the provided resume against the target job role.

You MUST respond with ONLY valid JSON, no markdown, no explanation — just the raw JSON object.

The JSON must follow this exact structure:
{
  "overallScore": <integer 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "improvements": ["<specific improvement 1>", "<specific improvement 2>", "<specific improvement 3>", "<specific improvement 4>"],
  "skillGaps": [
    { "skill": "<skill name>", "importance": "critical" | "important" | "nice-to-have", "present": true | false }
  ],
  "keywordSuggestions": ["<keyword 1>", "<keyword 2>", "<keyword 3>", "<keyword 4>", "<keyword 5>"]
}

Guidelines:
- overallScore: 0-100 reflecting how well the resume matches the role (consider experience, skills, format)
- strengths: 3-5 specific things the resume does well
- improvements: 3-5 concrete, actionable suggestions to improve the resume
- skillGaps: list 5-8 key skills relevant to the target role, marking whether each is present in the resume
- keywordSuggestions: 5-8 ATS keywords missing from the resume that are relevant to the target role
- Be honest, constructive, and specific. Reference actual content from the resume.`;

router.post("/resume/analyze", async (req, res): Promise<void> => {
  const parsed = AnalyzeResumeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { resumeText, targetRole } = parsed.data;

  try {
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Target Role: ${targetRole}\n\nResume:\n${resumeText}`,
            },
          ],
        },
      ],
      config: {
        systemInstruction: RESUME_SYSTEM_PROMPT,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    });

    const text = response.text ?? "";

    let analysis;
    try {
      analysis = JSON.parse(text);
    } catch {
      logger.error({ text }, "Failed to parse resume analysis JSON");
      res.status(500).json({ error: "Failed to parse analysis response. Please try again." });
      return;
    }

    res.json(analysis);
  } catch (err) {
    req.log.error({ err }, "Resume analysis failed");
    res.status(500).json({ error: "Failed to analyze resume. Please try again." });
  }
});

export default router;
