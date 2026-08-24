import type { Metadata } from "next";
import {
  Workflow,
  GitBranch,
  Zap,
  Sparkles,
  Plug,
  BarChart3,
} from "lucide-react";
import { PageShell, PageHeader } from "@/components/worknexa/page-shell";
import { SectionHeader } from "@/components/worknexa/section-header";
import { FeatureCard } from "@/components/worknexa/feature-card";
import { WorkflowDiagram } from "@/components/worknexa/workflow-diagram";
import { CTABanner } from "@/components/worknexa/cta-banner";
import { company } from "@/config/company";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "WorkNexa solutions for workflow automation, business operations, productivity, AI assistance, integrations and operational visibility.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: `Solutions · ${company.brand}`,
    description:
      "Six solution areas built for the way modern businesses operate.",
    url: `${site.url}/solutions`,
  },
};

const solutions = [
  {
    icon: <Workflow className="size-5" />,
    title: "Workflow Automation",
    description:
      "Design, organise and automate repeatable business processes. Workflows move information through clearly defined steps so manual handoffs are reduced.",
  },
  {
    icon: <GitBranch className="size-5" />,
    title: "Business Operations",
    description:
      "Centralise day-to-day operational activity — recurring processes, business actions and team coordination kept structured in a single workspace.",
  },
  {
    icon: <Zap className="size-5" />,
    title: "Productivity",
    description:
      "Reduce repetitive administration and free teams to focus on higher-value work. Standardised processes remove the friction of context switching between tools.",
  },
  {
    icon: <Sparkles className="size-5" />,
    title: "AI-Assisted Workflows",
    description:
      "Where enabled, AI-assisted tools help draft, summarise and process information inside workflows. Every output is presented for human review before action.",
  },
  {
    icon: <Plug className="size-5" />,
    title: "Integrations",
    description:
      "Connect the business applications your teams already use. Integrations and webhooks reduce manual data movement between systems.",
  },
  {
    icon: <BarChart3 className="size-5" />,
    title: "Operational Visibility",
    description:
      "Understand workflow activity and process status where supported. Visibility helps teams prioritise the work that actually moves the business forward.",
  },
];

const solutionOutcomes = [
  {
    title: "Reduce manual work",
    description:
      "Automated routing, task creation and notifications remove repetitive handoffs from everyday operations.",
  },
  {
    title: "Stay organised",
    description:
      "Workflows, tasks and processes are kept in a shared workspace rather than scattered across inboxes and spreadsheets.",
  },
  {
    title: "Improve consistency",
    description:
      "Repeatable processes follow the same steps every time, reducing errors and missed actions.",
  },
];

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Solutions"
        title="Built for the way modern businesses operate"
        description="WorkNexa supports six core solution areas across workflow automation, operations and productivity — designed to fit the way teams already work, not force a new way of working."
      />

      {/* Solution cards */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Solution areas"
          title="Six ways WorkNexa supports your operations"
          description="Each solution area maps to one or more WorkNexa products. Together they cover the everyday operational work that growing businesses need to coordinate."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <FeatureCard
              key={s.title}
              icon={s.icon}
              title={s.title}
              description={s.description}
            />
          ))}
        </div>
      </section>

      {/* Illustrative workflow */}
      <section className="border-y border-border bg-card/30">
        <div className="wn-container py-16 lg:py-24">
          <SectionHeader
            eyebrow="Illustrative workflow"
            title="From trigger to action"
            description="A typical WorkNexa workflow moves information from a trigger, through processing steps, to a final action — keeping every step visible to the team."
          />
          <div className="mt-12">
            <WorkflowDiagram />
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted-foreground">
            Illustrative workflow example shown for communication purposes.
            Not every node, integration or status depicted is currently
            available — see the Products and Integrations pages for live
            availability.
          </p>
        </div>
      </section>

      {/* Outcomes */}
      <section className="wn-container py-16 lg:py-24">
        <SectionHeader
          eyebrow="Why it matters"
          title="The operational outcomes teams rely on"
          description="WorkNexa solutions share a single goal: help businesses spend less time on repetitive coordination and more time on the work that matters."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {solutionOutcomes.map((o) => (
            <div
              key={o.title}
              className="rounded-2xl border border-border bg-card/40 wn-glass p-6"
            >
              <h3 className="text-base font-semibold text-foreground">
                {o.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {o.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </PageShell>
  );
}
