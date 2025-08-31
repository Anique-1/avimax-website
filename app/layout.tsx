import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

export const metadata: Metadata = {
  title: "AVIMAXX - Reputable Aviation Service Provider in Bahrain",
  description:
    "Providing complete aviation solutions that balance cost, efficiency, and reliability. Professional aviation services in the Kingdom of Bahrain.",
  keywords: "aviation, Bahrain, flight support, aircraft charter, aviation services",
  authors: [{ name: "AVIMAXX" }],
  openGraph: {
    title: "AVIMAXX",
    description: "Professional aviation solutions in Bahrain",
    type: "website",
  },
  icons:{
    icon: "/avimax favicon_1.png",
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans ${montserrat.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
