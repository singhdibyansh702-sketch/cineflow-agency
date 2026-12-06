import React from "react";

interface BrandMarkProps {
  className?: string;
  showTagline?: boolean;
}

export function BrandMark({ className = "", showTagline = false }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          className="fill-charcoal stroke-accent/45"
          strokeWidth="2"
        />
        <path
          d="M22 18H42V23H27V29.5H39V34.5H27V46H22V18Z"
          className="fill-ivory"
        />
        <circle cx="41" cy="42" r="4" className="fill-gold" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-ink">
          Cine<span className="text-accent">Flow</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
            Your Vision. Our Edit.
          </span>
        )}
      </span>
    </span>
  );
}
