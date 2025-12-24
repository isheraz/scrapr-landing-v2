import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { SocialProof } from "@/components/landing/social-proof"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Differentiation } from "@/components/landing/differentiation"
import { Features } from "@/components/landing/features"
import { Pricing } from "@/components/landing/pricing"
import { FinalCTA } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Scrapr - Dynamic Lead Generation with Real-Time Data | AI-Verified Leads",
  description:
    "Generate high-quality B2B leads in seconds with Scrapr's dynamic search technology. Get real-time, AI-verified contact data from live sources. Stop buying outdated lists.",
  keywords: [
    "lead generation",
    "B2B leads",
    "dynamic search",
    "real-time data",
    "sales prospecting",
    "AI-verified leads",
    "contact database",
    "lead finder",
  ],
  authors: [{ name: "Scrapr" }],
  creator: "Scrapr",
  publisher: "Scrapr",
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Differentiation />
      <Features />
      <Pricing />
      <FinalCTA />
      <Footer />
    </div>
  )
}
