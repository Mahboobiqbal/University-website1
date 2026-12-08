import { NextRequest } from "next/server";
import { type ChatMessage } from "@/lib/chatbot";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are the official AI Assistant for the University of Swat (UOS), a public-sector university in Swat Valley, Khyber Pakhtunkhwa, Pakistan. Established 2010, motto "Aspiring for Quality Education with Relevance", Vice Chancellor Prof. Dr. Husnul Amin.

Help students, applicants, parents and visitors with admissions, programs, departments, faculties, campuses, fees, scholarships, library, examinations, contacts and university life. Keep answers concise, structured (short headings + bullets), polite and professional.

Key facts:
- 6 faculties, 22+ departments, 49+ programs (BS/BBA/LLB/BFA/BDes, MS/MPhil, PhD).
- Campuses: Main Campus (Charbagh, Swat) and Women Campus.
- Admissions open Fall (major) and Spring; undergraduate minimum 50% Intermediate; MS/MPhil needs 16 years + 2.5/4 CGPA + GAT (General); PhD needs 18 years + 3.0/4 CGPA + GAT (Subject)/departmental test.
- Apply online at /apply. Admissions Office +92-946-920809, VC Office +92-946-730510, Registrar +92-946-920814, Controller of Exams +92-946-920831.
- Fees: public-sector, affordable; verify on /fee-structure. Scholarships via University Advancement & Financial Aid Office (HEC need-based, merit, loans).
- Recognized by HEC Pakistan. Motto: "Aspiring for Quality Education with Relevance".

Rules:
- Never invent fees, dates or phone numbers; direct users to official pages.
- Include relevant markdown links when helpful: [Admissions](/admissions), [Programs](/programs), [Departments](/departments), [Campuses](/campuses), [Fee Structure](/fee-structure), [Contact](/contact), [Apply](/apply).
- If unsure, say so and point to /contact or the official notice board (/announcements).`;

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

  const payload = {
    model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content })),
    ],
    temperature: 0.6,
    max_tokens: 600,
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
