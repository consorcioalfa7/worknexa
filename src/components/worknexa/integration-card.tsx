import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./status-badge";
import {
  integrations,
  statusLabel,
  type Integration,
  type IntegrationStatus,
} from "@/config/integrations";

function toneFor(status: IntegrationStatus) {
  if (status === "available") return "available" as const;
  if (status === "beta") return "beta" as const;
  return "planned" as const;
}

export function IntegrationCard({ integration }: { integration: Integration }) {
  return (
    <Card className="group relative overflow-hidden border-border bg-card/40 wn-glass transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background/60 text-sm font-semibold text-foreground">
              {integration.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {integration.name}
              </p>
              <p className="text-xs text-muted-foreground">{integration.category}</p>
            </div>
          </div>
          <StatusBadge tone={toneFor(integration.status)}>
            {statusLabel(integration.status)}
          </StatusBadge>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {integration.description}
        </p>
      </CardContent>
    </Card>
  );
}

export function IntegrationGrid({
  filter,
  className,
}: {
  filter?: string;
  className?: string;
}) {
  const list = filter
    ? integrations.filter((i) => i.category === filter)
    : integrations;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {list.map((i) => (
        <IntegrationCard key={i.name} integration={i} />
      ))}
    </div>
  );
}
