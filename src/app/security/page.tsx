import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Code2,
  EyeOff,
  Bug,
  CreditCard,
  ArrowRight,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { CTAButton } from "@/components/worknexa/cta-button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { features } from "@/config/features";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How WorkNexa approaches security-focused software development, payment security, secret management, application security, privacy and responsible disclosure.",
  alternates: { canonical: "/security" },
};

const principles = [
  {
    icon: <ShieldCheck className="size-5" />,
    title: "Security by design",
    description:
      "WorkNexa uses security-focused software development practices throughout the build and operation of the platform.",
  },
  {
    icon: <Lock className="size-5" />,
    title: "Least privilege",
    description:
      "Access to systems and data is scoped to what is required to perform a given function.",
  },
  {
    icon: <EyeOff className="size-5" />,
    title: "Data minimisation",
    description:
      "We aim to collect and retain only the data needed to deliver the service.",
  },
  {
    icon: <KeyRound className="size-5" />,
    title: "Secrets stay server-side",
    description:
      "API keys, credentials and other secrets are kept on the server and never exposed to the browser.",
  },
];

const applicationSecurity = [
  {
    title: "Server-side validation",
    description:
      "Inputs are validated on the server before being processed. Client-side validation is treated as a usability aid, not a security boundary.",
  },
  {
    title: "Access-control architecture",
    description:
      "Access decisions are made on the server against the authenticated session, not on the basis of what the client interface happens to show.",
  },
  {
    title: "Dependency management",
    description:
      "Dependencies are reviewed and kept up to date to reduce exposure to known vulnerabilities in third-party packages.",
  },
  {
    title: "Secure configuration",
    description:
      "Production configuration is separated from development configuration and managed through environment variables rather than code.",
  },
  {
    title: "Controlled error handling",
    description:
      "Errors are handled in a controlled way that avoids exposing internal detail to end users while preserving useful diagnostic information.",
  },
];

export default function SecurityPage() {
  const securityEmail = site.emails.security;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Security"
        title="Security-focused development"
        description="WorkNexa uses security-focused software development practices across design, build and operation. This page explains how we approach the most important areas."
      />

      {/* Security principles */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Security principles"
          title="How we think about security"
          description="Security decisions are made early, on the server, and on the basis of least privilege."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <FeatureCard
              key={p.title}
              icon={p.icon}
              title={p.title}
              description={p.description}
            />
          ))}
        </div>
      </section>

      {/* Payment security */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="Payment security"
            title="How payments are handled"
            description={
              features.stripe.enabled
                ? "Payments are processed by Stripe. WorkNexa does not receive or store full card details."
                : "WorkNexa is designed to process payments through a managed payment provider. Payment processing is currently disabled until credentials are configured."
            }
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <CreditCard className="size-5" />
                  </span>
                  Payment processing
                </CardTitle>
                <CardDescription>
                  Card data is handled by the payment provider, not by WorkNexa.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {features.stripe.enabled ? (
                    <>
                      <p>
                        WorkNexa uses Stripe as its payment provider. When you
                        make a payment, card details are sent directly to
                        Stripe over a secure connection. WorkNexa receives a
                        token that refers to the transaction without holding
                        the full card number.
                      </p>
                      <p>
                        Because WorkNexa never receives or stores full card
                        details, the most sensitive payment data stays within
                        Stripe&apos;s cardholder data environment.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        WorkNexa is designed to process payments through a
                        managed payment provider so that full card details are
                        handled by the provider rather than by WorkNexa.
                      </p>
                      <p>
                        Payment processing is currently disabled because
                        provider credentials have not yet been configured. No
                        live card data is being processed while payments are
                        disabled.
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Secret management */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Secret management"
          title="How secrets are handled"
          description="Secrets are kept on the server and never shipped to the browser."
        />
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-base">
                <KeyRound className="size-5 text-primary" />
                Environment variables
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              Secrets such as API keys and provider credentials are stored as
              environment variables on the server. They are read at runtime and
              are not committed to source control.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-base">
                <Code2 className="size-5 text-primary" />
                Server-side only
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              Secrets are used in server-side code only. The public, browser-facing
              bundle does not contain API keys or other credentials.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Application security */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="Application security"
            title="How the application is built"
            description="Practical engineering choices that reduce common classes of vulnerability."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {applicationSecurity.map((item) => (
              <Card key={item.title} className="bg-card/40">
                <CardHeader>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="Privacy"
          title="Collecting only what is needed"
          description="WorkNexa aims to minimise the data it collects and retains."
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <Card>
            <CardContent className="space-y-3 p-6 text-sm leading-relaxed text-muted-foreground">
              <p>
                WorkNexa follows a data minimisation principle: we aim to
                collect and retain only the data needed to deliver the service
                and to meet our legal and operational obligations.
              </p>
              <p>
                Full details of what data is collected, why it is used, and the
                rights you have over that data are set out in our Privacy
                Policy on the Legal pages.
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
      </section>

      {/* Responsible disclosure */}
      {securityEmail && (
        <section className="border-t border-border bg-card/30">
          <div className="wn-container py-14 lg:py-20">
            <SectionHeader
              eyebrow="Responsible disclosure"
              title="Reporting a security issue"
              description="If you believe you have found a security issue in WorkNexa, please report it responsibly."
            />
            <div className="mx-auto mt-10 max-w-3xl">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                      <Bug className="size-5" />
                    </span>
                    Security contact
                  </CardTitle>
                  <CardDescription>
                    Report security issues directly to our security mailbox.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Please include a clear description of the issue, the steps
                    needed to reproduce it, and any impact you observed. We ask
                    that you give us reasonable time to investigate and address
                    a reported issue before any public disclosure.
                  </p>
                  <a
                    href={`mailto:${securityEmail}`}
                    className="inline-flex items-center gap-2 font-medium text-primary hover:underline break-all"
                  >
                    <Bug className="size-4" />
                    {securityEmail}
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="wn-container py-14 lg:py-20">
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card/40 p-8 text-center sm:p-12">
          <h2 className="max-w-2xl text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Read the full Security Statement
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            For the complete, formal security statement visit the Trust Center
            or read the Security Statement on the Legal pages.
          </p>
          <div className="mt-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CTAButton href="/legal/security" icon>
              Security Statement
            </CTAButton>
            <CTAButton href="/trust" variant="outline">
              Trust Center
            </CTAButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
