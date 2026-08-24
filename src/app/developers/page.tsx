import type { Metadata } from "next";
import {
  Code2,
  Webhook,
  KeyRound,
  Boxes,
  BookOpen,
  Info,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { CTABanner } from "@/components/worknexa/cta-banner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { StatusBadge } from "@/components/worknexa/status-badge";

export const metadata: Metadata = {
  title: "Developers",
  description:
    "The WorkNexa Developer Platform: the future technical foundation of WorkNexa — API, webhooks, authentication, SDKs and API reference.",
  alternates: { canonical: "/developers" },
};

const sections = [
  {
    id: "api",
    icon: <Code2 className="size-5" />,
    title: "API",
    badge: "Architecture planned",
    description:
      "A REST-style API is being designed so business workflows can be created, read and updated programmatically. The API is currently in architecture planning — no public production endpoints are available yet.",
  },
  {
    id: "webhooks",
    icon: <Webhook className="size-5" />,
    title: "Webhooks",
    badge: "Architecture planned",
    description:
      "Webhook delivery is part of the planned architecture so external systems can react to events in WorkNexa. Event payloads and signing strategy will be documented when the feature ships.",
  },
  {
    id: "authentication",
    icon: <KeyRound className="size-5" />,
    title: "Authentication",
    badge: "Architecture planned",
    description:
      "API authentication is being designed around scoped API keys and short-lived access tokens. Credentials will be issued through a secure developer dashboard when the platform opens.",
  },
  {
    id: "sdks",
    icon: <Boxes className="size-5" />,
    title: "SDKs",
    badge: "Architecture planned",
    description:
      "First-party SDKs are planned for the most common languages used by business automation teams. The list of supported languages will be confirmed closer to launch.",
  },
  {
    id: "api-reference",
    icon: <BookOpen className="size-5" />,
    title: "API Reference",
    badge: "Architecture planned",
    description:
      "A complete API reference will be published alongside the public API. It will document endpoints, request and response shapes, error codes, rate limits and authentication.",
  },
];

export default function DevelopersPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Developers"
        title="WorkNexa Developer Platform"
        description="The future technical foundation of WorkNexa. The API, webhooks and SDKs are currently in architecture planning — not yet a live production platform."
      />

      {/* Overview cards */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Platform"
          title="What is being planned"
          description="The WorkNexa developer platform is intended to expose business automation capabilities to external systems. Each area below is in architecture planning."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <FeatureCard
              key={section.id}
              icon={section.icon}
              title={section.title}
              description={section.description}
            />
          ))}
        </div>
      </section>

      {/* Detailed sections with anchors */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="In detail"
            title="Architecture-prepared areas"
            description="Each area is part of the planned WorkNexa developer platform. None of these are live production endpoints today."
          />
          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <Card key={section.id} id={section.id} className="scroll-mt-24">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                        {section.icon}
                      </span>
                      {section.title}
                    </CardTitle>
                    <StatusBadge tone="planned">{section.badge}</StatusBadge>
                  </div>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation example */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Documentation example"
          title="What an API request will look like"
          description="An illustrative example of the request shape the API is being designed around."
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-amber-400">
            <Info className="size-4" />
            Documentation example — not a live endpoint
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 text-xs leading-relaxed text-foreground">
            <code>{`POST /api/v1/workflows
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`}</code>
          </pre>
          <p className="mt-4 text-sm text-muted-foreground">
            This example reflects the intended shape of API requests once the
            platform is publicly available. It is provided for documentation
            purposes only.
          </p>
        </div>
      </section>

      {/* Final note */}
      <section className="border-t border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <Card className="border-primary/30">
              <CardContent className="flex items-start gap-4 p-6">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                  <Info className="size-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Availability note
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    The WorkNexa API is currently in architecture planning.
                    Public endpoints and developer credentials will be announced
                    when available.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to be informed when the API ships?"
        description="Tell us about your integration plans and we will keep you posted as the WorkNexa developer platform takes shape."
        primary={{ label: "Contact Sales", href: "/contact" }}
        secondary={{ label: "View Pricing", href: "/pricing" }}
      />
    </PageShell>
  );
}
