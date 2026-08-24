/**
 * WorkNexa Ltd — AI chat route
 *
 * Forwards a validated chat message array to OpenRouter, prepending a
 * server-side system prompt that constrains the assistant to WorkNexa's
 * configured facts only.
 *
 * Security notes:
 * - The system prompt is constructed server-side and NEVER exposed to the
 *   browser.
 * - `OPENROUTER_API_KEY` is a server-only secret. It MUST NOT be placed in a
 *   `NEXT_PUBLIC_` variable.
 * - On error, only a SAFE diagnostic is logged — never the API key, never
 *   the full request payload, never the upstream error body.
 */

import { NextResponse } from "next/server";

import { features } from "@/config/features";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_MESSAGES = 20;
const MAX_CONTENT_LENGTH = 4000;

type ChatRole = "user" | "assistant" | "system";

interface ChatMessage {
  role: ChatRole;
  content: string;
}

const SYSTEM_PROMPT = `You are WorkNexa AI, the assistant for WorkNexa Ltd, a UK B2B software company (Company No. 17416565) developing business automation software, workflow automation, B2B SaaS and AI-assisted productivity tools.

Rules:
- Use only configured company/product information.
- Never invent company facts, customers, integrations, or certifications.
- Never claim planned functionality is available.
- Clearly identify uncertainty.
- Do not provide regulated financial, medical or legal advice.
- Keep answers professional and concise.
- If asked about pricing, point to /pricing. If asked about legal, point to /legal/*.`;

function isChatRole(v: unknown): v is ChatRole {
  return v === "user" || v === "assistant" || v === "system";
}

function validateMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value)) return null;
  if (value.length === 0) return null;
  if (value.length > MAX_MESSAGES) return null;

  const out: ChatMessage[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") return null;
    const obj = item as Record<string, unknown>;
    if (!isChatRole(obj.role)) return null;
    if (typeof obj.content !== "string") return null;
    const content = obj.content.trim();
    if (content.length === 0 || content.length > MAX_CONTENT_LENGTH) return null;
    out.push({ role: obj.role, content });
  }
  return out;
}

export async function POST(req: Request) {
  if (features.ai.enabled === false) {
    return NextResponse.json(
      { error: "AI assistant is not available." },
      { status: 503 },
    );
  }

  if (!process.env.OPENROUTER_API_KEY) {
    return NextResponse.json(
      { error: "AI assistant is not available." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const raw = (body as Record<string, unknown> | null) ?? {};
  const messages = validateMessages(raw.messages);

  if (!messages) {
    return NextResponse.json(
      {
        error: `messages must be an array of 1–${MAX_MESSAGES} items, each with role "user" | "assistant" | "system" and content (1–${MAX_CONTENT_LENGTH} chars).`,
      },
      { status: 400 },
    );
  }

  const baseUrl =
    process.env.OPENROUTER_BASE_URL?.replace(/\/$/, "") ||
    "https://openrouter.ai/api/v1";
  const model = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        stream: false,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) {
      // Log a SAFE diagnostic — never the body, never the key.
      console.error("openrouter non-OK status", res.status);
      return NextResponse.json(
        { error: "Unable to process AI request." },
        { status: 500 },
      );
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || reply.length === 0) {
      console.error("openrouter missing reply content");
      return NextResponse.json(
        { error: "Unable to process AI request." },
        { status: 500 },
      );
    }

    return NextResponse.json({ reply });
  } catch (err: unknown) {
    const message =
      err && typeof err === "object" && "message" in err
        ? String((err as { message?: unknown }).message).slice(0, 120)
        : "unknown";
    // NEVER log the API key, the full payload, or upstream error body.
    console.error("openrouter chat error", message);
    return NextResponse.json(
      { error: "Unable to process AI request." },
      { status: 500 },
    );
  }
}
