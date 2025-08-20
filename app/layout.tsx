import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Annam Travels - Book Your Journey",
  description:
    "Professional travel booking system for cars, vans, and buses across India. State-level coverage with reliable service.",
  generator: "v0.app",
  keywords: ["travel", "booking", "car rental", "bus booking", "van rental", "India travel", "Annam Travels"],
  authors: [{ name: "Annam Travels" }],
  creator: "Annam Travels",
  publisher: "Annam Travels",
  // Added favicon and brand icons
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  // Added Open Graph metadata for better social sharing
  openGraph: {
    title: "Annam Travels - Book Your Journey",
    description: "Professional travel booking system for cars, vans, and buses across India",
    url: "https://annamtravels.com",
    siteName: "Annam Travels",
    locale: "en_IN",
    type: "website",
  },
  // Added Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "Annam Travels - Book Your Journey",
    description: "Professional travel booking system for cars, vans, and buses across India",
    creator: "@annamtravels",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <style>{`
html {
  font-family: ${dmSans.style.fontFamily};
  --font-sans: ${dmSans.variable};
}
        `}</style>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
