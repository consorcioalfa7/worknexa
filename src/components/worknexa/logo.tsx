import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="WorkNexa — Home"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wn-mark" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#7c5cff" />
              <stop offset="0.55" stopColor="#5b8cff" />
              <stop offset="1" stopColor="#21d4fd" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="46" height="46" rx="12" fill="#0a0a0f" stroke="url(#wn_mark)" strokeWidth="1.5" />
          <g stroke="url(#wn_mark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M11 16 L17 32 L24 18 L31 32 L37 16" />
          </g>
          <g fill="url(#wn_mark)">
            <circle cx="11" cy="16" r="2.6" />
            <circle cx="24" cy="18" r="2.6" />
            <circle cx="37" cy="16" r="2.6" />
            <circle cx="17" cy="32" r="2.2" opacity="0.85" />
            <circle cx="31" cy="32" r="2.2" opacity="0.85" />
          </g>
        </svg>
      </span>
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-tight text-foreground">
          Work<span className="wn-gradient-text">Nexa</span>
        </span>
      )}
    </Link>
  );
}
