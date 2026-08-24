import { cn } from "@/lib/utils";

interface TrustItem {
  label: string;
  description?: string;
}

const trustItems: TrustItem[] = [
  { label: "UK Registered Company", description: "WorkNexa Ltd · No. 17416565" },
  { label: "B2B Software", description: "Built for businesses and teams" },
  { label: "Workflow Automation", description: "Process-driven architecture" },
  { label: "Subscription Software", description: "Transparent recurring plans" },
  { label: "Security-Focused Development", description: "Server-side validation & secrets" },
  { label: "Cloud-Native", description: "Designed for modern infrastructure" },
];

export function TrustSection({ className }: { className?: string }) {
  return (
    <section className={cn("border-y border-border bg-card/30", className)}>
      <div className="wn-container py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {trustItems.map((item) => (
            <div key={item.label} className="text-center sm:text-left">
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              {item.description && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
