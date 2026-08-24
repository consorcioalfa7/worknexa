import type { Metadata } from "next";
import {
  MessageSquare,
  Calendar,
  Users,
  CreditCard,
  Webhook,
  Code2,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { IntegrationGrid } from "@/components/worknexa/integration-card";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { CTAButton } from "@/components/worknexa/cta-button";
import { company } from "@/config/company";
import { site } from "@/config/site";
import { integrations, integrationCategories } from "@/config/integrations";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "WorkNexa integrations across Communication, Productivity, CRM, Payments, Webhooks and APIs — with transparent availability for each connector.",
  alternates: { canonical: "/integrations" },
  openGraph: {
    title: `Integrations · ${company.brand}`,
    description:
      "Connect the tools your business already uses — with honest availability statuses.",
    url: `${site.url}/integrations`,
  },
};

const categoryMeta: Record<
  (typeof integrationCategories)[number],
  { icon: React.ReactNode; description: string }
> = {
  Communication: {
    icon: <MessageSquare className="size-5" />,
    description:
      "Route workflow notifications, alerts and updates to the channels your team uses to communicate.",
  },
  Productivity: {
    icon: <Calendar className="size-5" />,
    description:
      "Connect documents, calendars and email so information flows into WorkNexa workflows without manual re-entry.",
  },
  CRM: {
    icon: <Users className="size-5" />,
    description:
      "Synchronise customers and pipeline activity with WorkNexa workflows to keep operational context in one place.",
  },
  Payments: {
    icon: <CreditCard className="size-5" />,
    description:
      "Handle subscription billing and checkout securely through supported payment providers such as Stripe.",
  },
  Webhooks: {
    icon: <Webhook className="size-5" />,
    description:
      "Trigger workflows from external systems and receive event callbacks when actions complete.",
  },
  APIs: {
    icon: <Code2 className="size-5" />,
    description:
      "Programmatic access to WorkNexa workflow resources for custom integrations and internal tooling.",
  },
};

function categoryCount(category: string) {
  return integrations.filter((i) => i.category === category).length;
}

export default function IntegrationsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Integrations"
        title="Connect the tools your business already uses"
        description="WorkNexa integrations connect business applications and route information between workflows. Each integration shows its current availability so you know exactly what is implemented today."
      />

      {/* All integrations */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Catalogue"
          title="All integrations"
          description="Browse every connector, app and API surface. Use the categories below to jump to a specific area."
        />
        <div className="mt-12">
          <IntegrationGrid />
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-16 lg:py-24">
          <SectionHeader
            eyebrow="Categories"
            title="Six integration categories"
            description="WorkNexa organises integrations into six categories covering the most common business tooling and connectivity needs."
          />
          <nav
            aria-label="Integration categories"
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {integrationCategories.map((cat) => (
              <a
                key={cat}
                href={`#category-${cat.toLowerCase()}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {categoryMeta[cat].icon}
                {cat}
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  {categoryCount(cat)}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {integrationCategories.map((cat) => (
              <section
                key={cat}
                id={`category-${cat.toLowerCase()}`}
                className="scroll-mt-24"
              >
                <FeatureCard
                  icon={categoryMeta[cat].icon}
                  title={cat}
                  description={categoryMeta[cat].description}
                />
                <div className="mt-3">
                  <IntegrationGrid filter={cat} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Built for developers */}
      <section className="wn-container py-16 lg:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card/40 wn-glass p-8 sm:p-12 lg:p-16">
          <div className="absolute inset-0 wn-grid-bg opacity-30" />
          <div className="absolute -top-24 left-1/2 h-64 w-[640px] -translate-x-1/2 wn-spotlight" />
          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Built for developers
              </span>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Programmable access to WorkNexa workflows
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The WorkNexa architecture is designed around webhooks and a
                REST API so developers can trigger workflows, receive event
                callbacks and build custom integrations. Explore the developer
                portal for reference material and integration patterns.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <CTAButton href="/developers" icon>
                  Visit Developer Portal
                </CTAButton>
                <CTAButton href="/contact" variant="outline">
                  Discuss a custom integration
                </CTAButton>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-background/60 p-5 font-mono text-xs leading-relaxed text-muted-foreground">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 uppercase tracking-wider">
                  worknexa · api reference
                </span>
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap break-words">
{`POST /v1/workflow-items
Authorization: Bearer <token>
Content-Type: application/json

{
  "workflow": "customer-onboarding",
  "trigger": "new_lead",
  "payload": { "name": "Acme Ltd" }
}`}
              </pre>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Terminal className="size-3.5" />
                Illustrative request. API availability is shown on the
                catalogue above.
              </p>
              <a
                href="/developers#api"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80"
              >
                Read the API reference
                <ArrowRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        primary={{ label: "Contact Sales", href: "/contact" }}
        secondary={{ label: "View Pricing", href: "/pricing" }}
      />
    </PageShell>
  );
}
