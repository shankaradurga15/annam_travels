"use client"

import { cn } from "@/lib/utils"

interface BrandPatternProps {
  className?: string
  variant?: "subtle" | "bold"
}

export function BrandPattern({ className, variant = "subtle" }: BrandPatternProps) {
  const opacity = variant === "subtle" ? "0.05" : "0.1"

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="travel-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Road lines */}
            <path d="M0 40 L80 40" stroke="#0891b2" strokeWidth="2" strokeDasharray="10 5" opacity={opacity} />
            <path d="M40 0 L40 80" stroke="#0891b2" strokeWidth="1" strokeDasharray="5 10" opacity={opacity} />

            {/* Small vehicle icons */}
            <g transform="translate(20, 20)" opacity={opacity}>
              <rect x="0" y="8" width="16" height="8" rx="1" fill="#0891b2" />
              <circle cx="4" cy="18" r="2" fill="#0891b2" />
              <circle cx="12" cy="18" r="2" fill="#0891b2" />
            </g>

            <g transform="translate(45, 45)" opacity={opacity}>
              <rect x="0" y="8" width="16" height="8" rx="1" fill="#0e7490" />
              <circle cx="4" cy="18" r="2" fill="#0e7490" />
              <circle cx="12" cy="18" r="2" fill="#0e7490" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#travel-pattern)" />
      </svg>
    </div>
  )
}
