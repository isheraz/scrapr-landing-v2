"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { AboutContent } from "@/components/about-content"

export function AboutClientPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <AboutContent />
      <Footer />
    </div>
  )
}
