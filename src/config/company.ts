/**
 * WorkNexa Ltd — Company configuration
 *
 * Single source of truth for legal company information.
 * Consumed by footer, legal pages, structured data, contact pages.
 */

export const company = {
  legalName: "WorkNexa Ltd",
  brand: "WorkNexa",
  companyNumber: "17416565",
  registeredIn: "England & Wales",

  registeredOffice: {
    line1: "71–75 Shelton Street",
    line2: "Covent Garden",
    city: "London",
    postcode: "WC2H 9JQ",
    country: "United Kingdom",
  },

  telephone: "+44 7451 245014",
  telephoneDisplay: "+44 7451 245014",
  telephoneHref: "+447451245014",

  // SIC codes
  primarySic: {
    code: "62012",
    description: "Business and domestic software development",
  },
  additionalSic: [
    { code: "62090", description: "Other information technology service activities" },
    { code: "63110", description: "Data processing, hosting and related activities" },
    { code: "63120", description: "Web portals" },
  ],

  // Business positioning
  positioning: "Business Automation Software",
  description:
    "WorkNexa Ltd is a UK-based B2B software company developing cloud-based SaaS applications and workflow automation tools. WorkNexa helps businesses organise operational processes, automate repetitive tasks and improve productivity through modern software.",
  shortDescription:
    "Business automation software designed to simplify workflows and improve productivity.",
  longDescription:
    "WorkNexa Ltd is a UK-based B2B software company developing cloud-based SaaS applications and workflow automation tools for businesses and professional users.",

  mission:
    "Help businesses automate repetitive work and operate more efficiently through accessible software.",
  vision:
    "Make business automation simpler, more intelligent and accessible to growing companies.",

  // Primary brand messages
  headlinePrimary: "Automate Work.",
  headlineSecondary: "Scale Faster.",
  tagline: "Intelligent workflow automation for modern businesses.",

  // Markets
  primaryMarket: "United Kingdom",
  markets: ["United Kingdom", "European customers", "International business customers where supported"],

  copyright: `© ${new Date().getFullYear()} WorkNexa Ltd. All rights reserved.`,

  // Optional contact emails (read from env at runtime in site.ts)
  // They are NOT hardcoded here to avoid leaking fake addresses.
} as const;

export type Company = typeof company;
