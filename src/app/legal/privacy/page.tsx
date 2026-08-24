import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";
import { features } from "@/config/features";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${company.legalName} collects, uses and protects personal data in delivering its software services.`,
  alternates: { canonical: "/legal/privacy" },
};

const doc: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  lastUpdated: "1 January 2026",
  summary:
    "This Privacy Policy explains how WorkNexa Ltd collects, uses and safeguards personal data when providing its software services to business customers.",
};

export default function PrivacyPage() {
  const securityEmail = site.emails.security;
  const supportEmail = site.emails.support;

  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Introduction &amp; data controller</h2>
        <p>
          {company.legalName} (&quot;WorkNexa&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;)
          is the data controller responsible for the personal data processed in connection with the
          WorkNexa software platform and our website. We are registered in {company.registeredIn}{" "}
          under company number {company.companyNumber}, with our registered office at{" "}
          {company.registeredOffice.line1}, {company.registeredOffice.line2},{" "}
          {company.registeredOffice.city}, {company.registeredOffice.postcode},{" "}
          {company.registeredOffice.country}.
        </p>
        <p>
          This Privacy Policy applies to personal data we process in our capacity as a service
          provider to business customers, and to personal data we process about individuals who
          contact us or visit our website. Where a Customer submits personal data to the software on
          behalf of its own users, the Customer typically acts as a separate controller for that
          data, and this Policy applies to WorkNexa&apos;s processing as a processor on the
          Customer&apos;s behalf.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. Categories of personal data</h2>
        <p>We may process the following categories of personal data:</p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="font-medium text-foreground">Account and contact information</strong>,
            such as name, business email address, telephone number, job title and organisation
            details provided when you create an account or contact us.
          </li>
          <li>
            <strong className="font-medium text-foreground">Transaction metadata</strong>, such as
            the plan subscribed to, billing cycle, invoices and payment status. We do not store full
            card numbers; payment information is handled by our payment services provider.
          </li>
          <li>
            <strong className="font-medium text-foreground">Support communications</strong>,
            including the content of messages, attachments and case history when you contact our
            support team.
          </li>
          <li>
            <strong className="font-medium text-foreground">Technical information</strong>, such as
            IP address, browser type, device identifiers and logs produced by our infrastructure in
            the course of operating and securing the service.
          </li>
          <li>
            <strong className="font-medium text-foreground">Website usage information</strong>,
            collected through minimal server logs and any essential cookies described in our Cookie
            Policy.
          </li>
          {features.ai.enabled && (
            <li>
              <strong className="font-medium text-foreground">AI assistant conversations</strong>,
              meaning the prompts and outputs exchanged when AI-assisted features are used on your
              account.
            </li>
          )}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Purposes &amp; lawful basis</h2>
        <p>We process personal data for the following purposes:</p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Providing, operating and maintaining the software services you subscribe to.</li>
          <li>Account administration, authentication and access control.</li>
          <li>Billing, invoicing and managing subscriptions, including recurring payments.</li>
          <li>Providing technical support and responding to enquiries.</li>
          <li>Detecting, preventing and responding to security incidents, fraud and abuse.</li>
          <li>Complying with legal and regulatory obligations to which we are subject.</li>
          <li>
            Improving the services, including aggregated, pseudonymised analysis that does not
            identify individuals.
          </li>
        </ul>
        <p>
          Our lawful bases typically include performance of a contract with you, compliance with
          legal obligations, our legitimate interests in operating and securing the business, and
          consent where this is required (for example, for certain non-essential cookies).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. UK data-protection obligations</h2>
        <p>
          We are committed to meeting our responsibilities under the UK General Data Protection
          Regulation (UK GDPR) and the Data Protection Act 2018. We do not claim that any
          organisation is &quot;100% GDPR compliant&quot;; instead, we work to maintain appropriate
          technical and organisational measures and to act in accordance with our obligations as a
          controller and processor.
        </p>
        <p>
          When acting as a processor on behalf of a Customer, we process personal data only on the
          Customer&apos;s documented instructions, subject to these Terms and any applicable data
          processing agreement.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Sharing &amp; third-party processors</h2>
        <p>
          We share personal data with carefully selected processors that support our delivery of the
          services. These processors are bound by written agreements requiring confidentiality and
          appropriate security, and may only process personal data on our instructions.
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="font-medium text-foreground">Stripe</strong>, used to process
            subscription payments where payments are enabled. Stripe acts as an independent
            controller of certain cardholder data and is regulated as a payment institution.
          </li>
          {features.ai.enabled && (
            <li>
              <strong className="font-medium text-foreground">OpenRouter</strong> (or another
              configured AI model provider), used to deliver AI-assisted functionality where
              enabled. Prompts and outputs may be transmitted to the provider to generate responses.
            </li>
          )}
          <li>
            <strong className="font-medium text-foreground">Cloud infrastructure providers</strong>{" "}
            that host the WorkNexa application and store Customer Data on our behalf.
          </li>
        </ul>
        <p>
          We do not sell personal data to third parties. We may disclose personal data where
          required to comply with a legal obligation, to protect our rights or the safety of others,
          or in connection with a corporate transaction such as a merger or sale of assets.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. International transfers</h2>
        <p>
          Some of our processors operate outside the United Kingdom. Where personal data is
          transferred to a country that is not subject to an adequacy decision, we put in place
          appropriate safeguards such as the International Data Transfer Agreement (IDTA) or another
          transfer mechanism recognised under UK data-protection law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Retention</h2>
        <p>
          We retain personal data only for as long as necessary to fulfil the purposes for which it
          was collected, including to meet legal, accounting or reporting requirements. Account
          data is generally retained for the duration of the customer relationship and a limited
          period afterwards to allow for reconciliation and dispute resolution.
        </p>
        <p>
          When personal data is no longer needed, we delete it or anonymise it so that it no longer
          identifies individuals, subject to any retention obligations under applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Your rights</h2>
        <p>
          Under UK data-protection law, individuals may have rights including access to their
          personal data, rectification, erasure, restriction of processing, data portability and
          objection to processing. You also have the right to withdraw consent at any time where we
          rely on consent.
        </p>
        <p>
          To exercise any of these rights, please{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact us
          </Link>
          . We will respond in accordance with applicable law. If you are unhappy with how we have
          handled your personal data, you have the right to complain to the UK Information
          Commissioner&apos;s Office (ICO).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">9. Cookies</h2>
        <p>
          We use only minimal, essential cookies on our website. Further detail, including how to
          control cookies, is set out in our{" "}
          <Link href="/legal/cookies" className="text-primary hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">10. Security</h2>
        <p>
          We implement appropriate technical and organisational measures to protect personal data,
          including server-side secret management, secure configuration and controlled access to
          production systems. Further detail is available in our{" "}
          <Link href="/legal/security" className="text-primary hover:underline">
            Security Statement
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">11. Children</h2>
        <p>
          The WorkNexa software is intended for use by businesses and professional users. It is not
          directed at children, and we do not knowingly collect personal data from children. If you
          believe we have collected personal data from a child in error, please contact us so we can
          delete it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">12. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Where changes materially affect how
          we process personal data, we will provide notice through the software or by email before
          the updated Policy takes effect.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">13. Contact</h2>
        <p>
          If you have any questions about this Privacy Policy or our processing of personal data,
          please{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact us
          </Link>
          .{securityEmail ? <> For data-protection enquiries specifically, you can also email <a href={`mailto:${securityEmail}`} className="text-primary hover:underline">{securityEmail}</a>.</> : null}
          {supportEmail ? <> For general support, email <a href={`mailto:${supportEmail}`} className="text-primary hover:underline">{supportEmail}</a>.</> : null}
        </p>
      </section>
    </LegalLayout>
  );
}
