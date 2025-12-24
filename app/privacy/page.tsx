import type { Metadata } from "next"
import { PrivacyClientPage } from "./privacy-client"

export const metadata: Metadata = {
  title: "Privacy Policy - Scrapr",
  description:
    "Learn how Scrapr handles your data. We value your privacy and maintain strict data security with Row-Level Security (RLS). GDPR and CCPA compliant.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPage() {
  return <PrivacyClientPage />
}
