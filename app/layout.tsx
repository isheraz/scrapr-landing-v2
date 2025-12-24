import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { StructuredData } from "@/components/structured-data"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"], display: "swap", preload: true })
const _geistMono = Geist_Mono({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.scrapr.io"),
  title: {
    default: "Scrapr - Dynamic Lead Generation with Real-Time Data",
    template: "%s | Scrapr",
  },
  description:
    "Stop buying outdated lists. Generate high-quality leads with dynamic search and real-time data extraction. AI-verified leads with complete contact details.",
  generator: "v0.app",
  applicationName: "Scrapr",
  referrer: "origin-when-cross-origin",
  keywords: [
    "lead generation",
    "B2B leads",
    "dynamic search",
    "real-time data",
    "sales prospecting",
    "AI-verified leads",
    "contact database",
    "lead finder",
    "business leads",
    "sales intelligence",
  ],
  authors: [{ name: "Scrapr", url: "https://www.scrapr.io" }],
  creator: "Scrapr",
  publisher: "Scrapr",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
    apple: "/images/icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.scrapr.io",
    title: "Scrapr - Dynamic Lead Generation with Real-Time Data",
    description: "Generate high-quality B2B leads in seconds with AI-verified, real-time data extraction.",
    siteName: "Scrapr",
    images: [
      {
        url: "/images/image.png",
        width: 1200,
        height: 630,
        alt: "Scrapr Lead Database",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scrapr - Dynamic Lead Generation",
    description: "Generate high-quality B2B leads with real-time, AI-verified data.",
    images: ["/images/image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
