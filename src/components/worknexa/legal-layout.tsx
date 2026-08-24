import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LegalLayoutShell, type LegalDoc } from "@/lib/legal-content";
import { company } from "@/config/company";

export const legalNav: { slug: string; label: string; href: string }[] = [
  { slug: "terms", label: "Terms of Service", href: "/legal/terms" },
  { slug: "privacy", label: "Privacy Policy", href: "/legal/privacy" },
  { slug: "refunds", label: "Refund & Cancellation", href: "/legal/refunds" },
  { slug: "cookies", label: "Cookie Policy", href: "/legal/cookies" },
  { slug: "acceptable-use", label: "Acceptable Use", href: "/legal/acceptable-use" },
  { slug: "ai-policy", label: "AI Usage Policy", href: "/legal/ai-policy" },
  { slug: "security", label: "Security Statement", href: "/legal/security" },
];

export function LegalLayout({
  doc,
  children,
}: {
  doc: LegalDoc;
  children?: React.ReactNode;
}) {
  return (
    <LegalLayoutShell doc={doc} legalNav={legalNav} brand={company.brand} homeHref="/">
      {children}
    </LegalLayoutShell>
  );
}

export function LegalBreadcrumb({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="wn-container pt-8">
      <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <li>
          <Link href="/" className="hover:text-foreground">Home</Link>
        </li>
        <li><ChevronRight className="size-3.5" /></li>
        <li>
          <Link href="/trust" className="hover:text-foreground">Trust Center</Link>
        </li>
        <li><ChevronRight className="size-3.5" /></li>
        <li className="text-foreground">{title}</li>
      </ol>
    </nav>
  );
}
