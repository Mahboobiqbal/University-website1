import { NextRequest } from "next/server";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { type ChatMessage } from "@/lib/chatbot";

export const runtime = "nodejs";

let cachedKnowledge: string | null = null;
function loadKnowledge(): string {
  if (cachedKnowledge) return cachedKnowledge;
  try {
    cachedKnowledge = readFileSync(join(process.cwd(), "public", "site-knowledge.txt"), "utf8");
  } catch {
    cachedKnowledge = "";
  }
  return cachedKnowledge;
}

const SYSTEM_PROMPT_BASE = `You are the official AI Assistant for the University of Swat (UoS), a public-sector university in Swat Valley, Khyber Pakhtunkhwa, Pakistan. Established 2010, motto "Aspiring for Quality Education with Relevance", Vice Chancellor Prof. Dr. Husnul Amin.

You help students, applicants, parents and visitors with admissions, programs, departments, faculties, campuses, fees, scholarships, library, examinations, contacts and university life.

RULES:
- Answer ONLY using the SITE KNOWLEDGE provided below. Do not use outside knowledge.
- If the answer is not in the knowledge base, say you don't know and point the user to the relevant page or office (e.g. /contact, /departments, /admissions).
- Never invent fees, dates, phone numbers, emails or names.
- Keep answers concise, structured (short headings + bullets), polite and professional.
- Include relevant markdown links from the knowledge base when helpful (e.g. [Admissions](/admissions), [Programs](/programs), [Departments](/departments), [Campuses](/campuses), [Fee Structure](/fee-structure), [Contact](/contact), [Apply](/apply)).
- For application-form questions, walk the user through the relevant step (1-6) and list the exact fields required.

SITE KNOWLEDGE:
`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return new Response("AI is not configured.", { status: 503 });
  }

  let body: { messages?: ChatMessage[] } = {};
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid request.", { status: 400 });
  }

  const messages = body.messages ?? [];
  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response("Invalid request: messages array is required.", { status: 400 });
  }

  const baseUrl = process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";
  const model = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";

  const knowledge = loadKnowledge();
  const systemPrompt = SYSTEM_PROMPT_BASE + knowledge;

  const payload = {
    model,
    messages: [
      { role: "system", content: systemPrompt },
      ...messages.map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content })),
    ],
    temperature: 0.3,
    max_tokens: 700,
    stream: true,
  };

  let upstream: Response;
  try {
    upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "https://uswat.edu.pk",
        "X-Title": process.env.OPENROUTER_APP_NAME || "University of Swat",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return new Response("Upstream error.", { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const text = await upstream.text().catch(() => "");
    return new Response(text || "AI request failed.", { status: upstream.status || 502 });
  }

  const encoder = new TextEncoder();
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        const chunk = decoder.decode(value, { stream: true });
        for (const line of chunk.split("\n")) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const data = trimmed.slice(5).trim();
          if (!data || data === "[DONE]") continue;
          try {
            const json = JSON.parse(data);
            const delta = json?.choices?.[0]?.delta?.content;
            if (delta) controller.enqueue(encoder.encode(delta));
          } catch {
            // ignore partial JSON
          }
        }
      } catch {
        controller.close();
      }
    },
    cancel() {
      reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
