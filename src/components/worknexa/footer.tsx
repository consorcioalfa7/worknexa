import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { Logo } from "./logo";
import { footerNav } from "@/config/navigation";
import { company } from "@/config/company";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="wn-container py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {company.positioning}. {company.shortDescription}
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href={`tel:${company.telephoneHref}`}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="size-4 text-primary" />
                {company.telephoneDisplay}
              </a>
              <p className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {company.registeredOffice.line1}
                  <br />
                  {company.registeredOffice.line2}, {company.registeredOffice.city}
                  <br />
                  {company.registeredOffice.postcode}, {company.registeredOffice.country}
                </span>
              </p>
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((group) => (
            <div key={group.label}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal block */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between">
            <div>
              <p className="font-medium text-foreground">{company.legalName}</p>
              <p>Registered in {company.registeredIn}</p>
              <p>Company No. {company.companyNumber}</p>
              <p className="mt-1">
                Registered Office: {company.registeredOffice.line1}, {company.registeredOffice.line2}, {company.registeredOffice.postcode}, {company.registeredOffice.city}, {company.registeredOffice.country}
              </p>
            </div>
            <div className="md:text-right">
              <p>{site.copyright}</p>
              <p className="mt-1">
                Built in the United Kingdom. Deployed on Vercel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
