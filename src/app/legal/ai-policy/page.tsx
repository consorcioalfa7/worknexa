import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/worknexa/legal-layout";
import type { LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";
import { features } from "@/config/features";

export const metadata: Metadata = {
  title: "AI Usage Policy",
  description: `How ${company.legalName} provides AI-assisted features and the responsibilities of users when using them.`,
  alternates: { canonical: "/legal/ai-policy" },
};

const doc: LegalDoc = {
  slug: "ai-policy",
  title: "AI Usage Policy",
  lastUpdated: "1 January 2026",
  summary:
    "This AI Usage Policy explains how WorkNexa provides AI-assisted features and the responsibilities that apply when using them.",
};

export default function AIPolicyPage() {
  const aiEnabled = features.ai.enabled;

  return (
    <LegalLayout doc={doc}>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">1. Overview</h2>
        <p>
          {company.legalName} (&quot;WorkNexa&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;)
          may offer AI-assisted features within the WorkNexa software platform. These features use
          machine-learning models to help with operational tasks such as summarising information,
          drafting text, classifying content and responding to prompts.
        </p>
        {aiEnabled ? (
          <p>
            AI-assisted features are currently enabled on this website. This Policy explains how
            those features work, the limitations that apply, and your responsibilities when using
            them.
          </p>
        ) : (
          <div className="rounded-lg border border-border bg-card/40 p-4">
            <p className="text-foreground">
              <strong className="font-medium">Status:</strong> WorkNexa&apos;s AI-assisted features
              are not currently enabled on this website. This policy will apply when AI
              functionality is activated. The general principles set out below explain how we expect
              AI features to be used and what users should be aware of once they become available.
            </p>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">2. AI-assisted features</h2>
        <p>
          AI-assisted features are designed to support everyday business tasks by generating text,
          summaries, suggestions or classifications based on prompts and inputs you provide. Outputs
          are produced automatically by machine-learning models and may change over time as models
          are updated.
        </p>
        <p>
          AI features are optional. You may continue to use the core WorkNexa platform without using
          any AI-assisted features, and you should not rely on AI output as a substitute for human
          judgement where accuracy is critical.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">3. Outputs may contain errors</h2>
        <p>
          AI-generated outputs may contain errors, omissions or outdated information. Models can
          produce content that appears confident but is factually incorrect, a phenomenon sometimes
          called &quot;hallucination&quot;. Outputs may also reflect biases present in training data.
        </p>
        <p>
          We do not warrant that AI-assisted features will be accurate, complete, reliable or fit for
          any particular purpose. You should always review outputs before relying on them or sharing
          them with others.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">4. User responsibility</h2>
        <p>
          You remain responsible for any use you make of AI-assisted outputs, including decisions
          you take based on them and any content you publish or share. You should apply your own
          professional judgement and, where appropriate, verify outputs against original sources or
          authoritative references.
        </p>
        <p>
          You are responsible for ensuring that any content you submit to AI-assisted features is
          lawful, that you are entitled to submit it, and that doing so does not breach any
          obligation of confidentiality or third-party rights.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">5. Not professional advice</h2>
        <p>
          AI-assisted features are not intended to provide regulated professional advice and must
          not be relied upon as a substitute for advice from a qualified professional. In
          particular, AI outputs are not legal, medical, financial, investment or tax advice.
        </p>
        <p>
          If you require professional advice on a specific matter, you should consult an
          appropriately qualified adviser. WorkNexa does not accept liability for any decisions
          taken in reliance on AI-assisted outputs.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">6. Sensitive information</h2>
        <p>
          You should not submit sensitive personal data or other highly confidential information to
          AI-assisted features unnecessarily. In particular, you should avoid submitting special
          category personal data (such as health, biometric or criminal-conviction data) unless the
          Service is expressly configured to handle it and you have an appropriate lawful basis.
        </p>
        <p>
          Where AI features rely on third-party AI providers, information you submit may be
          transmitted to those providers for processing, as described in our{" "}
          <Link href="/legal/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">7. Third-party AI providers</h2>
        <p>
          AI-assisted features may rely on third-party AI model providers. When enabled, prompts and
          outputs may be transmitted to the configured provider (for example, OpenRouter) in order to
          generate responses.
        </p>
        <p>
          We select providers with care, but we do not control the internal operation of
          third-party models or their retention practices. You should assume that any information
          submitted to AI features may be processed by the relevant provider in accordance with its
          own terms and policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">8. Acceptable use</h2>
        <p>
          Use of AI-assisted features is subject to our{" "}
          <Link href="/legal/acceptable-use" className="text-primary hover:underline">
            Acceptable Use Policy
          </Link>
          . You must not use AI features to generate unlawful, harmful, defamatory or deceptive
          content, or to attempt to extract information about the underlying models, their training
          data or other customers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">9. Changes to this policy</h2>
        <p>
          We may update this Policy from time to time, particularly when AI features are enabled or
          modified. Where changes materially affect your rights, we will provide reasonable notice
          before the updated Policy takes effect.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-foreground">10. Contact</h2>
        <p>
          If you have any questions about this AI Usage Policy, please{" "}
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
