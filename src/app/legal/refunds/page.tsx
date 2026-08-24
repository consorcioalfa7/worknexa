import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";
import { features } from "@/config/features";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `How ${company.legalName} handles subscription billing, cancellations and refund requests.`,
  alternates: { canonical: "/legal/refunds" },
};

const doc: LegalDoc = {
  slug: "refunds",
  title: "Refund & Cancellation Policy",
  lastUpdated: "1 January 2026",
  summary:
    "This policy explains how WorkNexa subscription billing works, how to cancel a subscription, what happens to access after cancellation, and how to request a refund.",
};

export default function RefundsPage() {
  const supportEmail = site.emails.support;
  const customerPortalEnabled = features.customerPortal.enabled;

  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Overview</h2>
        <p>
          This Refund &amp; Cancellation Policy forms part of our{" "}
          <Link href="/legal/terms" className="text-primary hover:underline">
            Terms of Service
          </Link>{" "}
          and applies to all paid subscriptions to the WorkNexa software. It explains how we handle
          subscription billing, automatic renewal, cancellation, access after cancellation, and
          refund requests.
        </p>
        <p>
          We want customers to be clear about what they are paying for and how to manage their
          subscription. If anything in this Policy is unclear, please contact us before subscribing.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. Subscription billing</h2>
        <p>
          Paid plans are billed in advance according to the plan and billing cycle you select at
          checkout. Subscription fees are stated in pounds sterling (GBP) unless otherwise indicated
          at the point of purchase, and exclude any taxes for which you are responsible.
        </p>
        <p>
          Where payments are enabled, billing is processed securely through our payment services
          provider, Stripe. We do not store full card numbers on our systems; payment details are
          handled by Stripe in accordance with its terms and applicable payment regulations.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Automatic renewal</h2>
        <p>
          Paid subscriptions renew automatically at the end of each billing cycle until cancelled.
          For example, a monthly plan will renew each month and an annual plan will renew each year,
          in each case on the same calendar day as the original subscription (or the nearest
          available date).
        </p>
        <p>
          On each renewal, the prevailing fee for your plan will be charged to the payment method
          you have on file. We will provide reasonable notice of any material fee increase before it
          takes effect.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. How to cancel</h2>
        <p>
          You may cancel your subscription at any time before the next renewal date. Cancellation
          stops future renewals from taking place.
        </p>
        {customerPortalEnabled ? (
          <p>
            The fastest way to cancel is through the Stripe customer portal, which you can access
            from your account settings. The portal also lets you view invoices, update your payment
            method and change plans.
          </p>
        ) : (
          <p>
            To cancel your subscription, please contact us using the details in Section 10. We will
            confirm your cancellation in writing and tell you the date from which it takes effect.
            We are continuously improving self-service options and may introduce a customer portal
            in the future.
          </p>
        )}
        <p>
          Cancelling does not require you to give a reason, but feedback is always welcome and helps
          us improve the service.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Access after cancellation</h2>
        <p>
          When you cancel, access to the paid features of your plan continues until the end of the
          billing period you have already paid for. For example, if you cancel a monthly plan
          halfway through the month, you will continue to have access until the end of that month.
        </p>
        <p>
          After the end of the paid billing period, your subscription will not renew, recurring
          billing will stop, and access to paid features will be removed. We may retain limited
          account data in accordance with our{" "}
          <Link href="/legal/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>{" "}
          so that you can resume a subscription if you choose to return.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. Refund requests</h2>
        <p>
          Because access continues until the end of an already-paid billing period, cancelling
          mid-cycle does not automatically generate a refund for the unused portion of that period.
        </p>
        <p>
          If you believe you have been charged in error, or have another billing concern, please
          contact us using the details in Section 10. We will review each request fairly and in good
          faith. Where a refund is due, it will be returned to the original payment method within a
          reasonable period, typically reflecting the processing times of the card scheme and
          Stripe.
        </p>
        {supportEmail && (
          <p>
            For billing enquiries, you can email{" "}
            <a href={`mailto:${supportEmail}`} className="text-primary hover:underline">
              {supportEmail}
            </a>{" "}
            and include the relevant invoice or transaction reference if you have one.
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Failed or declined payments</h2>
        <p>
          If a payment fails on a renewal date, we may retry the payment method or request an
          alternative method. If payment continues to fail, we may suspend access to the paid
          features of the software until the outstanding amount is settled.
        </p>
        <p>
          We will use reasonable efforts to notify you before suspending access so that you have an
          opportunity to update your payment method.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Your statutory rights</h2>
        <p>
          Nothing in this Policy excludes or limits any statutory consumer rights you may have
          under applicable law, including the Consumer Contracts (Information, Cancellation and
          Additional Charges) Regulations 2013 where they apply to you.
        </p>
        <p>
          If you are a business customer contracting in the course of your business, different rules
          may apply to your cancellation rights. We will always act reasonably and in good faith
          when handling cancellation and refund requests.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">9. Changes to this policy</h2>
        <p>
          We may update this Policy from time to time. Where changes materially affect your rights,
          we will provide reasonable notice before the updated Policy takes effect. Continued use of
          the software after the effective date constitutes acceptance of the updated Policy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">10. Contact</h2>
        <p>
          {company.legalName} is registered in {company.registeredIn} under company number{" "}
          {company.companyNumber}. Our registered office is at {company.registeredOffice.line1},{" "}
          {company.registeredOffice.line2}, {company.registeredOffice.city},{" "}
          {company.registeredOffice.postcode}, {company.registeredOffice.country}. You can contact
          us by telephone at{" "}
          <a href={`tel:${company.telephoneHref}`} className="text-primary hover:underline">
            {company.telephoneDisplay}
          </a>{" "}
          or through the{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact page
          </Link>{" "}
          on our website.
        </p>
      </section>
    </LegalLayout>
  );
}
