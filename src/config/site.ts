/**
 * WorkNexa Ltd — Site configuration
 *
 * Centralised site metadata, URLs and runtime-resolved contact emails.
 */

import { company } from "./company";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://worknexa.com";

export const site = {
  name: company.brand,
  legalName: company.legalName,
  url: SITE_URL,
  locale: "en_GB",
  tagline: company.tagline,
  description: company.shortDescription,

  // Optional contact emails — only rendered when configured via env.
  // NEVER hardcode placeholder emails publicly.
  emails: {
    support: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
    sales: process.env.NEXT_PUBLIC_SALES_EMAIL || null,
    legal: process.env.NEXT_PUBLIC_LEGAL_EMAIL || null,
    security: process.env.NEXT_PUBLIC_SECURITY_EMAIL || null,
  },

  // OpenGraph / Twitter handle (only if actually used)
  twitterHandle: null as string | null,

  // Theme
  themeColor: "#0a0a0f",
  themeColorDark: "#0a0a0f",

  // Build / version
  copyright: company.copyright,
} as const;

export type Site = typeof site;
