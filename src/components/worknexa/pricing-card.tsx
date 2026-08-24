"use client";

import * as React from "react";
import { Check, Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./status-badge";
import {
  pricingPlans,
  currencySymbols,
  defaultCurrency,
  getStripePriceId,
  type PricingPlan,
  type CurrencyCode,
} from "@/config/pricing";
import { features } from "@/config/features";
import { site } from "@/config/site";

interface PricingCardProps {
  plan: PricingPlan;
  currency: CurrencyCode;
}

function priceDisplay(plan: PricingPlan, currency: CurrencyCode) {
  const value = plan.price[currency];
  if (value === null) return "Custom";
  return `${currencySymbols[currency]}${value}`;
}

function checkoutHref(plan: PricingPlan): string {
  // Enterprise is always contact-sales
  if (plan.slug === "enterprise") return "/contact";
  // Stripe disabled → contact sales (truthful fallback)
  if (!features.stripe.enabled) return "/contact";
  // Stripe enabled but price ID not configured → contact sales
  if (!getStripePriceId(plan.slug)) return "/contact";
  return `/api/stripe/checkout?plan=${plan.slug}`;
}

export function PricingCard({ plan, currency }: PricingCardProps) {
  const [loading, setLoading] = React.useState(false);

  const href = checkoutHref(plan);
  const isStripeCheckout = href.startsWith("/api/stripe/");

  const onClick: React.MouseEventHandler<HTMLAnchorElement> = async (e) => {
    if (!isStripeCheckout) return;
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(href, { method: "POST" });
      const data = await res.json();
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      // Fall back to contact on error
      window.location.href = "/contact";
    } catch {
      window.location.href = "/contact";
    } finally {
      // Keep loading state until redirect; reset after timeout as safety
      setTimeout(() => setLoading(false), 8000);
    }
  };

  return (
    <Card
      className={cn(
        "relative flex flex-col overflow-hidden border-border bg-card/40 wn-glass transition-all",
        plan.highlight
          ? "border-primary/40 shadow-lg shadow-primary/10 lg:scale-[1.03]"
          : "hover:border-primary/30"
      )}
    >
      {plan.highlight && (
        <>
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="absolute right-4 top-4">
            <StatusBadge tone="available">
              <Sparkles className="size-3" />
              {plan.highlightLabel || "Recommended"}
            </StatusBadge>
          </div>
        </>
      )}

      <CardContent className="flex flex-1 flex-col p-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
        </div>

        <div className="mt-6 flex items-end gap-1">
          <span className="text-4xl font-semibold tracking-tight text-foreground">
            {priceDisplay(plan, currency)}
          </span>
          {plan.period && (
            <span className="mb-1 text-sm text-muted-foreground">
              /{plan.period}
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {plan.slug === "enterprise"
            ? "Tailored to your organisation."
            : `Billed in ${currency}.`}
        </p>

        <ul className="mt-6 flex-1 space-y-2.5">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{f}</span>
            </li>
          ))}
        </ul>

        <a
          href={href}
          onClick={onClick}
          className={cn(
            "mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-all",
            plan.highlight
              ? "bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-sm hover:shadow-lg hover:shadow-violet-500/25 hover:brightness-110"
              : "border border-border bg-transparent text-foreground hover:bg-accent/40 hover:border-primary/40"
          )}
        >
          {loading && <Loader2 className="size-4 animate-spin" />}
          {plan.cta}
        </a>

        {plan.slug !== "enterprise" && features.stripe.enabled && (
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Payments processed securely through Stripe.
          </p>
        )}
        {plan.slug !== "enterprise" && !features.stripe.enabled && (
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Online checkout will be available once billing is enabled.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export function PricingGrid({ currency = defaultCurrency }: { currency?: CurrencyCode }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
      {pricingPlans.map((plan) => (
        <PricingCard key={plan.slug} plan={plan} currency={currency} />
      ))}
    </div>
  );
}
