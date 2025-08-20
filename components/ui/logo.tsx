"use client"

import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
  showText?: boolean
  variant?: "default" | "white"
}

export function Logo({ className, size = "md", showText = true, variant = "default" }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  }

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  }

  const colors = {
    default: {
      primary: "#0891b2",
      secondary: "#0e7490",
      text: "#1f2937",
    },
    white: {
      primary: "#ffffff",
      secondary: "#f3f4f6",
      text: "#ffffff",
    },
  }

  const currentColors = colors[variant]

  return (
    <div className={cn("flex items-center space-x-3", className)}>
      {/* Logo Icon */}
      <div className={cn("rounded-full flex items-center justify-center", sizeClasses[size])}>
        <svg viewBox="0 0 100 100" className={cn("w-full h-full")} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background Circle */}
          <circle cx="50" cy="50" r="50" fill={currentColors.primary} />

          {/* Bus/Vehicle Icon */}
          <g transform="translate(20, 30)">
            {/* Main body */}
            <rect x="5" y="15" width="50" height="25" rx="3" fill={currentColors.secondary} />
            <rect x="8" y="18" width="44" height="19" rx="2" fill="white" fillOpacity="0.9" />

            {/* Windows */}
            <rect x="12" y="22" width="8" height="6" rx="1" fill={currentColors.primary} />
            <rect x="22" y="22" width="8" height="6" rx="1" fill={currentColors.primary} />
            <rect x="32" y="22" width="8" height="6" rx="1" fill={currentColors.primary} />
            <rect x="42" y="22" width="6" height="6" rx="1" fill={currentColors.primary} />

            {/* Front and back */}
            <rect x="2" y="18" width="3" height="16" rx="1.5" fill={currentColors.secondary} />
            <rect x="55" y="18" width="3" height="16" rx="1.5" fill={currentColors.secondary} />

            {/* Wheels */}
            <circle cx="15" cy="42" r="4" fill={currentColors.secondary} />
            <circle cx="15" cy="42" r="2" fill="white" />
            <circle cx="45" cy="42" r="4" fill={currentColors.secondary} />
            <circle cx="45" cy="42" r="2" fill="white" />

            {/* Route line */}
            <path d="M10 8 Q30 2 50 8" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="10" cy="8" r="2" fill="white" />
            <circle cx="50" cy="8" r="2" fill="white" />
          </g>
        </svg>
      </div>

      {/* Brand Text */}
      {showText && (
        <div>
          <h1 className={cn("font-bold leading-tight", textSizeClasses[size])} style={{ color: currentColors.text }}>
            Annam Travels
          </h1>
          {size !== "sm" && (
            <p className="text-xs opacity-80" style={{ color: currentColors.text }}>
              Your trusted travel partner
            </p>
          )}
        </div>
      )}
    </div>
  )
}
