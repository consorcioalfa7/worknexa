import Link from "next/link";
import {
  Workflow,
  ListChecks,
  Plug,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  GitBranch,
  Clock,
  BarChart3,
} from "lucide-react";
import { PageShell } from "@/components/worknexa/page-shell";
import { Hero } from "@/components/worknexa/hero";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { ProductGrid } from "@/components/worknexa/product-card";
import { PricingGrid } from "@/components/worknexa/pricing-card";
import { TrustSection } from "@/components/worknexa/trust-section";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { CTAButton } from "@/components/worknexa/cta-button";
import { company } from "@/config/company";

const workflowSteps = [
  "Customer enquiry received",
  "Create workflow item",
  "Assign operational task",
  "Process information",
  "Generate follow-up",
  "Notify team",
  "Record activity",
];

const valueCards = [
  {
    icon: <Workflow className="size-5" />,
    title: "Automate repetitive work",
    description: "Build repeatable processes that reduce manual operational tasks.",
  },
  {
    icon: <ListChecks className="size-5" />,
    title: "Organise business workflows",
    description: "Keep processes, tasks and actions structured in one place.",
  },
  {
    icon: <Plug className="size-5" />,
    title: "Connect business tools",
    description: "Prepare workflows that connect information across business applications.",
  },
  {
    icon: <Sparkles className="size-5" />,
    title: "Work more intelligently",
    description: "Use AI-assisted functionality where available to support everyday operational work.",
  },
];

const solutions = [
  { icon: <Workflow className="size-5" />, title: "Workflow Automation", description: "Automate structured, repeatable business processes." },
  { icon: <GitBranch className="size-5" />, title: "Business Operations", description: "Organise operational tasks and recurring processes." },
  { icon: <Zap className="size-5" />, title: "Productivity", description: "Reduce repetitive administration and help teams focus on higher-value work." },
  { icon: <Sparkles className="size-5" />, title: "AI-Assisted Workflows", description: "Use configured AI functionality to assist with business processes." },
  { icon: <Plug className="size-5" />, title: "Integrations", description: "Connect tools and reduce manual movement of information." },
  { icon: <BarChart3 className="size-5" />, title: "Operational Visibility", description: "Understand workflow activity and process status where supported." },
];

export default function HomePage() {
  return (
    <PageShell>
      <Hero />

      {/* Value proposition */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Why WorkNexa"
          title="One system. Less repetitive work."
          description="WorkNexa brings workflows, automation and operational coordination together in one B2B software platform."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueCards.map((c) => (
            <FeatureCard key={c.title} {...c} />
          ))}
        </div>
      </section>

      {/* Workflow example */}
      <section className="relative overflow-hidden border-y border-border bg-card/30">
        <div className="absolute inset-0 wn-grid-bg opacity-30" />
        <div className="wn-container relative py-16 lg:py-24">
          <SectionHeader
            eyebrow="Illustrative workflow"
            title="From trigger to action"
            description="A typical WorkNexa workflow moves information from trigger through process to outcome — keeping every step visible."
          />

          <ol className="mx-auto mt-12 max-w-4xl">
            {workflowSteps.map((step, i) => (
              <li
                key={step}
                className="relative flex items-start gap-4 pb-6 last:pb-0"
              >
                {/* Vertical line */}
                {i < workflowSteps.length - 1 && (
                  <span className="absolute left-[18px] top-10 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-primary/40 to-border" />
                )}
                <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <div className="flex-1 pt-1.5">
                  <p className="text-base font-medium text-foreground">{step}</p>
                </div>
                <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                  <Clock className="size-3.5" />
                  Step
                </span>
              </li>
            ))}
          </ol>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground">
            Illustrative workflow example. Not every shown integration is currently live.
          </p>
        </div>
      </section>

      {/* Products preview */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Products"
          title="A focused platform for business automation"
          description="WorkNexa products are designed to work together — workflow, operations, AI assistance and integrations."
          action={{ label: "View all products", href: "/products" }}
        />
        <div className="mt-12">
          <ProductGrid />
        </div>
      </section>

      {/* Solutions preview */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-16 lg:py-24">
          <SectionHeader
            eyebrow="Solutions"
            title="Built for the way modern businesses operate"
            description="WorkNexa supports six core solution areas across workflow automation, operations and productivity."
            action={{ label: "Explore solutions", href: "/solutions" }}
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <FeatureCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Pricing"
          title="Transparent plans in GBP"
          description="Subscription plans designed for individuals, growing teams and business operations."
          action={{ label: "See full pricing", href: "/pricing" }}
        />
        <div className="mt-12">
          <PricingGrid />
        </div>
      </section>

      <TrustSection />

      {/* Security & trust teaser */}
      <section className="wn-container py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/40 wn-glass p-8">
            <ShieldCheck className="size-8 text-primary" />
            <h3 className="mt-4 text-xl font-semibold text-foreground">
              Security-focused development
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              WorkNexa is built with server-side validation, secure secret
              management and controlled error handling. Where payments are
              enabled, billing is processed securely through Stripe.
            </p>
            <Link
              href="/security"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
            >
              Read the security statement
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-card/40 wn-glass p-8">
            <Sparkles className="size-8 text-primary" />
            <h3 className="mt-4 text-xl font-semibold text-foreground">
              {company.legalName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {company.description}
            </p>
            <Link
              href="/company"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
            >
              About the company
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </PageShell>
  );
}
