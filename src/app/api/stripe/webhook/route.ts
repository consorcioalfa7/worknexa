/**
 * WorkNexa Ltd — Stripe Webhook route
 *
 * Receives Stripe webhook events, verifies the signature using the shared
 * webhook secret, and dispatches to (currently logging-only) handlers.
 *
 * Security notes:
 * - Reads the raw body with `req.text()` — DO NOT use `req.json()` because
 *   Stripe signature verification requires the raw payload.
 * - Stripe errors are never leaked. Only a safe `event.type` is logged.
 * - V1 has no database, so handlers acknowledge events without persisting.
 *   Future versions will persist subscription state securely.
 */

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!process.env.STRIPE_WEBHOOK_SECRET || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Webhook endpoint is not configured." },
      { status: 503 },
    );
  }

  const raw = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 },
    );
  }

  let event;
  try {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20" as any,
    });
    event = stripe.webhooks.constructEvent(
      raw,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err: unknown) {
    // Signature verification failed — could be a malformed body, a wrong
    // secret, or a replay/forwarded request. Log a safe diagnostic only.
    const message =
      err && typeof err === "object" && "message" in err
        ? String((err as { message?: unknown }).message).slice(0, 120)
        : "unknown";
    console.error("stripe webhook signature verification failed", message);
    return NextResponse.json(
      { error: "Invalid signature." },
      { status: 400 },
    );
  }

  // Dispatch future event handlers. V1 only logs the event type safely.
  // NEVER log full payloads, secrets, card details or PII.
  switch (event.type) {
    case "checkout.session.completed":
      console.log("stripe webhook: event type", event.type);
      break;
    case "customer.subscription.created":
      console.log("stripe webhook: event type", event.type);
      break;
    case "customer.subscription.updated":
      console.log("stripe webhook: event type", event.type);
      break;
    case "customer.subscription.deleted":
      console.log("stripe webhook: event type", event.type);
      break;
    case "invoice.paid":
      console.log("stripe webhook: event type", event.type);
      break;
    case "invoice.payment_failed":
      console.log("stripe webhook: event type", event.type);
      break;
    default:
      console.log("stripe webhook: unhandled event type", event.type);
      break;
  }

  // V1 has no database — acknowledge only.
  return NextResponse.json({ received: true }, { status: 200 });
}
