import type { Metadata } from "next";
import Link from "next/link";
import { XCircle, Tag, Mail } from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { CTAButton } from "@/components/worknexa/cta-button";

export const metadata: Metadata = {
  title: "Checkout Cancelled",
  description: "Your checkout with WorkNexa was cancelled and no payment was taken.",
  alternates: { canonical: "/checkout/cancel" },
  robots: { index: false, follow: false },
};

export default function CheckoutCancelPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Checkout"
        title="Checkout cancelled"
        description="No payment was taken. You can return to pricing any time."
      />

      <section className="wn-container py-16 lg:py-24">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10">
            <XCircle className="size-8 text-destructive" aria-hidden="true" />
          </div>

          <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
            Your checkout was cancelled
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            You cancelled the checkout before completing payment, so no charge has been made. Your
            card details have not been stored by WorkNexa. You can restart the process at any time
            from our pricing page, or get in touch if you have a question.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CTAButton href="/pricing" icon>
              <Tag className="size-4" />
              Back to pricing
            </CTAButton>
            <CTAButton href="/contact" variant="outline" icon>
              <Mail className="size-4" />
              Contact us
            </CTAButton>
          </div>

          <p className="mt-10 text-sm text-muted-foreground">
            Changed your mind? Take another look at{" "}
            <Link href="/pricing" className="text-primary hover:underline">
              our plans
            </Link>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}
