"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { TermsContent } from "@/components/terms-content"

export function TermsClient() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <TermsContent />
      <Footer />
    </div>
  )
}
