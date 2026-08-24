import type { Metadata } from "next";
import Link from "next/link";
import {
  Rocket,
  CreditCard,
  RefreshCw,
  Wrench,
  UserCog,
  PhoneCall,
  Mail,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { FAQ } from "@/components/worknexa/faq";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { company } from "@/config/company";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Support",
  description:
    "WorkNexa Support Center: getting started, billing, subscriptions, technical support and account help.",
  alternates: { canonical: "/support" },
};

const faqItems = [
  {
    q: "How do I get started with WorkNexa?",
    a: "Start by reviewing the Products and Pricing pages to understand what WorkNexa does and which plan suits your operations. From there, use the contact form to tell us about your business and we will help you take the next step.",
  },
  {
    q: "How is WorkNexa billed?",
    a: "WorkNexa is sold as a recurring subscription. Plans are typically billed monthly or annually depending on what is selected at checkout. You can review current options on the Pricing page.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Yes. Subscriptions can be cancelled so they do not renew at the end of the current billing period. Cancellation terms, including any refund considerations, are described in our Refund & Cancellation Policy on the Legal pages.",
  },
  {
    q: "Do you offer refunds?",
    a: "Refund eligibility depends on the circumstances of the cancellation and the terms agreed at purchase. Full details are set out in the Refund & Cancellation Policy on the Legal pages.",
  },
  {
    q: "How do I report a technical issue?",
    a: "Use the contact form or call us directly. Please include a short description of what you were doing, what you expected to happen, and what actually happened. Screenshots or messages are helpful where available.",
  },
  {
    q: "Where is my data stored?",
    a: "WorkNexa is built on modern cloud infrastructure. Data handling practices are described in the Privacy Policy and Security Statement on the Legal pages.",
  },
  {
    q: "Can I change my plan later?",
    a: "Plan changes are handled through the support team. Use the contact form to describe the change you need and we will help you move to the plan that fits your operations.",
  },
  {
    q: "Is there a customer account portal?",
    a: "A self-service customer portal is part of the WorkNexa roadmap. For now, plan management, billing questions and cancellations are handled directly by our support team.",
  },
];

const sections = [
  {
    icon: <Rocket className="size-5" />,
    title: "Getting Started",
    description:
      "How to take your first steps with WorkNexa and understand how it fits your operations.",
    body: [
      "WorkNexa is built around business workflows. The best place to start is the Products page, which explains what the platform does, and the Pricing page, which sets out the available plans.",
      "If you are evaluating whether WorkNexa fits your business, use the contact form to share a short summary of your operations. Our team can help you map your processes to the platform.",
      "Once you are up and running, the Support Center is here to help with billing, account and technical questions.",
    ],
  },
  {
    icon: <CreditCard className="size-5" />,
    title: "Plans & Billing",
    description:
      "How plans, billing cycles and invoices work across WorkNexa subscriptions.",
    body: [
      "WorkNexa is sold as a subscription with recurring billing. Plans and current pricing are listed on the Pricing page.",
      "Invoices are issued against the plan and billing cycle you selected at checkout. If you have a question about a specific charge, please contact us with the date and amount.",
      "Plan upgrades, downgrades and cycle changes are handled by our support team — use the contact form to request a change.",
    ],
  },
  {
    icon: <RefreshCw className="size-5" />,
    title: "Subscription Management",
    description:
      "How to manage, change or cancel your WorkNexa subscription.",
    body: [
      "Subscriptions can be cancelled so they do not renew at the end of the current billing period. Cancellation terms, including any refund considerations, are described in our Refund & Cancellation Policy.",
      "A self-service customer portal is part of the WorkNexa roadmap. For now, subscription changes are handled directly by our support team.",
      "To cancel or change a subscription, contact us using the details below and include the email address associated with your account.",
    ],
  },
  {
    icon: <Wrench className="size-5" />,
    title: "Technical Support",
    description:
      "Reporting issues, understanding expected behaviour and getting help.",
    body: [
      "If something is not behaving as expected, please include a short description of what you were doing, what you expected and what actually happened.",
      "Where possible, include the URL, the time the issue occurred, and any messages you saw. Screenshots help us reproduce the issue more quickly.",
      "For urgent operational matters, calling us directly is usually the fastest route.",
    ],
  },
  {
    icon: <UserCog className="size-5" />,
    title: "Account Questions",
    description:
      "Access, account details and what to do if you cannot reach your account.",
    body: [
      "Account access is tied to the email address used at sign-up. If you cannot reach your account, contact us from that address where possible.",
      "A self-service account portal is part of the WorkNexa roadmap. Until then, our team can help with account changes directly.",
      "If you believe your account has been accessed without permission, contact us immediately so we can secure it.",
    ],
  },
];

export default function SupportPage() {
  const supportEmail = site.emails.support;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Support"
        title="WorkNexa Support Center"
        description="Practical help for getting started, billing, subscriptions, technical issues and account questions."
      />

      {/* Support sections */}
      <section className="wn-container py-14 lg:py-20">
        <SectionHeader
          eyebrow="How we can help"
          title="Browse support topics"
          description="Choose the area that matches your question. If you cannot find what you need, our team is a message or phone call away."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <FeatureCard
              key={section.title}
              icon={section.icon}
              title={section.title}
              description={section.description}
            />
          ))}

          {/* Contact WorkNexa card with extra detail */}
          <Card className="border-primary/30 bg-card/40">
            <CardContent className="flex h-full flex-col gap-4 p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-gradient-to-br from-violet-500/20 to-indigo-500/10 text-primary">
                <PhoneCall className="size-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Contact WorkNexa
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Speak to our team directly. We typically respond within one
                  business day.
                </p>
              </div>
              <div className="mt-auto space-y-3 border-t border-border pt-4 text-sm">
                <a
                  href={`tel:${company.telephoneHref}`}
                  className="flex items-center gap-2 text-foreground hover:text-primary"
                >
                  <PhoneCall className="size-4 text-primary" />
                  {company.telephoneDisplay}
                </a>
                {supportEmail && (
                  <a
                    href={`mailto:${supportEmail}`}
                    className="flex items-center gap-2 text-foreground hover:text-primary break-all"
                  >
                    <Mail className="size-4 text-primary shrink-0" />
                    {supportEmail}
                  </a>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  Use the contact form
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Detailed cards */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-14 lg:py-20">
          <SectionHeader
            eyebrow="In detail"
            title="More about each support area"
            description="A closer look at what to expect and how to get help in each area."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {sections.map((section) => (
              <Card key={section.title}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                      {section.icon}
                    </span>
                    {section.title}
                  </CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {section.body.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Detailed contact card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <PhoneCall className="size-5" />
                  </span>
                  Contact WorkNexa
                </CardTitle>
                <CardDescription>
                  How to reach our support team.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    The fastest way to reach us is by telephone. For
                    non-urgent enquiries, the contact form is usually the most
                    useful route because it lets you attach context such as your
                    business name and the area you need help with.
                  </p>
                  <div className="space-y-2 border-t border-border pt-4">
                    <a
                      href={`tel:${company.telephoneHref}`}
                      className="flex items-center gap-2 font-medium text-foreground hover:text-primary"
                    >
                      <PhoneCall className="size-4 text-primary" />
                      {company.telephoneDisplay}
                    </a>
                    {supportEmail && (
                      <a
                        href={`mailto:${supportEmail}`}
                        className="flex items-center gap-2 font-medium text-foreground hover:text-primary break-all"
                      >
                        <Mail className="size-4 text-primary shrink-0" />
                        {supportEmail}
                      </a>
                    )}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      Use the contact form
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <FAQ items={faqItems} title="Support FAQ" />

      <CTABanner
        primary={{ label: "Contact Support", href: "/contact" }}
        secondary={{ label: "View Pricing", href: "/pricing" }}
      />
    </PageShell>
  );
}
