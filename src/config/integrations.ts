/**
 * WorkNexa Ltd — Integrations configuration
 *
 * Status is configuration-driven. We only mark something "available"
 * if it is genuinely implemented. Stripe is the only integration
 * marked "available" when the corresponding feature flag is enabled.
 */

import { features } from "./features";

export type IntegrationStatus = "available" | "beta" | "planned";

export interface Integration {
  name: string;
  category: "Communication" | "Productivity" | "CRM" | "Payments" | "Webhooks" | "APIs";
  status: IntegrationStatus;
  description: string;
}

export const integrationCategories = [
  "Communication",
  "Productivity",
  "CRM",
  "Payments",
  "Webhooks",
  "APIs",
] as const;

export const integrations: Integration[] = [
  {
    name: "Stripe",
    category: "Payments",
    status: features.stripe.enabled ? "available" : "planned",
    description: "Subscription billing and checkout handling for WorkNexa plans.",
  },
  {
    name: "Slack",
    category: "Communication",
    status: "planned",
    description: "Send workflow notifications and alerts to Slack channels.",
  },
  {
    name: "Google Workspace",
    category: "Productivity",
    status: "planned",
    description: "Connect documents, calendar and email to WorkNexa workflows.",
  },
  {
    name: "Microsoft 365",
    category: "Productivity",
    status: "planned",
    description: "Integrate Outlook, OneDrive and Teams with WorkNexa processes.",
  },
  {
    name: "CRM platforms",
    category: "CRM",
    status: "planned",
    description: "Synchronise customers and pipeline activity with WorkNexa workflows.",
  },
  {
    name: "Webhooks",
    category: "Webhooks",
    status: "planned",
    description: "Trigger and receive webhook events from external systems.",
  },
  {
    name: "REST API",
    category: "APIs",
    status: "planned",
    description: "Programmatic access to WorkNexa workflow resources.",
  },
];

export function statusLabel(status: IntegrationStatus): string {
  switch (status) {
    case "available":
      return "Available";
    case "beta":
      return "Beta";
    case "planned":
      return "Planned";
  }
}
