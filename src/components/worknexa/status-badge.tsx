import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase",
  {
    variants: {
      tone: {
        available: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        "early-access": "border-sky-500/30 bg-sky-500/10 text-sky-300",
        beta: "border-violet-500/30 bg-violet-500/10 text-violet-300",
        planned: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        muted: "border-border bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { tone: "muted" },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  dot?: boolean;
}

export function StatusBadge({
  className,
  tone,
  dot = true,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span className={cn(statusBadgeVariants({ tone }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            "inline-block h-1.5 w-1.5 rounded-full",
            tone === "available" && "bg-emerald-400",
            tone === "early-access" && "bg-sky-400",
            tone === "beta" && "bg-violet-400",
            tone === "planned" && "bg-amber-400",
            tone === "muted" && "bg-muted-foreground"
          )}
        />
      )}
      {children}
    </span>
  );
}
