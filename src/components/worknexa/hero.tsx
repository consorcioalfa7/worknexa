import { CTAButton } from "./cta-button";
import { WorkflowDiagram } from "./workflow-diagram";
import { company } from "@/config/company";
import { navActions } from "@/config/navigation";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-background" />
      <div className="absolute inset-0 -z-10 wn-grid-bg opacity-50" />
      <div className="absolute inset-x-0 -top-32 -z-10 h-[480px] wn-spotlight" />
      <div className="absolute -left-32 top-1/3 -z-10 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
      <div className="absolute -right-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="wn-container relative pb-16 pt-16 sm:pt-20 lg:pb-24 lg:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground wn-fade-up">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            UK B2B Software · Business Automation
          </div>

          {/* Headline */}
          <h1
            className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05] wn-fade-up"
            style={{ animationDelay: "60ms" }}
          >
            {company.headlinePrimary}
            <br />
            <span className="wn-gradient-text">{company.headlineSecondary}</span>
          </h1>

          {/* Subheadline */}
          <p
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl wn-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            WorkNexa builds business automation software that helps teams
            organise workflows, automate repetitive processes and operate more
            efficiently.
          </p>

          {/* CTAs */}
          <div
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row wn-fade-up"
            style={{ animationDelay: "180ms" }}
          >
            <CTAButton href={navActions.primary.href} size="lg" icon>
              Explore Plans
            </CTAButton>
            <CTAButton href="/solutions" variant="outline" size="lg">
              Explore Solutions
            </CTAButton>
            <a
              href="/contact"
              className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Contact Sales
            </a>
          </div>
        </div>

        {/* Workflow visual */}
        <div
          className="mx-auto mt-12 max-w-6xl wn-fade-up"
          style={{ animationDelay: "260ms" }}
        >
          <WorkflowDiagram />
        </div>
      </div>
    </section>
  );
}
