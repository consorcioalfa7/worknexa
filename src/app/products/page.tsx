import type { Metadata } from "next";
import {
  Workflow,
  LayoutGrid,
  Sparkles,
  Plug,
  ShieldCheck,
  Layers,
  CircleDot,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { ProductGrid } from "@/components/worknexa/product-card";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { StatusBadge } from "@/components/worknexa/status-badge";
import { company } from "@/config/company";
import { site } from "@/config/site";
import { products, statusLabel } from "@/config/products";
import { pricingPlans } from "@/config/pricing";

export const metadata: Metadata = {
  title: "Products",
  description:
    "WorkNexa software for business automation — Workflow, Operations, AI assistance and Integrations, with transparent availability statuses.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: `Products · ${company.brand}`,
    description:
      "Workflow, Operations, AI assistance and Integrations — the WorkNexa product architecture.",
    url: `${site.url}/products`,
  },
};

const architectureAreas = [
  {
    icon: <Workflow className="size-5" />,
    title: "Workflow",
    description:
      "The core automation engine. Build repeatable processes, organise tasks and reduce manual work across teams.",
  },
  {
    icon: <LayoutGrid className="size-5" />,
    title: "Operations",
    description:
      "Centralise day-to-day operational activity — recurring processes, business actions and team coordination in one workspace.",
  },
  {
    icon: <Sparkles className="size-5" />,
    title: "AI assistance",
    description:
      "AI-assisted drafting, summarisation and workflow suggestions. Outputs are always presented for human review before action.",
  },
  {
    icon: <Plug className="size-5" />,
    title: "Integrations",
    description:
      "Connectors, webhooks and APIs that route information between business applications and WorkNexa workflows.",
  },
];

const availabilityTiers = [
  {
    tone: "available" as const,
    title: "Available",
    description:
      "The capability is implemented and live for production use. Customers can rely on it for daily operations.",
  },
  {
    tone: "early-access" as const,
    title: "Early Access",
    description:
      "The capability is implemented and being validated with early users. Functionality may evolve as we gather feedback.",
  },
  {
    tone: "planned" as const,
    title: "Planned",
    description:
      "The capability is part of the product roadmap and architecture, but is not yet available for live use. We do not accept payment for planned capabilities.",
  },
];

function workflowJsonLd() {
  const workflow = products.find((p) => p.slug === "workflow");
  if (!workflow) return null;
  const starter = pricingPlans.find((p) => p.slug === "starter");
  const price = starter?.price.GBP ?? null;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: workflow.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: workflow.description,
    url: `${site.url}/products`,
    publisher: {
      "@type": "Organization",
      name: company.legalName,
      url: site.url,
    },
    ...(price !== null
      ? {
          offers: {
            "@type": "Offer",
            price: String(price),
            priceCurrency: "GBP",
            availability: "https://schema.org/InStock",
            url: `${site.url}/pricing`,
          },
        }
      : {}),
  };
}

export default function ProductsPage() {
  const jsonLd = workflowJsonLd();
  return (
    <PageShell>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <PageHeader
        eyebrow="Products"
        title="Software for business automation"
        description="WorkNexa brings workflow automation, operational coordination, AI assistance and integrations together in a single B2B software platform — with transparent availability for every product area."
      />

      {/* Product catalogue */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Catalogue"
          title="Four product areas, one platform"
          description="Every WorkNexa product is designed to work alongside the others. Availability is shown on each card so you know exactly what is live today."
        />
        <div className="mt-12">
          <ProductGrid />
        </div>
      </section>

      {/* Product architecture */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-16 lg:py-24">
          <SectionHeader
            eyebrow="Architecture"
            title="A connected product architecture"
            description="WorkNexa is built around four complementary areas. Workflow handles repeatable processes; Operations centralises day-to-day activity; AI assistance supports productivity; Integrations connect external tools."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {architectureAreas.map((area) => (
              <FeatureCard
                key={area.title}
                icon={area.icon}
                title={area.title}
                description={area.description}
              />
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-background/40 p-6">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-gradient-to-br from-violet-500/20 to-indigo-500/10 text-primary">
                <Layers className="size-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  How the products fit together
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Workflows define the repeatable processes that drive a
                  business. Operations brings those processes into a shared
                  workspace where teams act on them. AI assistance helps draft
                  and summarise information inside workflows, with every output
                  presented for human review. Integrations connect external
                  business applications so information flows between tools
                  without manual re-entry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product availability */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Availability"
          title="A truthful status model"
          description="WorkNexa uses three clear statuses so customers always know what they can use today — and what is still on the roadmap. We never accept payment for capabilities that are not implemented."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {availabilityTiers.map((tier) => (
            <div
              key={tier.title}
              className="flex flex-col rounded-2xl border border-border bg-card/40 wn-glass p-6"
            >
              <StatusBadge tone={tier.tone}>{tier.title}</StatusBadge>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {tier.description}
              </p>
            </div>
          ))}
        </div>

        {/* Current catalogue status summary */}
        <div className="mt-10 rounded-2xl border border-border bg-background/40 p-6">
          <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
            <CircleDot className="size-4 text-primary" />
            Current product statuses
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {products.map((p) => (
              <li
                key={p.slug}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card/30 px-4 py-3"
              >
                <span className="text-sm font-medium text-foreground">
                  {p.name}
                </span>
                <StatusBadge
                  tone={
                    p.status === "available"
                      ? "available"
                      : p.status === "early-access"
                      ? "early-access"
                      : "planned"
                  }
                >
                  {statusLabel(p.status)}
                </StatusBadge>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" />
            Availability is configuration-driven. This page reflects the same
            statuses used throughout the application, so what you see here is
            what customers experience.
          </p>
        </div>
      </section>

      <CTABanner />
    </PageShell>
  );
}
