import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";
import { features } from "@/config/features";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Security Statement",
  description: `How ${company.legalName} approaches security across its software, infrastructure and operations.`,
  alternates: { canonical: "/legal/security" },
};

const doc: LegalDoc = {
  slug: "security",
  title: "Security Statement",
  lastUpdated: "1 January 2026",
  summary:
    "This Security Statement describes the principles and practices WorkNexa follows to help keep its software, infrastructure and customer data secure.",
};

export default function SecurityPage() {
  const stripeEnabled = features.stripe.enabled;
  const securityEmail = site.emails.security;

  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Security principles</h2>
        <p>
          {company.legalName} (&quot;WorkNexa&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;)
          designs, builds and operates its software with security in mind. We follow established
          principles such as least-privilege access, defence in depth, secure-by-default
          configuration and data minimisation.
        </p>
        <p>
          Security is an ongoing practice rather than a finished state. We continuously review our
          controls, learn from incidents and feedback, and invest in improvements as the service
          evolves. This statement describes our current approach and is published in good faith; it
          is not a contractual warranty or a representation of certification.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. Payment security</h2>
        {stripeEnabled ? (
          <p>
            Where payments are enabled, subscription billing is processed through our payment
            services provider, Stripe. We do not collect, transmit or store full card numbers or
            other sensitive cardholder data on our own systems. Card data is handled directly by
            Stripe in accordance with its security standards and applicable payment regulations.
          </p>
        ) : (
          <p>
            Payment functionality is not currently enabled on the website. When payments are
            activated, billing will be processed through our payment services provider, Stripe,
            which handles cardholder data directly in accordance with its security standards and
            applicable payment regulations. We will not collect, transmit or store full card numbers
            on our own systems.
          </p>
        )}
        <p>
          We do not claim PCI DSS certification for WorkNexa itself, because we do not store or
          process cardholder data. Where applicable, our payment services provider manages its own
          PCI DSS obligations independently.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Secret management</h2>
        <p>
          Secrets such as API keys, signing keys and database credentials are stored as server-side
          environment variables rather than in source code or client bundles. We restrict access to
          secrets to the systems and personnel that require them, and we rotate credentials when
          appropriate.
        </p>
        <p>
          Sensitive values that must reach the browser are limited to public identifiers (such as a
          publishable payment key) and never include server-side secrets. We use server-side
          rendering and API routes to keep privileged operations off the client.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. Application security</h2>
        <p>
          Our application is built using a modern TypeScript framework with server-side validation
          and a clear separation between trusted server code and the client. We validate inputs on
          the server, apply structured access-control checks, and avoid trusting client-supplied
          data when making security decisions.
        </p>
        <p>
          We use parameterised queries through an ORM to reduce the risk of injection
          vulnerabilities, follow modern guidance on authentication and session handling, and
          restrict cross-origin behaviour through appropriate headers and policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Access control</h2>
        <p>
          Access to production systems and tooling is granted on a least-privilege basis and is
          reviewed regularly. Personnel are granted only the access required for their role, and
          access is revoked when no longer needed.
        </p>
        <p>
          Administrative actions are logged, and access to production environments requires
          additional authentication controls where supported. Where applicable, we separate
          development, staging and production environments to reduce the risk of unintended changes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. Dependency management</h2>
        <p>
          We track third-party dependencies and apply updates to address known vulnerabilities. We
          prefer well-maintained, widely adopted libraries and review new dependencies before
          introducing them into production code.
        </p>
        <p>
          We monitor security advisories for the technologies we use and prioritise remediation
          based on severity, exploitability and the exposure of affected components.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Secure configuration</h2>
        <p>
          We follow secure-by-default configuration practices across our services, including
          enabling HTTPS, using modern TLS versions, setting appropriate security headers and
          restricting unnecessary methods and features. Sensitive endpoints are protected by
          authentication and rate limiting where appropriate.
        </p>
        <p>
          Configuration is managed centrally and consistently across environments, and we avoid
          storing environment-specific secrets in version control.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Error handling &amp; monitoring</h2>
        <p>
          We handle errors in a controlled manner, returning meaningful messages to legitimate users
          without exposing internal details, stack traces or secrets. Operational logs are produced
          with care to avoid recording personal data or sensitive values.
        </p>
        <p>
          We monitor the service for availability and abusive behaviour, and we investigate
          suspicious activity in line with our{" "}
          <Link href="/legal/acceptable-use" className="text-primary hover:underline">
            Acceptable Use Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">9. Privacy &amp; data minimisation</h2>
        <p>
          We collect and process only the personal data we need to operate, support and improve the
          service, as described in our{" "}
          <Link href="/legal/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          . We retain data only for as long as necessary and apply appropriate access controls and
          encryption in transit.
        </p>
        <p>
          We do not claim GDPR certification, &quot;100% GDPR compliance&quot;, or any equivalent
          certification. We work in good faith to meet our obligations under UK data-protection law
          and to act responsibly with the data entrusted to us.
        </p>
      </section>

      {securityEmail && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">10. Responsible disclosure</h2>
          <p>
            We welcome responsible disclosure of potential security vulnerabilities from customers,
            researchers and the public. If you believe you have identified a security issue affecting
            WorkNexa, please report it to us promptly so we can investigate and remediate.
          </p>
          <p>
            We ask that you act in good faith, avoid accessing or modifying data that does not belong
            to you, and give us a reasonable opportunity to respond before disclosing the issue
            publicly. Please send reports to{" "}
            <a href={`mailto:${securityEmail}`} className="text-primary hover:underline">
              {securityEmail}
            </a>{" "}
            and include enough detail for us to reproduce and assess the issue.
          </p>
          <p>
            We acknowledge all credible reports and aim to provide an initial response within a
            reasonable period. We do not currently operate a formal bug bounty programme.
          </p>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">{securityEmail ? "11" : "10"}. No certification claims</h2>
        <p>
          We have not obtained, and do not claim to hold, SOC 2, ISO 27001, PCI DSS, Cyber
          Essentials or any equivalent certification for WorkNexa. We may pursue relevant
          certifications in the future as the business grows, and we will update this statement if
          and when any such certification is achieved.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">{securityEmail ? "12" : "11"}. Changes to this statement</h2>
        <p>
          We may update this Security Statement from time to time to reflect changes in our practices
          or the services we provide. We encourage customers to review it periodically.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">{securityEmail ? "13" : "12"}. Contact</h2>
        <p>
          If you have any questions about security at WorkNexa, please{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact us
          </Link>
          {securityEmail ? (
            <>
              {" "}
              or email{" "}
              <a href={`mailto:${securityEmail}`} className="text-primary hover:underline">
                {securityEmail}
              </a>
            </>
          ) : null}
          . {company.legalName} is registered in {company.registeredIn} under company number{" "}
          {company.companyNumber}.
        </p>
      </section>
    </LegalLayout>
  );
}
