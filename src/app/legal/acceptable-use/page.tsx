import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description: `The rules that govern acceptable use of the WorkNexa software platform.`,
  alternates: { canonical: "/legal/acceptable-use" },
};

const doc: LegalDoc = {
  slug: "acceptable-use",
  title: "Acceptable Use Policy",
  lastUpdated: "1 January 2026",
  summary:
    "This Acceptable Use Policy sets out the rules that apply when using the WorkNexa software platform. It forms part of our Terms of Service.",
};

export default function AcceptableUsePage() {
  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Overview</h2>
        <p>
          This Acceptable Use Policy (&quot;Policy&quot;) forms part of the{" "}
          <Link href="/legal/terms" className="text-primary hover:underline">
            Terms of Service
          </Link>{" "}
          between {company.legalName} (&quot;WorkNexa&quot;, &quot;we&quot;, &quot;us&quot; or
          &quot;our&quot;) and its customers. It sets out the rules that apply when using the
          WorkNexa software platform (&quot;the Service&quot;).
        </p>
        <p>
          WorkNexa provides business automation software intended for legitimate commercial use. The
          rules in this Policy exist to keep the Service reliable, secure and fair for all customers
          and to protect the wider internet community from abuse.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. General responsibilities</h2>
        <p>
          You are responsible for the activity of users you authorise to access the Service on
          behalf of your organisation, and for any data you submit. You must use the Service in
          compliance with all applicable laws and regulations, and in a manner that respects the
          rights of others.
        </p>
        <p>
          You must use reasonable security measures to protect account credentials and Customer
          Data, and you must not allow access to the Service by individuals who are not authorised
          to use it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Unlawful activities</h2>
        <p>You must not use the Service to engage in, facilitate or encourage any unlawful activity, including but not limited to:</p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Fraud, money laundering or the handling of proceeds of crime.</li>
          <li>Selling, distributing or promoting illegal goods or services.</li>
          <li>Violating export-control, sanctions or anti-bribery laws.</li>
          <li>Infringing the intellectual property or other rights of any third party.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. Unauthorised access</h2>
        <p>
          You must not attempt to gain unauthorised access to the Service, its underlying systems or
          any other customer&apos;s account or data. This includes probing, scanning or testing the
          vulnerability of the Service without our prior written permission.
        </p>
        <p>
          You must not attempt to circumvent authentication, security, rate limiting or other
          controls we put in place, nor access data that you are not authorised to access through
          the normal functionality of the Service.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Malware &amp; malicious automation</h2>
        <p>You must not introduce, or attempt to introduce, malware or other malicious code into the Service, including viruses, trojans, worms, ransomware or spyware.</p>
        <p>
          You must not operate malicious or excessive automated processes against the Service, such
          as credential stuffing, denial-of-service attacks, scraping at volumes or rates that
          degrade the Service, or automated account creation. Reasonable automation through our
          documented APIs is permitted, subject to applicable rate limits.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. Abuse &amp; spam</h2>
        <p>
          You must not use the Service to send unsolicited or abusive communications, including
          spam, phishing messages, chain letters or bulk messaging that the recipients have not
          consented to receive.
        </p>
        <p>
          You must not use the Service to harass, threaten or defame any person, or to incite
          hatred, violence or discrimination on the basis of any protected characteristic.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Privacy violations</h2>
        <p>
          You must not use the Service to collect, store or process personal data in a manner that
          breaches applicable data-protection law, including the UK GDPR and the Data Protection Act
          2018. You are responsible for ensuring you have an appropriate lawful basis and, where
          required, valid consent to process any personal data you submit.
        </p>
        <p>
          You must not submit special category personal data (such as health, biometric or
          criminal-conviction data) unless the Service is expressly configured to handle it and you
          have an appropriate lawful basis for doing so.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Service disruption</h2>
        <p>
          You must not interfere with the proper operation of the Service or attempt to disrupt,
          overload or impair its servers or networks. This includes actions that place undue load on
          infrastructure or attempt to exhaust available resources.
        </p>
        <p>
          You must not use the Service to interfere with any other user&apos;s use of the Service,
          including by accessing or modifying their data without authorisation.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">9. Content restrictions</h2>
        <p>
          You must not submit, store or transmit content that is unlawful, harmful, defamatory,
          obscene or otherwise objectionable. This includes material that depicts child sexual
          abuse, promotes terrorism or incites violence.
        </p>
        <p>
          Where we become aware of such content, we may remove it and report it to the appropriate
          authorities in accordance with applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">10. Enforcement</h2>
        <p>
          We may investigate suspected breaches of this Policy and take action we consider
          appropriate. This may include suspending or terminating access, removing content, or
          reporting the matter to law enforcement or other authorities.
        </p>
        <p>
          Where we suspend access, we will use reasonable efforts to notify the affected customer
          and provide an opportunity to remedy the breach, except where this is not practicable for
          security or legal reasons.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">11. Reporting</h2>
        <p>
          If you become aware of a breach of this Policy, or of any security vulnerability affecting
          the Service, please report it to us promptly through the{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact page
          </Link>{" "}
          on our website or by telephone at{" "}
          <a href={`tel:${company.telephoneHref}`} className="text-primary hover:underline">
            {company.telephoneDisplay}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">12. Changes to this policy</h2>
        <p>
          We may update this Policy from time to time. Where changes materially affect your rights
          or obligations, we will provide reasonable notice before the updated Policy takes effect.
          Continued use of the Service after the effective date constitutes acceptance of the updated
          Policy.
        </p>
      </section>
    </LegalLayout>
  );
}
