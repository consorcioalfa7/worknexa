import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms under which ${company.legalName} provides its software services to business customers.`,
  alternates: { canonical: "/legal/terms" },
};

const doc: LegalDoc = {
  slug: "terms",
  title: "Terms of Service",
  lastUpdated: "1 January 2026",
  summary:
    "These Terms of Service govern your use of the WorkNexa software platform and related services provided to business customers.",
};

export default function TermsPage() {
  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Introduction</h2>
        <p>
          These Terms of Service (&quot;Terms&quot;) form a binding agreement between{" "}
          <strong className="font-medium text-foreground">{company.legalName}</strong>, a company
          registered in {company.registeredIn} under company number {company.companyNumber}, with its
          registered office at {company.registeredOffice.line1}, {company.registeredOffice.line2},{" "}
          {company.registeredOffice.city}, {company.registeredOffice.postcode},{" "}
          {company.registeredOffice.country} (&quot;WorkNexa&quot;, &quot;we&quot;, &quot;us&quot; or
          &quot;our&quot;), and the business or other organisation that has created an account or
          otherwise accesses the WorkNexa software (&quot;you&quot;, &quot;Customer&quot;).
        </p>
        <p>
          WorkNexa develops and sells cloud-based software-as-a-service (SaaS) applications and
          workflow automation tools intended for use by businesses and professional users. These
          Terms describe the scope of the software services we provide, the responsibilities of each
          party, and the commercial terms that apply to subscriptions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. About these Terms</h2>
        <p>
          By creating an account, accessing the software, or otherwise using any WorkNexa service,
          you confirm that you accept these Terms and that you have the authority to bind the
          Customer organisation to them. If you do not agree with these Terms, you must not access or
          use the software.
        </p>
        <p>
          These Terms take precedence over any conflicting terms contained in a purchase order,
          email confirmation or other communication, except where we have agreed a separate written
          order form or enterprise agreement that expressly references and amends these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Software services &amp; scope</h2>
        <p>
          WorkNexa provides access to its software platform via a web browser and, where made
          available, related application programming interfaces (APIs), integrations and AI-assisted
          features. The specific features available to you depend on the plan you have subscribed to
          and the configuration of your account.
        </p>
        <p>
          We grant you a non-exclusive, non-transferable, revocable right to access and use the
          software for your internal business purposes during the term of your subscription, subject
          to these Terms and our Acceptable Use Policy.
        </p>
        <p>
          We may update, modify or remove particular features of the software from time to time. We
          will use reasonable efforts to notify customers of material changes that affect the
          features included in a paid plan.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. Accounts &amp; responsibilities</h2>
        <p>
          You must provide accurate and complete information when creating an account and keep that
          information up to date. You are responsible for maintaining the confidentiality of account
          credentials and for all activity that occurs under your account.
        </p>
        <p>
          You are responsible for ensuring that individuals you authorise to use the software on
          behalf of the Customer comply with these Terms, and for any use of customer data you
          submit to the platform. You must not share access credentials outside your organisation
          or resell access to the software unless expressly permitted in writing.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Subscriptions, billing &amp; payment</h2>
        <p>
          Paid plans are billed in advance on a recurring basis according to the billing cycle you
          select at checkout (for example, monthly or annual). Subscription fees are stated in pounds
          sterling (GBP) unless otherwise indicated at the point of purchase, and exclude any taxes
          for which you are responsible.
        </p>
        <p>
          Where payments are enabled, billing is processed through our payment services provider,
          Stripe. By subscribing to a paid plan you authorise us (and Stripe, as our processor) to
          charge the recurring subscription fees to the payment method you have provided until your
          subscription is cancelled in accordance with these Terms.
        </p>
        <p>
          Invoices are typically issued electronically, and payment is taken automatically on the
          renewal date of each billing cycle. If a payment fails, we may retry the payment method or
          request an alternative method; continued failure may result in suspension of access as
          described in these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. Plan changes &amp; renewal</h2>
        <p>
          You may upgrade or downgrade your plan where the option is available in your account or by
          contacting us. Where a plan change takes effect mid-cycle, we will apply a reasonable
          pro-rata adjustment so that you are charged only for the plan you have used.
        </p>
        <p>
          Subscriptions renew automatically at the end of each billing cycle unless cancelled before
          the renewal date. The renewal fee will be the prevailing fee for your plan at the time of
          renewal. We may change our fees prospectively and will provide reasonable notice of any
          fee increase before it takes effect.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Cancellation</h2>
        <p>
          You may cancel your subscription at any time before the next renewal date. Where a
          self-service cancellation option is available in your account, cancellation takes effect
          when you confirm that action. Otherwise, you may cancel by contacting us using the details
          in Section 18.
        </p>
        <p>
          Cancellation stops future renewals but does not automatically refund the unused portion of
          an already-paid billing period. Please see our{" "}
          <Link href="/legal/refunds" className="text-primary hover:underline">
            Refund &amp; Cancellation Policy
          </Link>{" "}
          for details of how cancellation, access after cancellation and refund requests are handled.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Acceptable use</h2>
        <p>
          You agree to use the software only for lawful business purposes and in accordance with
          these Terms and our{" "}
          <Link href="/legal/acceptable-use" className="text-primary hover:underline">
            Acceptable Use Policy
          </Link>
          , which is incorporated into these Terms by reference.
        </p>
        <p>
          You must not misuse the software, attempt to disrupt or reverse-engineer it, or use it to
          process data in a manner that infringes the rights of any third party or breaches
          applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">9. Intellectual property</h2>
        <p>
          WorkNexa retains all right, title and interest in and to the software, including all
          intellectual property rights subsisting in it. No ownership rights in the software are
          transferred to you under these Terms, and you receive only the limited access rights set
          out in Section 3.
        </p>
        <p>
          You retain all right, title and interest in the data you submit to the software
          (&quot;Customer Data&quot;). You grant us a limited licence to use, process and transmit
          Customer Data as necessary to provide and improve the services, in accordance with our{" "}
          <Link href="/legal/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">10. Service availability &amp; support</h2>
        <p>
          We aim to provide a reliable service and to communicate clearly about planned maintenance
          and significant incidents. However, the software is provided on a reasonable-efforts basis
          and we do not warrant that the service will be uninterrupted, error-free or available at
          all times.
        </p>
        <p>
          Where a public status page is available, information about service availability will be
          published there. Support is provided through the channels described on our website and is
          subject to the response times and scope applicable to your plan.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">11. Third-party integrations</h2>
        <p>
          The software may include integrations with third-party services such as payment
          providers, AI model providers and other business applications. Your use of a third-party
          service is subject to that provider&apos;s terms and policies, and we are not responsible
          for the acts or omissions of third-party providers.
        </p>
        <p>
          Some integrations may require you to grant additional permissions to WorkNexa in order to
          function. You should review the permissions requested and the third party&apos;s terms
          before enabling any integration.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">12. AI-assisted functionality</h2>
        <p>
          Where AI-assisted features are enabled on your account, outputs are generated
          automatically and may contain errors, omissions or outdated information. You remain
          responsible for reviewing any AI-generated output before relying on it.
        </p>
        <p>
          AI-assisted features must not be relied upon for regulated professional advice, including
          legal, medical, financial or tax advice. Further detail is set out in our{" "}
          <Link href="/legal/ai-policy" className="text-primary hover:underline">
            AI Usage Policy
          </Link>
          , which forms part of these Terms where AI functionality is enabled.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">13. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, neither party shall be liable for indirect,
          incidental, special or consequential damages, or for loss of profits, revenue, data or
          business, arising out of or in connection with these Terms or the software.
        </p>
        <p>
          Each party&apos;s aggregate liability arising out of or in connection with these Terms
          shall be limited to the amount you have paid to WorkNexa for the software in the twelve
          (12) months preceding the event giving rise to the liability. Nothing in these Terms
          excludes or limits liability that cannot be excluded or limited under applicable law,
          including liability for death or personal injury caused by negligence or for fraud.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">14. Termination</h2>
        <p>
          Either party may terminate this agreement for convenience by cancelling the subscription
          in accordance with Section 7. We may suspend or terminate access immediately if you
          materially breach these Terms, fail to pay amounts due after reasonable notice, or where
          required to comply with applicable law.
        </p>
        <p>
          On termination, your right to access the software ceases and we may delete Customer Data
          after a reasonable period, subject to any retention obligations under applicable law and
          our Privacy Policy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">15. Changes to the service or these Terms</h2>
        <p>
          We may update these Terms from time to time. Where changes materially affect your rights
          or obligations, we will provide reasonable notice before the updated Terms take effect.
          Continued use of the software after the effective date constitutes acceptance of the
          updated Terms.
        </p>
        <p>
          We may also evolve the service over time, including adding, changing or removing
          features. Material changes that reduce the core functionality of a paid plan will be
          communicated in advance.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">16. Communications</h2>
        <p>
          We may communicate with you by email in relation to your account, billing, security and
          service updates. You may opt out of marketing communications at any time using the link in
          the relevant message, but operational communications relating to your account cannot be
          opted out of.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">17. Governing law &amp; disputes</h2>
        <p>
          These Terms and any dispute arising out of or in connection with them are governed by the
          laws of England &amp; Wales. The courts of England &amp; Wales have exclusive jurisdiction
          over any dispute, subject to any mandatory consumer rights you may have in the country
          where you reside.
        </p>
        <p>
          Before commencing formal proceedings, both parties will use reasonable efforts to resolve
          any dispute informally, beginning with written notice to the contact details in Section 18.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">18. Contact</h2>
        <p>
          WorkNexa Ltd is registered in England &amp; Wales under company number{" "}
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
