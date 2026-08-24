import Link from "next/link";
import { FileText, Calendar } from "lucide-react";
import { company } from "@/config/company";

export interface LegalDoc {
  slug: string;
  title: string;
  lastUpdated: string;
  summary?: string;
}

export interface LegalNavItem {
  slug: string;
  label: string;
  href: string;
}

export function LegalLayoutShell({
  doc,
  legalNav,
  brand,
  homeHref = "/",
  children,
}: {
  doc: LegalDoc;
  legalNav: LegalNavItem[];
  brand: string;
  homeHref?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="wn-container py-10 lg:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-border bg-card/40 p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <FileText className="size-4" />
              Legal & Trust
            </p>
            <nav className="mt-4 flex flex-col gap-1">
              {legalNav.map((item) => {
                const active = item.slug === doc.slug;
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className={
                      "rounded-md px-3 py-2 text-sm transition-colors " +
                      (active
                        ? "bg-accent/40 font-medium text-foreground"
                        : "text-muted-foreground hover:bg-accent/20 hover:text-foreground")
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <article className="min-w-0 max-w-3xl">
          <header className="border-b border-border pb-6">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {doc.title}
            </h1>
            {doc.summary && (
              <p className="mt-3 text-base text-muted-foreground">{doc.summary}</p>
            )}
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="size-3.5" />
              Last updated: {doc.lastUpdated}
            </p>
          </header>

          <div className="legal-content mt-8 space-y-6 text-[15px] leading-relaxed text-muted-foreground">
            {children}
          </div>

          <footer className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
            <p>
              {doc.title} is published by {company.legalName}, registered in {company.registeredIn} (Company No. {company.companyNumber}).
            </p>
            <p className="mt-2">
              Need clarification?{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Contact us
              </Link>
              .
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
