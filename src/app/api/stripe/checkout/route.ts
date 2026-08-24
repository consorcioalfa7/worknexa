/**
 * WorkNexa Ltd — Stripe Checkout route
 *
 * Creates a Stripe Checkout Session for a subscription upgrade.
 *
 * Security notes:
 * - The browser NEVER supplies an arbitrary amount or Price ID. We accept
 *   only a public plan slug ("starter" | "professional" | "business") and
 *   resolve the corresponding Stripe Price ID server-side from env config.
 * - `stripe` is dynamically imported so the route does not crash at build
 *   time when Stripe is unconfigured.
 * - Stripe errors are never leaked to the client. A safe diagnostic is
 *   logged server-side and a generic 500 is returned.
 */

import { NextResponse } from "next/server";

import { features } from "@/config/features";
import { getStripePriceId } from "@/config/pricing";
import { site } from "@/config/site";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ALLOWED_PLANS = ["starter", "professional", "business"] as const;
type AllowedPlan = (typeof ALLOWED_PLANS)[number];

function isAllowedPlan(value: unknown): value is AllowedPlan {
  return typeof value === "string" && (ALLOWED_PLANS as readonly string[]).includes(value);
}

export async function POST(req: Request) {
  // Feature flag — disabled by default until keys are configured.
  if (features.stripe.enabled === false) {
    return NextResponse.json(
      { error: "Checkout is not available." },
      { status: 503 },
    );
  }

  // Parse body defensively.
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const plan = (body as { plan?: unknown } | null)?.plan;

  if (!isAllowedPlan(plan)) {
    return NextResponse.json(
      { error: "Invalid plan. Allowed plans: starter, professional, business." },
      { status: 400 },
    );
  }

  const priceId = getStripePriceId(plan);
  if (!priceId) {
    return NextResponse.json(
      { error: "This plan is not configured for checkout." },
      { status: 503 },
    );
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Checkout is not available." },
      { status: 503 },
    );
  }

  // Optional customer email — never trust an arbitrary customer_email for
  // anything other than prefilling the Checkout form.
  const customerEmail =
    typeof (body as { customerEmail?: unknown } | null)?.customerEmail === "string"
      ? String((body as { customerEmail?: string }).customerEmail).trim().slice(0, 320)
      : undefined;

  try {
    // Dynamically import so the route never crashes when Stripe is missing.
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20" as any,
    });

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${site.url}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site.url}/checkout/cancel`,
      billing_address_collection: "auto",
      ...(customerEmail ? { customer_email: customerEmail } : {}),
    });

    if (!session.url) {
      throw new Error("stripe session url missing");
    }

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    // Log a SAFE diagnostic only — never leak Stripe error objects, params,
    // card details or PII to the client.
    const type =
      err && typeof err === "object" && "type" in err
        ? (err as { type?: string }).type
        : "unknown";
    console.error("stripe checkout error", type || "unknown");
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 },
    );
  }
}
