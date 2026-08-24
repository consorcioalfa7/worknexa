import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";
import { features } from "@/config/features";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${company.legalName} uses cookies and similar technologies on its website.`,
  alternates: { canonical: "/legal/cookies" },
};

const doc: LegalDoc = {
  slug: "cookies",
  title: "Cookie Policy",
  lastUpdated: "1 January 2026",
  summary:
    "WorkNexa takes a minimal approach to cookies. This policy explains the limited cookies we use and how you can control them.",
};

export default function CookiesPage() {
  const stripeEnabled = features.stripe.enabled;

  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Overview</h2>
        <p>
          This Cookie Policy explains how {company.legalName} (&quot;WorkNexa&quot;, &quot;we&quot;,
          &quot;us&quot; or &quot;our&quot;) uses cookies and similar technologies on our website.
          It should be read alongside our{" "}
          <Link href="/legal/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          , which explains how we handle personal data more broadly.
        </p>
        <p>
          We take a deliberately minimal approach to cookies. In the first version of our website we
          use only essential cookies required for the site to function, and we do not deploy
          non-essential tracking, advertising or marketing scripts.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. What cookies are</h2>
        <p>
          Cookies are small text files placed on your device by a website when you visit it. They
          allow the website to recognise your device and remember information about your visit, such
          as your preferences or whether you are signed in. Cookies are widely used across the web
          to make sites work more efficiently and to provide information to site owners.
        </p>
        <p>
          Similar technologies, such as local storage, may be used for the same purposes. References
          to &quot;cookies&quot; in this Policy include these similar technologies unless otherwise
          stated.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Essential cookies</h2>
        <p>
          Essential cookies are necessary for the website to function and cannot be switched off in
          our systems. They are typically set in response to actions you take, such as setting
          privacy preferences or logging in.
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="font-medium text-foreground">Session cookies</strong>, used to
            maintain your session as you move between pages and to prevent repeated prompts.
          </li>
          <li>
            <strong className="font-medium text-foreground">Preference cookies</strong>, used to
            remember choices you make, such as theme or accessibility settings, where available.
          </li>
          <li>
            <strong className="font-medium text-foreground">Security cookies</strong>, used to
            support site security, detect abuse and protect against automated misuse.
          </li>
        </ul>
        <p>
          Because these cookies are essential, you cannot opt out of them through the website
          itself. You can still block or delete them using your browser settings, but doing so may
          affect the availability or behaviour of certain features.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. Non-essential cookies</h2>
        <p>
          In the first version of our website we do not deploy non-essential cookies or tracking
          scripts. In particular, we do not use advertising networks, cross-site tracking pixels or
          third-party marketing tags.
        </p>
        <p>
          If we introduce non-essential cookies in the future, such as for analytics or marketing,
          we will only do so with your consent and will provide a clear way to manage or withdraw
          that consent. We will also update this Policy to describe the categories of cookies in use
          and the purposes for which they are used.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Third-party cookies</h2>
        <p>
          Where a third-party service is embedded in or used by our website, that service may set
          its own cookies subject to its own cookie policy.
        </p>
        {stripeEnabled ? (
          <p>
            <strong className="font-medium text-foreground">Stripe</strong> is used to process
            subscription payments. When you use a payment flow powered by Stripe, Stripe may set
            cookies for fraud prevention and security purposes in accordance with its own cookie
            policy. We do not control these cookies; you can manage them through Stripe&apos;s
            preferences or your browser settings.
          </p>
        ) : (
          <p>
            Payment functionality is not currently enabled on the website. When payments are
            enabled, our payment services provider may set its own cookies for fraud prevention and
            security in accordance with its own cookie policy. We will update this Policy to reflect
            that arrangement at the relevant time.
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. Managing cookies</h2>
        <p>
          You can control and delete cookies through your browser settings. Most browsers allow you
          to refuse cookies, accept only certain cookies or delete cookies that have already been
          set. The exact method varies by browser; the &quot;Help&quot; function within your browser
          should provide instructions.
        </p>
        <p>
          Please be aware that disabling cookies may affect the functionality of the website. In
          particular, you may not be able to access features that depend on session or preference
          cookies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Changes to this policy</h2>
        <p>
          We may update this Cookie Policy from time to time, particularly if we introduce new
          categories of cookies or third-party services. Where changes materially affect how cookies
          are used, we will provide notice on the website before the updated Policy takes effect.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Contact</h2>
        <p>
          If you have any questions about this Cookie Policy, please{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact us
          </Link>
          . {company.legalName} is registered in {company.registeredIn} under company number{" "}
          {company.companyNumber}.
        </p>
      </section>
    </LegalLayout>
  );
}
