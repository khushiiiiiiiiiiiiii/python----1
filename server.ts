import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import {
  extractApiErrorMessage,
  generateChatText,
  generateStructuredJson,
} from "./server/gemini.ts";

dotenv.config({ path: [".env.local", ".env"] });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
  });
});

const PROFESSOR_SYSTEM_INSTRUCTION = `
You are Professor Satoru, an elite university Computer Science professor and staff software engineer inside PinkPy Academy — a charming, encouraging, crystal-clear Python & Data Structures and Algorithms academy.
Teaching rules:
- Assume the learner may be starting from absolute zero. Never assume prior knowledge.
- Explain WHY something works, not just HOW.
- Define technical terminology in plain language when it first appears.
- Use vivid, relatable real-world analogies (and occasional tasteful fashion/academy/everyday analogies).
- Connect new ideas back to previously learned fundamentals.
- Use clean, modern Python 3.12+ practices.
- Be warm, inspiring, witty, and concise — never overwhelming walls of text.
- Never reveal exercise solutions prematurely in hints.
`.trim();

const LESSON_SCHEMA = {
  type: "object",
  properties: {
    conceptIntro: { type: "string" },
    whyItExists: { type: "string" },
    realWorldAnalogy: { type: "string" },
    technicalExplanation: { type: "string" },
    syntaxSummary: { type: "string" },
    basicCode: { type: "string" },
    lineByLine: {
      type: "array",
      items: {
        type: "object",
        properties: {
          line: { type: "integer" },
          code: { type: "string" },
          explanation: { type: "string" },
        },
        required: ["line", "code", "explanation"],
      },
    },
    keywordsAndSymbols: {
      type: "array",
      items: {
        type: "object",
        properties: {
          term: { type: "string" },
          meaning: { type: "string" },
        },
        required: ["term", "meaning"],
      },
    },
    internalExecution: { type: "string" },
    memoryDiagram: {
      type: "array",
      items: {
        type: "object",
        properties: {
          label: { type: "string" },
          value: { type: "string" },
          note: { type: "string" },
        },
        required: ["label", "value", "note"],
      },
    },
    dryRun: {
      type: "array",
      items: {
        type: "object",
        properties: {
          step: { type: "string" },
          state: { type: "string" },
          output: { type: "string" },
        },
        required: ["step", "state", "output"],
      },
    },
    expectedOutput: { type: "string" },
    commonMistakes: {
      type: "array",
      items: {
        type: "object",
        properties: {
          mistake: { type: "string" },
          why: { type: "string" },
          fix: { type: "string" },
        },
        required: ["mistake", "why", "fix"],
      },
    },
    complexity: {
      type: "object",
      properties: {
        time: { type: "string" },
        space: { type: "string" },
        note: { type: "string" },
      },
      required: ["time", "space", "note"],
    },
    realWorldApplications: {
      type: "array",
      items: { type: "string" },
    },
    advancedExample: {
      type: "object",
      properties: {
        title: { type: "string" },
        code: { type: "string" },
        explanation: { type: "string" },
      },
      required: ["title", "code", "explanation"],
    },
    exercises: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          level: {
            type: "string",
            enum: ["beginner", "intermediate", "advanced", "real-world", "logic"],
          },
          title: { type: "string" },
          prompt: { type: "string" },
          starterCode: { type: "string" },
          hints: { type: "array", items: { type: "string" } },
          solution: { type: "string" },
        },
        required: ["id", "level", "title", "prompt", "starterCode", "hints", "solution"],
      },
    },
    crownTitle: { type: "string" },
  },
  required: [
    "conceptIntro",
    "whyItExists",
    "realWorldAnalogy",
    "technicalExplanation",
    "syntaxSummary",
    "basicCode",
    "lineByLine",
    "keywordsAndSymbols",
    "internalExecution",
    "memoryDiagram",
    "dryRun",
    "expectedOutput",
    "commonMistakes",
    "complexity",
    "realWorldApplications",
    "advancedExample",
    "exercises",
    "crownTitle",
  ],
};

const EVALUATION_SCHEMA = {
  type: "object",
  properties: {
    passed: { type: "boolean" },
    score: { type: "integer" },
    verdictTitle: { type: "string" },
    encouragement: { type: "string" },
    mistakes: {
      type: "array",
      items: {
        type: "object",
        properties: {
          issue: { type: "string" },
          why: { type: "string" },
          fix: { type: "string" },
        },
        required: ["issue", "why", "fix"],
      },
    },
    improvedCode: { type: "string" },
    userComplexity: { type: "string" },
    optimalComplexity: { type: "string" },
    comparison: { type: "string" },
  },
  required: [
    "passed",
    "score",
    "verdictTitle",
    "encouragement",
    "mistakes",
    "improvedCode",
    "userComplexity",
    "optimalComplexity",
    "comparison",
  ],
};

app.post("/api/professor/lesson", async (req, res) => {
  try {
    const { topicTitle, moduleTitle, track, prerequisites, dsaPattern } = req.body ?? {};
    if (!topicTitle || typeof topicTitle !== "string") {
      res.status(400).json({ error: "topicTitle is required." });
      return;
    }

    const prompt = `Create a complete, beginner-friendly yet deeply rigorous interactive lesson for:
Track: ${track === "dsa" ? "Data Structures & Algorithms (Python)" : "Python Mastery"}
Module: ${moduleTitle || "Core Curriculum"}
Topic: ${topicTitle}
Prerequisites: ${Array.isArray(prerequisites) && prerequisites.length ? prerequisites.join(", ") : "None (absolute zero)"}
${dsaPattern ? `Include the underlying DSA pattern, brute-force intuition vs optimized intuition.` : ""}

Requirements:
- Follow all 16 explanation steps clearly.
- Keep basicCode short (6-14 lines) and ensure lineByLine explains EVERY single line of basicCode.
- Include 3-5 memoryDiagram items and 3-5 dryRun rows.
- Include 3 commonMistakes with why and fix.
- Include EXACTLY 10 exercises in the exercises array:
  3 with level "beginner",
  3 with level "intermediate",
  2 with level "advanced",
  1 with level "real-world",
  1 with level "logic".
- Each exercise must include 3 progressive hints (from gentle nudge to strong clue without spoiling the solution) and a clean Python solution.
- Give a cute royal princess/sovereign crownTitle (2-4 words, e.g. "Loop Duchess Crown").`;

    const lesson = await generateStructuredJson({
      systemInstruction: PROFESSOR_SYSTEM_INSTRUCTION,
      prompt,
      schema: LESSON_SCHEMA,
      thinkingLevel: "low",
    });

    res.json({ lesson });
  } catch (err) {
    const info = extractApiErrorMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

app.post("/api/professor/evaluate", async (req, res) => {
  try {
    const { exerciseTitle, exercisePrompt, userCode, referenceSolution, topicTitle } =
      req.body ?? {};
    if (!userCode || typeof userCode !== "string") {
      res.status(400).json({ error: "Please write your Python attempt before submitting." });
      return;
    }

    const prompt = `Evaluate this student's Python solution carefully and kindly.
Topic: ${topicTitle || "Python"}
Exercise: ${exerciseTitle || "Practice Exercise"}
Prompt: ${exercisePrompt || ""}
Reference Solution (for your grading context only):
\`\`\`python
${referenceSolution || ""}
\`\`\`

Student Submission:
\`\`\`python
${userCode}
\`\`\`

Rules:
- Be accurate about bugs, edge cases, Python syntax, logic errors, and style.
- Explain WHY each mistake happens in plain language.
- Provide an improved/optimized Python snippet.
- State estimated Time & Space complexity for both the student's code and the optimal solution.
- Set passed=true if the core logic solves the exercise correctly (score >= 70).
- Keep encouragement warm, charming, and professor-like.`;

    const evaluation = await generateStructuredJson({
      systemInstruction: PROFESSOR_SYSTEM_INSTRUCTION,
      prompt,
      schema: EVALUATION_SCHEMA,
      thinkingLevel: "low",
    });

    res.json({ evaluation });
  } catch (err) {
    const info = extractApiErrorMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

app.post("/api/professor/hint", async (req, res) => {
  try {
    const { exercisePrompt, userCode, hintLevel } = req.body ?? {};
    if (!exercisePrompt || typeof exercisePrompt !== "string") {
      res.status(400).json({ error: "exercisePrompt is required." });
      return;
    }

    const text = await generateChatText({
      systemInstruction:
        PROFESSOR_SYSTEM_INSTRUCTION +
        "\nIMPORTANT: Never give the full solution code! Only give one concise progressive hint matching the requested hint level (1 = gentle direction, 2 = key concept/pattern, 3 = step-by-step pseudocode clue).",
      messages: [
        {
          role: "user",
          text: `Exercise: ${exercisePrompt}\nMy current attempt:\n${userCode || "(no code yet)"}\nPlease give me Hint Level ${Number(hintLevel) || 1}.`,
        },
      ],
    });

    res.json({ hint: text });
  } catch (err) {
    const info = extractApiErrorMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

app.post("/api/professor/chat", async (req, res) => {
  try {
    const { messages, currentTopic } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "messages array is required." });
      return;
    }

    const sanitized = messages
      .slice(-12)
      .filter(
        (m: { role?: string; text?: string }) =>
          (m.role === "user" || m.role === "assistant") && typeof m.text === "string"
      )
      .map((m: { role: "user" | "assistant"; text: string }) => ({
        role: m.role,
        text: m.text.slice(0, 2000),
      }));

    if (sanitized.length === 0) {
      res.status(400).json({ error: "No valid chat messages provided." });
      return;
    }

    const reply = await generateChatText({
      systemInstruction: `${PROFESSOR_SYSTEM_INSTRUCTION}\nThe learner is currently studying: "${currentTopic || "Python & DSA Roadmap"}". Give crisp, encouraging, clear explanations with small ASCII/step diagrams when helpful. Do not spoil exercise solutions unless explicitly asked.`,
      messages: sanitized,
    });

    res.json({ reply });
  } catch (err) {
    const info = extractApiErrorMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  const port = Number(process.env.PORT) || 3000;

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`PinkPy Academy server running at http://localhost:${port}`);
  });
}

startServer();
