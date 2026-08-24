import Link from "next/link";
import { Home, Boxes, Tag, Mail } from "lucide-react";
import { PageShell } from "@/components/worknexa/page-shell";
import { CTAButton } from "@/components/worknexa/cta-button";
import { company } from "@/config/company";

const suggestions = [
  { href: "/", label: "Home", description: "Return to the WorkNexa homepage.", icon: Home },
  { href: "/products", label: "Products", description: "Explore the WorkNexa product range.", icon: Boxes },
  { href: "/pricing", label: "Pricing", description: "See subscription plans in GBP.", icon: Tag },
  { href: "/contact", label: "Contact", description: "Reach out to our team.", icon: Mail },
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 wn-grid-bg opacity-30" />
        <div className="absolute inset-x-0 -top-32 -z-10 h-64 wn-spotlight" />

        <div className="wn-container py-20 lg:py-28">
          <div className="mx-auto max-w-2xl">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/40 wn-glass p-8 text-center sm:p-12">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {company.brand}
              </p>

              <p
                className="mt-6 bg-gradient-to-br from-foreground to-foreground/40 bg-clip-text text-7xl font-bold tracking-tight text-transparent sm:text-8xl"
                aria-hidden="true"
              >
                404
              </p>

              <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                We couldn&apos;t find that page
              </h1>

              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                The page you were looking for may have been moved, renamed or removed. Try one of
                the destinations below, or get in touch and we&apos;ll point you in the right
                direction.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <CTAButton href="/" icon>
                  <Home className="size-4" />
                  Back to home
                </CTAButton>
                <CTAButton href="/contact" variant="outline" icon>
                  Contact us
                </CTAButton>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {suggestions.map(({ href, label, description, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group rounded-xl border border-border bg-card/40 p-5 transition-all hover:border-primary/40 hover:bg-accent/20"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">{label}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
