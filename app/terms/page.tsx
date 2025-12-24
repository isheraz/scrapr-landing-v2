import type { Metadata } from "next"
import { TermsClient } from "./TermsClient"

export const metadata: Metadata = {
  title: "Terms of Use - Scrapr",
  description:
    "Read Scrapr's Terms of Use. Learn about permitted use, user responsibilities, and guidelines for using our lead generation software.",
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsPage() {
  return <TermsClient />
}
