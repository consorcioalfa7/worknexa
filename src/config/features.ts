/**
 * WorkNexa Ltd — Feature flags
 *
 * Centralised business-state flags so product components never scatter
 * environment checks throughout the codebase.
 */

export const features = {
  // Stripe payments — disabled by default until keys are configured.
  stripe: {
    enabled: process.env.NEXT_PUBLIC_STRIPE_ENABLED === "true",
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || null,
  },

  // AI assistant (OpenRouter) — disabled by default.
  ai: {
    enabled: process.env.NEXT_PUBLIC_AI_ENABLED === "true",
  },

  // Customer account portal — disabled in V1 (no auth/db).
  account: {
    enabled: false,
  },

  // Stripe customer portal — disabled in V1 (no secure customer mapping).
  customerPortal: {
    enabled: false,
  },

  // Public status page — disabled until real monitoring exists.
  statusPage: {
    enabled: false,
  },

  // Developer API docs — always available as illustrative reference.
  developers: {
    enabled: true,
  },

  // Languages actually translated (English only in V1).
  i18n: {
    enabled: false,
    availableLocales: ["en"],
  },
} as const;

export type Features = typeof features;
