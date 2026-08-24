import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Mail, ArrowRight, LifeBuoy } from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { CTAButton } from "@/components/worknexa/cta-button";

export const metadata: Metadata = {
  title: "Checkout Complete",
  description: "Your checkout with WorkNexa has been completed.",
  alternates: { canonical: "/checkout/success" },
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Checkout"
        title="You're all set"
        description="Stripe has returned you to WorkNexa. Thanks for subscribing."
      />

      <section className="wn-container py-16 lg:py-24">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
          </div>

          <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
            Stripe returned you to WorkNexa
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            We&apos;ve received your return from Stripe&apos;s checkout. A receipt and any next
            steps will normally be sent to the email address you used at checkout. Please check your
            inbox, including your spam or junk folder, for confirmation.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CTAButton href="/support" icon>
              <LifeBuoy className="size-4" />
              Visit Support
            </CTAButton>
            <CTAButton href="/contact" variant="outline" icon>
              <Mail className="size-4" />
              Contact us
            </CTAButton>
          </div>

          <p className="mt-10 text-sm text-muted-foreground">
            Need to check the status of an order? Our{" "}
            <Link href="/support" className="text-primary hover:underline">
              support team
            </Link>{" "}
            can help.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
