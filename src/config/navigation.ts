/**
 * WorkNexa Ltd — Navigation configuration
 *
 * Single source of truth for navbar + footer links.
 */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const primaryNav: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Integrations", href: "/integrations" },
  { label: "Company", href: "/company" },
];

export const secondaryNav: NavItem[] = [
  { label: "Support", href: "/support" },
];

export const navActions = {
  primary: { label: "Explore Plans", href: "/pricing" },
  secondary: { label: "Contact Sales", href: "/contact" },
};

export const footerNav: NavGroup[] = [
  {
    label: "Product",
    items: [
      { label: "Products", href: "/products" },
      { label: "Solutions", href: "/solutions" },
      { label: "Pricing", href: "/pricing" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "Company", href: "/company" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
      { label: "Security", href: "/security" },
      { label: "Trust Center", href: "/trust" },
    ],
  },
  {
    label: "Developers",
    items: [
      { label: "Developer Portal", href: "/developers" },
      { label: "API", href: "/developers#api" },
      { label: "Webhooks", href: "/developers#webhooks" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    label: "Legal",
    items: [
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Refunds & Cancellation", href: "/legal/refunds" },
      { label: "Cookies", href: "/legal/cookies" },
      { label: "Acceptable Use", href: "/legal/acceptable-use" },
      { label: "AI Policy", href: "/legal/ai-policy" },
      { label: "Security Statement", href: "/legal/security" },
    ],
  },
];
