import { GoogleGenAI } from "@google/genai";

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in server environment.");
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export async function generateStructuredJson<T>(params: {
  systemInstruction: string;
  prompt: string;
  schema: Record<string, unknown>;
  thinkingLevel?: "minimal" | "low" | "medium" | "high";
}): Promise<T> {
  const ai = getGeminiClient();
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        system_instruction: params.systemInstruction,
        input: params.prompt,
        store: false,
        generation_config: {
          thinking_level: params.thinkingLevel ?? "low",
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: params.schema,
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        throw new Error("The AI professor returned an empty response.");
      }
      return JSON.parse(raw) as T;
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 600 * attempt));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Failed to generate structured professor response.");
}

export async function generateChatText(params: {
  systemInstruction: string;
  messages: Array<{ role: "user" | "assistant"; text: string }>;
}): Promise<string> {
  const ai = getGeminiClient();
  const conversationSteps = params.messages.map((m) =>
    m.role === "user"
      ? { type: "user_input" as const, content: [{ type: "text" as const, text: m.text }] }
      : { type: "model_output" as const, content: [{ type: "text" as const, text: m.text }] }
  );

  const interaction = await ai.interactions.create({
    model: "gemini-helium",
    system_instruction: params.systemInstruction,
    input: conversationSteps,
    store: false,
    generation_config: {
      thinking_level: "low",
    },
  });

  const text = interaction.output_text?.trim();
  if (!text) {
    throw new Error("The AI professor returned an empty message.");
  }
  return text;
}

export function extractApiErrorMessage(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : "Unexpected server error.";
  if (msg.includes("GEMINI_API_KEY is not configured")) {
    return {
      status: 503,
      message:
        "AI Professor is waiting for a Gemini API key. Please check Settings > Secrets to enable live AI tutoring.",
    };
  }
  if (msg.includes("PERMISSION_DENIED") || msg.includes("API_KEY_INVALID") || msg.includes("403")) {
    return {
      status: 403,
      message:
        "Your Gemini API key was rejected. Please verify or update it in the Settings > Secrets panel.",
    };
  }
  if (msg.includes("RESOURCE_EXHAUSTED") || msg.includes("429")) {
    return {
      status: 429,
      message:
        "API rate limit reached right now. Please wait a few seconds or check your quota in Settings > Secrets.",
    };
  }
  return { status: 500, message: msg };
}
