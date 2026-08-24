import { CTAButton } from "./cta-button";

export function CTABanner({
  title = "Ready to automate work and scale faster?",
  description = "Explore WorkNexa plans or talk to our team about how business automation can fit your operations.",
  primary = { label: "Explore Plans", href: "/pricing" },
  secondary = { label: "Contact Sales", href: "/contact" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="wn-container py-16 lg:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-violet-600/15 via-indigo-500/10 to-cyan-500/10 p-8 text-center sm:p-12 lg:p-16">
          <div className="absolute inset-0 wn-grid-bg opacity-30" />
          <div className="absolute -top-24 left-1/2 h-64 w-[640px] -translate-x-1/2 wn-spotlight" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CTAButton href={primary.href} size="lg" icon>
                {primary.label}
              </CTAButton>
              <CTAButton href={secondary.href} variant="outline" size="lg">
                {secondary.label}
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
