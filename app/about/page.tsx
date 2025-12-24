import type { Metadata } from "next"
import { AboutClientPage } from "@/components/about-client-page"

export const metadata: Metadata = {
  title: "About Scrapr - Building the Future of Lead Generation",
  description:
    "Learn about Scrapr's mission to revolutionize B2B lead generation with dynamic, real-time data extraction. Discover our core values and what drives us.",
  openGraph: {
    title: "About Scrapr - Building the Future of Lead Generation",
    description: "Dynamic search technology that delivers AI-verified leads in real-time.",
    type: "website",
  },
}

export default function AboutPage() {
  return <AboutClientPage />
}
