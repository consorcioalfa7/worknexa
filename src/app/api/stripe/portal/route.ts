/**
 * WorkNexa Ltd — Stripe Customer Portal route
 *
 * Architecture-only in V1. There is no auth or database yet, so we cannot
 * securely map an authenticated user to a Stripe customer ID.
 *
 * Security notes:
 * - We MUST NOT create insecure logic that searches Stripe customers by an
 *   arbitrary email supplied by the browser. Doing so would allow anyone to
 *   impersonate any customer by guessing an email address.
 *
 * Future secure implementation (V2+):
 *   1. Authenticate the user via NextAuth (server-side session).
 *   2. Look up the user's account in our database.
 *   3. Read the verified Stripe customer ID stored on that account
 *      (created during `checkout.session.completed` webhook handling).
 *   4. Call `stripe.billingPortal.sessions.create({ customer, return_url })`
 *      using ONLY the server-resolved customer ID.
 *   5. Redirect the browser to the returned `session.url`.
 *
 * Until that mapping exists, the portal endpoint returns 503 and points the
 * customer to support.
 */

import { NextResponse } from "next/server";

import { features } from "@/config/features";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST() {
  if (features.stripe.enabled === false || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Customer portal is not available." },
      { status: 503 },
    );
  }

  // V1 has no auth/db. The future secure implementation MUST use a
  // NextAuth session → DB lookup → verified Stripe customer ID mapping.
  // See file-level docstring for the full plan.
  return NextResponse.json(
    {
      error:
        "Customer portal requires authenticated access. Please contact support.",
    },
    { status: 503 },
  );
}
