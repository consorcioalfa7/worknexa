import type { Metadata } from "next";
import { Phone, MapPin, Mail, Building2, Clock } from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { ContactForm } from "@/components/worknexa/contact-form";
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
  title: "Contact",
  description:
    "Get in touch with WorkNexa about business automation software, plans, integrations or partnerships.",
  alternates: { canonical: "/contact" },
};

const faqItems = [
  {
    q: "How quickly does WorkNexa respond to enquiries?",
    a: "We aim to respond to most enquiries within one business day. For time-sensitive operational matters, calling us directly is usually the fastest route.",
  },
  {
    q: "What information should I include when contacting sales?",
    a: "A short summary of your business, the operational workflows you are trying to improve, and the size of your team helps us give you a more useful response.",
  },
  {
    q: "Can I request a demo of WorkNexa?",
    a: "Yes. Use the contact form and select an appropriate subject. We will arrange a walkthrough focused on the parts of the product most relevant to your operations.",
  },
  {
    q: "Where is WorkNexa registered?",
    a: `WorkNexa Ltd is a UK company registered in ${company.registeredIn} (company number ${company.companyNumber}). Our registered office is at ${company.registeredOffice.line1}, ${company.registeredOffice.city}, ${company.registeredOffice.postcode}.`,
  },
];

export default function ContactPage() {
  const supportEmail = site.emails.support;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch with WorkNexa"
        description="Tell us about your business and the operational workflows you want to improve. We typically respond within one business day."
      />

      <section className="wn-container py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left: contact form */}
          <div>
            <SectionHeader
              align="left"
              eyebrow="Send a message"
              title="Talk to our team"
              description="Share a few details and we will get back to you with the next step."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          {/* Right: contact info card */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">WorkNexa contact details</CardTitle>
                <CardDescription>
                  Reach us directly using the details below.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <Building2 className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Company
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {company.legalName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Registered in {company.registeredIn} · No.{" "}
                      {company.companyNumber}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <Phone className="size-4" />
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
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Registered office
                    </p>
                    <address className="mt-1 text-sm not-italic text-foreground">
                      {company.registeredOffice.line1}
                      <br />
                      {company.registeredOffice.line2}
                      <br />
                      {company.registeredOffice.city},{" "}
                      {company.registeredOffice.postcode}
                      <br />
                      {company.registeredOffice.country}
                    </address>
                  </div>
                </div>

                {supportEmail && (
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                      <Mail className="size-4" />
                    </span>
                    <div>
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
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 text-primary">
                    <Clock className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Response time
                    </p>
                    <p className="mt-1 text-sm text-foreground">
                      We typically respond within one business day.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stylised map placeholder (no third-party embeds for privacy) */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div
                  className="relative h-48 w-full bg-gradient-to-br from-secondary/60 to-muted"
                  role="img"
                  aria-label="Stylised map showing WorkNexa registered office location in London, United Kingdom"
                >
                  <svg
                    viewBox="0 0 400 200"
                    className="absolute inset-0 h-full w-full text-foreground/20"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    {/* abstract street grid */}
                    <g stroke="currentColor" strokeWidth="1" fill="none">
                      <path d="M0 40 H400" />
                      <path d="M0 80 H400" />
                      <path d="M0 120 H400" />
                      <path d="M0 160 H400" />
                      <path d="M60 0 V200" />
                      <path d="M140 0 V200" />
                      <path d="M220 0 V200" />
                      <path d="M300 0 V200" />
                    </g>
                    {/* abstract river */}
                    <path
                      d="M0 130 C 80 110, 160 150, 240 120 S 360 100, 400 130"
                      stroke="rgb(59 130 246 / 0.35)"
                      strokeWidth="10"
                      fill="none"
                    />
                  </svg>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex flex-col items-center">
                      <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                        <MapPin className="size-5" />
                      </span>
                      <span className="mt-2 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                        {company.registeredOffice.city},{" "}
                        {company.registeredOffice.country}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <FAQ items={faqItems} title="Contact FAQ" />
    </PageShell>
  );
}
