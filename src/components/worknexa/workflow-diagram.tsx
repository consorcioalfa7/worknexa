import { cn } from "@/lib/utils";

interface WorkflowNode {
  label: string;
  icon?: string;
}

const nodes: WorkflowNode[] = [
  { label: "New Lead" },
  { label: "CRM" },
  { label: "Workflow Rule" },
  { label: "AI Assistance" },
  { label: "Task Creation" },
  { label: "Email" },
  { label: "Notification" },
  { label: "Analytics" },
];

/**
 * WorkflowDiagram — animated CSS/SVG workflow visualisation.
 * Pure CSS animation; respects prefers-reduced-motion via globals.css.
 */
export function WorkflowDiagram({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card/40 wn-glass p-4 sm:p-6 lg:p-8",
        className
      )}
      aria-hidden="true"
    >
      {/* Background grid */}
      <div className="absolute inset-0 wn-grid-bg opacity-40" />
      {/* Spotlight */}
      <div className="absolute inset-x-0 -top-24 h-64 wn-spotlight" />

      {/* Mock window chrome */}
      <div className="relative mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground sm:flex">
          workflow · live example
        </div>
      </div>

      {/* Workflow rail */}
      <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-2">
        {nodes.map((node, i) => (
          <div key={node.label} className="relative flex flex-col items-center">
            {/* Node */}
            <div className="relative z-10 flex h-14 w-full items-center justify-center rounded-lg border border-border bg-background/60 px-2 text-center text-[11px] font-medium text-foreground shadow-sm wn-float"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              <span className="line-clamp-2">{node.label}</span>
              {/* Active dot */}
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary shadow-[0_0_0_3px_var(--background)]">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
              </span>
            </div>

            {/* Connector arrow (horizontal) — lg only */}
            {i < nodes.length - 1 && (
              <div className="absolute left-1/2 top-1/2 hidden h-px w-full overflow-hidden lg:block">
                <div className="wn-rail absolute inset-0" />
                <div className="wn-rail wn-pulse absolute inset-y-0 w-1/3" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom progress bar */}
      <div className="relative mt-6">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>Trigger</span>
          <span>Process</span>
          <span>Action</span>
          <span className="hidden sm:inline">Result</span>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 wn-pulse" />
        </div>
      </div>
    </div>
  );
}
