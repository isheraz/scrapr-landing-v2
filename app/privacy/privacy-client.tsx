"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { PrivacyContent } from "@/components/privacy-content"

export function PrivacyClientPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PrivacyContent />
      <Footer />
    </div>
  )
}
