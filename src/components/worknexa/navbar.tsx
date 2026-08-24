"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./logo";
import { CTAButton } from "./cta-button";
import { primaryNav, secondaryNav, navActions } from "@/config/navigation";
import { company } from "@/config/company";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="wn-container">
        <nav
          className="flex h-16 items-center justify-between gap-4 lg:h-18"
          aria-label="Primary"
        >
          <div className="flex items-center gap-8">
            <Logo />
            <ul className="hidden items-center gap-1 lg:flex">
              {primaryNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={navActions.secondary.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {navActions.secondary.label}
            </Link>
            <CTAButton href={navActions.primary.href} size="sm">
              {navActions.primary.label}
            </CTAButton>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-accent/40 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-0 top-16 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-background/95 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="relative mx-4 mt-2 max-h-[calc(100vh-5rem)] overflow-y-auto rounded-xl border border-border bg-card/95 p-4 shadow-2xl">
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block rounded-md px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-accent/40 text-foreground"
                          : "text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              {secondaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-4 py-3 text-base font-medium text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              <CTAButton href={navActions.primary.href} size="lg" className="w-full">
                {navActions.primary.label}
              </CTAButton>
              <CTAButton href={navActions.secondary.href} variant="outline" size="lg" className="w-full">
                {navActions.secondary.label}
              </CTAButton>
              <a
                href={`tel:${company.telephoneHref}`}
                className="mt-2 inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Phone className="size-4" />
                {company.telephoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
