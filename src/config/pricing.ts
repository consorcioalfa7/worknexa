/**
 * WorkNexa Ltd — Pricing configuration
 *
 * Centralised pricing model. Prices are NEVER hardcoded independently
 * in components — every pricing UI consumes this file.
 */

export type CurrencyCode = "GBP" | "EUR" | "USD" | "BRL";

export interface PricingPlan {
  slug: "starter" | "professional" | "business" | "enterprise";
  name: string;
  price: { GBP: number | null; EUR: number | null; USD: number | null; BRL: number | null };
  period: string | null;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  highlightLabel?: string;
  recommended?: boolean;
}

export const defaultCurrency: CurrencyCode = "GBP";

export const currencySymbols: Record<CurrencyCode, string> = {
  GBP: "£",
  EUR: "€",
  USD: "$",
  BRL: "R$",
};

export const pricingPlans: PricingPlan[] = [
  {
    slug: "starter",
    name: "Starter",
    price: { GBP: 19, EUR: 22, USD: 24, BRL: 119 },
    period: "month",
    description: "For individual professionals and small teams.",
    features: [
      "Workflow management",
      "Basic automation",
      "Task management",
      "Basic integrations",
      "Email support",
    ],
    cta: "Choose Starter",
  },
  {
    slug: "professional",
    name: "Professional",
    price: { GBP: 49, EUR: 56, USD: 59, BRL: 299 },
    period: "month",
    description: "For growing businesses.",
    features: [
      "Advanced workflows",
      "Automation",
      "AI-assisted features where available",
      "Integrations",
      "Analytics",
      "Priority support",
    ],
    cta: "Choose Professional",
    highlight: true,
    highlightLabel: "Recommended",
    recommended: true,
  },
  {
    slug: "business",
    name: "Business",
    price: { GBP: 99, EUR: 114, USD: 119, BRL: 599 },
    period: "month",
    description: "For business teams.",
    features: [
      "Advanced automation",
      "Team functionality",
      "Advanced analytics",
      "Premium integrations",
      "Priority support",
    ],
    cta: "Choose Business",
  },
  {
    slug: "enterprise",
    name: "Enterprise",
    price: { GBP: null, EUR: null, USD: null, BRL: null },
    period: null,
    description: "For larger organisations and tailored requirements.",
    features: [
      "Custom automation",
      "Dedicated onboarding",
      "Advanced security review",
      "Custom integrations",
      "Account management",
    ],
    cta: "Contact Sales",
  },
];

export function getPlan(slug: string): PricingPlan | undefined {
  return pricingPlans.find((p) => p.slug === slug);
}

/**
 * Maps a public plan slug to a Stripe Price ID configured via env.
 * Returns null if Stripe is not configured for that plan.
 */
export function getStripePriceId(slug: string): string | null {
  const env: Record<string, string | undefined> = {
    starter: process.env.STRIPE_PRICE_STARTER,
    professional: process.env.STRIPE_PRICE_PROFESSIONAL,
    business: process.env.STRIPE_PRICE_BUSINESS,
  };
  return env[slug] || null;
}
