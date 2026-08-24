import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Workflow,
  RefreshCw,
  ShieldCheck,
  Phone,
  Mail,
  FileText,
  CreditCard,
  Database,
  ArrowRight,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { CompanyDetails } from "@/components/worknexa/company-details";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { company } from "@/config/company";
import { site } from "@/config/site";
import { features } from "@/config/features";

export const metadata: Metadata = {
  title: "Trust Center",
  description:
    "The WorkNexa Trust Center: company identity, business positioning, legal documents and how we handle payments and data.",
  alternates: { canonical: "/trust" },
};

const trustItems = [
  {
    icon: <Building2 className="size-5" />,
    label: "UK Registered Company",
    description: `WorkNexa Ltd · No. ${company.companyNumber}`,
  },
  {
    icon: <Building2 className="size-5" />,
    label: "B2B Software",
    description: "Built for businesses and professional users.",
  },
  {
    icon: <Workflow className="size-5" />,
    label: "Workflow Automation",
    description: "Process-driven architecture.",
  },
  {
    icon: <RefreshCw className="size-5" />,
    label: "Subscription Software",
    description: "Transparent recurring plans.",
  },
  {
    icon: <ShieldCheck className="size-5" />,
    label: "Security-Focused Development",
    description: "Server-side validation and secret management.",
  },
];

const legalLinks = [
  {
    href: "/legal/privacy",
    label: "Privacy Policy",
    description: "How WorkNexa collects, uses and protects personal data.",
  },
  {
    href: "/legal/terms",
    label: "Terms of Service",
    description: "The terms that apply when you use WorkNexa.",
  },
  {
    href: "/legal/refunds",
    label: "Refund & Cancellation",
    description: "Cancellation and refund terms for subscriptions.",
  },
  {
    href: "/legal/cookies",
    label: "Cookie Policy",
    description: "How WorkNexa uses cookies and similar technologies.",
  },
  {
    href: "/legal/acceptable-use",
    label: "Acceptable Use Policy",
    description: "What is and is not permitted when using WorkNexa.",
  },
  {
    href: "/legal/ai-policy",
    label: "AI Policy",
    description: "How WorkNexa approaches AI-assisted features.",
  },
  {
    href: "/legal/security",
    label: "Security Statement",
    description: "How WorkNexa approaches security-focused development.",
  },
];

export default function TrustPage() {
  const supportEmail = site.emails.support;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Trust Center"
        title="Trust Center"
        description="A central place to verify who WorkNexa is, what we stand for, and how we handle your data and payments."
      />

      {/* Trust items */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Who we are"
          title="What you can rely on"
          description="Factual statements about WorkNexa as a business and as a software provider."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map((item) => (
            <Card key={item.label} className="bg-card/40">
              <CardContent className="flex items-start gap-4 p-6">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-gradient-to-br from-violet-500/20 to-indigo-500/10 text-primary">
                  {item.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Company details */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="Company identity"
            title="Registered company information"
            description="Verifiable statutory details for WorkNexa Ltd."
          />
          <div className="mx-auto mt-10 max-w-4xl">
            <CompanyDetails />
          </div>
        </div>
      </section>

      {/* Legal documents */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Legal & policies"
          title="Legal documents"
          description="All WorkNexa policies and legal documents in one place."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-xl border border-border bg-card/40 p-5 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                  <FileText className="size-4" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {link.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {link.description}
                  </p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Payment & data practices */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="Payment & data"
            title="How we handle payments and data"
            description="A short, factual summary. Full details are in the linked legal documents."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <CreditCard className="size-5" />
                  </span>
                  Payment practices
                </CardTitle>
                <CardDescription>
                  Card data is handled by the payment provider.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {features.stripe.enabled ? (
                  <p>
                    WorkNexa uses Stripe as its payment provider. Card details
                    are sent directly to Stripe and WorkNexa does not receive or
                    store full card numbers.
                  </p>
                ) : (
                  <p>
                    WorkNexa is designed to process payments through a managed
                    payment provider so that full card details stay with the
                    provider. Payment processing is currently disabled until
                    provider credentials are configured.
                  </p>
                )}
                <p>
                  Recurring subscriptions are billed in line with the plan and
                  billing cycle selected at checkout. Cancellation and refund
                  terms are described in the Refund &amp; Cancellation Policy.
                </p>
                <Link
                  href="/legal/refunds"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  Read the Refund &amp; Cancellation Policy
                  <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <Database className="size-5" />
                  </span>
                  Data practices
                </CardTitle>
                <CardDescription>
                  Data minimisation and clear purposes.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  WorkNexa follows a data minimisation principle, aiming to
                  collect and retain only what is needed to deliver the
                  service and meet legal obligations.
                </p>
                <p>
                  Secrets and credentials are kept server-side and never
                  shipped to the browser. The full Security Statement explains
                  how this works in practice.
                </p>
                <Link
                  href="/legal/privacy"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  Read the Privacy Policy
                  <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Contact"
          title="Get in touch"
          description="If you have a trust, security or privacy question, contact us using the details below."
        />
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                <Phone className="size-5" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Telephone
                </p>
                <a
                  href={`tel:${company.telephoneHref}`}
                  className="mt-1 block text-sm font-medium text-primary hover:underline"
                >
                  {company.telephoneDisplay}
                </a>
              </div>
            </CardContent>
          </Card>

          {supportEmail && (
            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                  <Mail className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Support email
                  </p>
                  <a
                    href={`mailto:${supportEmail}`}
                    className="mt-1 block text-sm font-medium text-primary hover:underline break-all"
                  >
                    {supportEmail}
                  </a>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </PageShell>
  );
}
