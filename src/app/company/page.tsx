import type { Metadata } from "next";
import {
  Target,
  Eye,
  Workflow,
  Cloud,
  Cpu,
  Plug,
  Building2,
  Layers,
  Gauge,
  MapPin,
  Globe,
  Code2,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { CompanyDetails } from "@/components/worknexa/company-details";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Company",
  description: company.longDescription,
  alternates: { canonical: "/company" },
};

const whatWeDoCards = [
  {
    icon: <Workflow className="size-5" />,
    title: "B2B SaaS",
    description:
      "Cloud-based software built for businesses and professional users, delivered as a subscription.",
  },
  {
    icon: <Gauge className="size-5" />,
    title: "Workflow automation",
    description:
      "Repeatable processes that reduce manual operational tasks and keep work moving.",
  },
  {
    icon: <Building2 className="size-5" />,
    title: "Business software",
    description:
      "Practical tools that organise operational activity and keep teams aligned.",
  },
  {
    icon: <Layers className="size-5" />,
    title: "Operational productivity",
    description:
      "Software designed to help teams do more with less manual effort.",
  },
  {
    icon: <Cloud className="size-5" />,
    title: "Cloud software",
    description:
      "Hosted in modern cloud infrastructure so teams can access WorkNexa from anywhere.",
  },
  {
    icon: <Cpu className="size-5" />,
    title: "AI-assisted productivity",
    description:
      "Architecture prepared for AI-assisted features where they add genuine operational value.",
  },
  {
    icon: <Plug className="size-5" />,
    title: "Integrations",
    description:
      "Designed to connect information across business applications used day to day.",
  },
  {
    icon: <Code2 className="size-5" />,
    title: "Developer platform",
    description:
      "Architecture prepared for an API and webhook foundation as the product matures.",
  },
];

const sicCodes = [
  {
    code: company.primarySic.code,
    description: company.primarySic.description,
    primary: true,
  },
  ...company.additionalSic.map((sic) => ({ ...sic, primary: false })),
];

export default function CompanyPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Company"
        title="Software Built for Better Business Operations"
        description={company.longDescription}
      />

      {/* Mission / Vision */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Mission & Vision"
          title="Why WorkNexa exists"
          description="The purpose behind the software we build, and the direction we are working towards."
        />
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <FeatureCard
            icon={<Target className="size-5" />}
            title="Mission"
            description={company.mission}
          />
          <FeatureCard
            icon={<Eye className="size-5" />}
            title="Vision"
            description={company.vision}
          />
        </div>
      </section>

      {/* Company details */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="Company identity"
            title="Registered company information"
            description="Verifiable statutory details for WorkNexa Ltd, registered in England & Wales."
          />
          <div className="mx-auto mt-10 max-w-4xl">
            <CompanyDetails />
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="What we do"
          title="Business automation software"
          description={company.description}
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whatWeDoCards.map((card) => (
            <FeatureCard
              key={card.title}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </section>

      {/* Business positioning / SIC codes */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="Business positioning"
            title="What WorkNexa is classified as"
            description="WorkNexa Ltd is positioned as business automation software. The SIC codes below describe our registered activities."
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Registered SIC codes</CardTitle>
                <CardDescription>
                  Standard Industrial Classification (SIC) codes recorded at
                  Companies House.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-border">
                  {sicCodes.map((sic) => (
                    <li
                      key={sic.code}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                    >
                      <div className="flex w-24 shrink-0 items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-primary">
                          {sic.code}
                        </span>
                      </div>
                      <div className="flex-1 text-sm text-foreground">
                        {sic.description}
                      </div>
                      {sic.primary && (
                        <span className="inline-flex w-fit items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-primary">
                          Primary
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Markets"
          title="Where WorkNexa operates"
          description={`Primary market: ${company.primaryMarket}. WorkNexa is built for businesses that need dependable operational software, with potential to serve European and international customers where supported.`}
        />
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          {company.markets.map((market, i) => (
            <Card key={market} className="bg-card/40">
              <CardContent className="flex items-start gap-3 p-5">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                  {i === 0 ? (
                    <MapPin className="size-4" />
                  ) : (
                    <Globe className="size-4" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {market}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {i === 0
                      ? "Primary market"
                      : "Supported where delivery and regulatory alignment allow."}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <CTABanner
        primary={{ label: "Contact Sales", href: "/contact" }}
        secondary={{ label: "View Pricing", href: "/pricing" }}
      />
    </PageShell>
  );
}
