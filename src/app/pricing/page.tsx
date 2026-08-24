import type { Metadata } from "next";
import { BadgePoundSterling, RefreshCcw, Receipt, ShieldCheck } from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { PricingGrid } from "@/components/worknexa/pricing-card";
import { FAQ } from "@/components/worknexa/faq";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { CTAButton } from "@/components/worknexa/cta-button";
import { company } from "@/config/company";
import { site } from "@/config/site";
import { features } from "@/config/features";
import { defaultCurrency } from "@/config/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent WorkNexa subscription plans in GBP. Subscriptions renew automatically until cancelled. Enterprise pricing available on request.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `Pricing · ${company.brand}`,
    description:
      "Starter, Professional, Business and Enterprise plans — priced in GBP.",
    url: `${site.url}/pricing`,
  },
};

const disclosures = [
  {
    icon: <BadgePoundSterling className="size-4" />,
    text: "Prices are shown in GBP (£).",
  },
  {
    icon: <Receipt className="size-4" />,
    text: "Subscriptions are billed according to the selected billing period.",
  },
  {
    icon: <ShieldCheck className="size-4" />,
    text: "Applicable taxes may be calculated where required by jurisdiction.",
  },
  {
    icon: <RefreshCcw className="size-4" />,
    text: "Subscriptions renew automatically unless cancelled.",
  },
  {
    icon: <RefreshCcw className="size-4" />,
    text: "Customers can cancel according to the cancellation policy set out in our Refund & Cancellation terms.",
  },
  {
    icon: <ShieldCheck className="size-4" />,
    text: "Plan functionality depends on the current product configuration and the availability status of each capability.",
  },
];

const faqItems = [
  {
    q: "How is billing handled?",
    a: "Subscriptions are billed recurring on the cycle selected at checkout. When Stripe is enabled, payments are processed securely through Stripe.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Yes. Subscriptions can be cancelled and remain accessible until the end of the current billing period. See our Refund & Cancellation policy for details.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Free trials are not currently offered. If this changes, details will be published on this page.",
  },
  {
    q: "Are taxes included?",
    a: "Prices are shown exclusive of applicable taxes where required by jurisdiction.",
  },
];

export default function PricingPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Pricing"
        title="Transparent subscription plans"
        description={`Pricing shown in ${defaultCurrency}. Subscriptions renew automatically until cancelled.`}
      />

      {/* Pricing grid */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Plans"
          title="Choose the plan that fits your operations"
          description="Plans range from individual professionals to larger organisations. Enterprise pricing is available on request."
        />
        <div className="mt-12">
          <PricingGrid />
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground">
          {features.stripe.enabled
            ? "Online checkout is processed securely through Stripe. Plan functionality depends on the current product configuration."
            : "Online checkout will be available once billing is enabled. In the meantime, please contact sales to discuss plans."}
        </p>
      </section>

      {/* Pricing disclosure */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-16 lg:py-24">
          <SectionHeader
            eyebrow="Pricing disclosure"
            title="How pricing and billing work"
            description="We aim to be transparent about how subscriptions are priced and billed. The points below apply to every WorkNexa plan."
            align="left"
          />
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {disclosures.map((d) => (
              <li
                key={d.text}
                className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-4"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card/40 text-primary">
                  {d.icon}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {d.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Need help choosing */}
      <section className="wn-container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Need help choosing?"
              title="Talk to our team about the right plan"
              description="If you are unsure which plan fits your operations, or you need a tailored arrangement for a larger organisation, our team can help."
              align="left"
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/contact" icon>
                Contact Sales
              </CTAButton>
              <CTAButton href="/support" variant="outline">
                Visit Support
              </CTAButton>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card/40 wn-glass p-6">
            <h3 className="text-base font-semibold text-foreground">
              Plan comparison at a glance
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">Starter</strong> —
                  individual professionals and small teams needing core workflow
                  management.
                </span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">Professional</strong> —
                  growing businesses that need advanced workflows, automation
                  and analytics.
                </span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">Business</strong> —
                  business teams requiring team functionality and premium
                  integrations.
                </span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">Enterprise</strong> —
                  larger organisations with tailored requirements, custom
                  integrations and dedicated onboarding.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FAQ items={faqItems} />

      <CTABanner />
    </PageShell>
  );
}
