/**
 * WorkNexa Ltd — Contact form route
 *
 * Accepts contact-form submissions, applies a honeypot trap, validates and
 * sanitises inputs, and forwards to an optional webhook (Slack/Discord/Make/
 * Zapier) when configured.
 *
 * Security notes:
 * - Honeypot field `companyWebsite` silently swallows bots without signalling
 *   detection.
 * - Inputs are trimmed, length-checked, and stripped of control characters.
 * - The full message body and email address are NEVER logged. Only a 40-char
 *   prefix of name/subject is logged for diagnostics.
 * - Webhook failures are logged server-side but NEVER surfaced to the client.
 */

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Reasonable, intentionally simple email regex. Sufficient for V1 input
// validation — we rely on the downstream webhook/CRM for final authority.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Strip control characters and collapse internal whitespace, then trim.
 * Used on every free-text field before length checks.
 */
function sanitise(str: unknown): string {
  if (typeof str !== "string") return "";
  return str
    // remove ASCII control chars (except tab/newline we keep temporarily)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

interface ContactPayload {
  ok: true;
  message: string;
}

function ok(): ContactPayload {
  return {
    ok: true,
    message:
      "Thanks — your message has been received. We'll be in touch within one business day.",
  };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const raw =
    (body as Record<string, unknown> | null) ?? {};

  // ---- Honeypot -----------------------------------------------------------
  // A real user never fills `companyWebsite` (it is visually hidden).
  // If a bot populates it, we silently accept to avoid signalling detection.
  const companyWebsiteRaw = raw.companyWebsite;
  const companyWebsite =
    typeof companyWebsiteRaw === "string" ? companyWebsiteRaw.trim() : "";
  if (companyWebsite.length > 0) {
    return NextResponse.json(
      {
        ok: true,
        message: "Thanks — your message has been received.",
      },
      { status: 200 },
    );
  }

  // ---- Sanitise + validate -----------------------------------------------
  const name = sanitise(raw.name);
  const businessName = sanitise(raw.businessName);
  const email = sanitise(raw.email);
  const subject = sanitise(raw.subject);
  const message = sanitise(raw.message);

  if (name.length < 1 || name.length > 120) {
    return NextResponse.json(
      { error: "Please provide your name (1–120 characters)." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email) || email.length > 320) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (subject.length < 1 || subject.length > 200) {
    return NextResponse.json(
      { error: "Please provide a subject (1–200 characters)." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "Please provide a message of 10–4000 characters." },
      { status: 400 },
    );
  }

  if (businessName.length > 200) {
    return NextResponse.json(
      { error: "Business name must be 200 characters or fewer." },
      { status: 400 },
    );
  }

  // ---- Forward to webhook (optional) -------------------------------------
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Forward only the sanitised payload. Never include honeypot.
          name,
          businessName,
          email,
          subject,
          message,
          receivedAt: new Date().toISOString(),
          source: "worknexa-contact-form",
        }),
        // Do not let a slow webhook hang the user.
        signal: AbortSignal.timeout(8000),
      });

      if (!res.ok) {
        // Log a SAFE diagnostic — never the body, never the email.
        console.error(
          "contact webhook non-OK status",
          res.status,
        );
      }
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "message" in err
          ? String((err as { message?: unknown }).message).slice(0, 120)
          : "unknown";
      // Webhook failures must NOT surface to the client. We still acknowledge
      // the submission so the user is not blocked by an integration outage.
      console.error("contact webhook failed", message);
    }
  } else {
    // No webhook configured — log a SAFE server-side diagnostic only.
    // NEVER log the full message body or email address.
    console.log("contact form submission received", {
      name: name.slice(0, 40),
      subject: subject.slice(0, 40),
    });
  }

  return NextResponse.json(ok(), { status: 200 });
}
