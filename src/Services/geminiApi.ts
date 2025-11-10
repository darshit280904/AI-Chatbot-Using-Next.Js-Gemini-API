// src/Services/geminiClient.ts

type GeminiPart = { text: string };
type GeminiContent = { role?: string; parts: GeminiPart[] };
type GeminiCandidate = { content: { parts: GeminiPart[] } };
type GeminiResponse = {
  candidates?: GeminiCandidate[];
  promptFeedback?: unknown;
};

export async function generateContentClient(message: string): Promise<string> {
  const key = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  const model = process.env.NEXT_PUBLIC_GEMINI_MODEL || "gemini-1.5-flash";

  if (!key) throw new Error("NEXT_PUBLIC_GEMINI_API_KEY missing");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: message }],
      } as GeminiContent,
    ],
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(
      `Gemini error ${res.status}: ${res.statusText} — ${errTxt}`
    );
  }

  const data = (await res.json()) as GeminiResponse;

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error("Empty response from Gemini");

  return text;
}
