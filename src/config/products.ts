/**
 * WorkNexa Ltd — Product configuration
 *
 * Centralised product architecture. Product availability is controlled
 * here so we never falsely advertise unimplemented capabilities.
 */

export type ProductStatus = "available" | "early-access" | "planned";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  capabilities: string[];
  icon: string; // lucide icon name
  accent: string; // tailwind gradient class fragment
}

export const products: Product[] = [
  {
    slug: "workflow",
    name: "WorkNexa Workflow",
    tagline: "Create, organise and automate repeatable business workflows.",
    description:
      "WorkNexa Workflow is the core automation engine of the WorkNexa platform. Build repeatable processes, organise operational tasks and reduce manual work across teams.",
    status: "early-access",
    capabilities: [
      "Workflow organisation",
      "Process automation",
      "Task flows",
      "Repeatable processes",
      "Business operations",
    ],
    icon: "Workflow",
    accent: "from-violet-500/20 via-indigo-500/10 to-transparent",
  },
  {
    slug: "operations",
    name: "WorkNexa Operations",
    tagline: "Centralise operational tasks, processes and business activities.",
    description:
      "WorkNexa Operations brings day-to-day business activity into a single operational workspace — keeping tasks, processes and actions structured in one place.",
    status: "early-access",
    capabilities: [
      "Operational task management",
      "Recurring processes",
      "Business activity tracking",
      "Team coordination",
    ],
    icon: "LayoutGrid",
    accent: "from-sky-500/20 via-cyan-500/10 to-transparent",
  },
  {
    slug: "ai",
    name: "WorkNexa AI",
    tagline: "AI-assisted tools designed to support everyday business productivity.",
    description:
      "WorkNexa AI provides assisted tools that help teams draft, summarise and process information inside their workflows. Outputs are always presented for human review.",
    status: "planned",
    capabilities: [
      "AI-assisted drafting",
      "Workflow suggestions",
      "Information summarisation",
      "Productivity assistance",
    ],
    icon: "Sparkles",
    accent: "from-fuchsia-500/20 via-purple-500/10 to-transparent",
  },
  {
    slug: "integrations",
    name: "WorkNexa Integrations",
    tagline: "Connect business applications and automate the movement of information between workflows.",
    description:
      "WorkNexa Integrations connect business applications and route information between workflows — reducing manual data movement across tools.",
    status: "planned",
    capabilities: [
      "Application connectors",
      "Webhook routing",
      "Data mapping",
      "Workflow triggers",
    ],
    icon: "Plug",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function statusLabel(status: ProductStatus): string {
  switch (status) {
    case "available":
      return "Available";
    case "early-access":
      return "Early Access";
    case "planned":
      return "Planned";
  }
}
