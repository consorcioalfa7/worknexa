import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "lg";
  className?: string;
  external?: boolean;
  icon?: boolean;
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  external = false,
  icon = false,
}: CTAButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background whitespace-nowrap";
  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-sm hover:shadow-lg hover:shadow-violet-500/25 hover:brightness-110",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-accent/40 hover:border-primary/40",
    ghost: "text-foreground hover:bg-accent/40",
  };
  const sizes = {
    default: "h-10 px-5 text-sm",
    lg: "h-12 px-7 text-base",
  };

  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
      {icon && (
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </Link>
  );
}
