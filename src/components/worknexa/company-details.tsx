import { Phone, MapPin, Building2, Hash, Globe } from "lucide-react";
import { company } from "@/config/company";
import { site } from "@/config/site";

export function CompanyDetails() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <DetailRow icon={<Building2 className="size-4" />} label="Legal name" value={company.legalName} />
      <DetailRow icon={<Hash className="size-4" />} label="Company number" value={company.companyNumber} />
      <DetailRow
        icon={<MapPin className="size-4" />}
        label="Registered office"
        value={
          <>
            {company.registeredOffice.line1}
            <br />
            {company.registeredOffice.line2}
            <br />
            {company.registeredOffice.city}, {company.registeredOffice.postcode}
            <br />
            {company.registeredOffice.country}
          </>
        }
      />
      <DetailRow icon={<Phone className="size-4" />} label="Telephone" value={
        <a href={`tel:${company.telephoneHref}`} className="text-primary hover:underline">
          {company.telephoneDisplay}
        </a>
      } />
      <DetailRow icon={<Globe className="size-4" />} label="Website" value={
        <a href={site.url} className="text-primary hover:underline">
          {site.url.replace(/^https?:\/\//, "")}
        </a>
      } />
      <DetailRow icon={<Building2 className="size-4" />} label="Registered in" value={company.registeredIn} />
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-card/40 p-4">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <span className="text-primary">{icon}</span>
        {label}
      </div>
      <div className="mt-2 text-sm text-foreground">{value}</div>
    </div>
  );
}
