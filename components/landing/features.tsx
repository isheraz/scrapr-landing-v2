"use client"

import { Target, Sparkles, RefreshCw, Database, Shield, Zap } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Features() {
  const { ref, isVisible } = useScrollAnimation()

  const features = [
    {
      icon: Target,
      title: "Leads Finder",
      description: "Find leads with complete details including email, phone, LinkedIn, and company information.",
    },
    {
      icon: Sparkles,
      title: "AI-Powered & Verified",
      description: "Every lead is powered and verified with AI to ensure accuracy and deliverability.",
    },
    {
      icon: RefreshCw,
      title: "Real-Time Scraping",
      description: "Extract data in real-time from multiple sources across the web, always up-to-date.",
    },
    {
      icon: Database,
      title: "Multi-Source Data",
      description: "Pull from LinkedIn, Google Maps, company websites, and public directories.",
    },
    {
      icon: Shield,
      title: "Compliant & Secure",
      description: "GDPR compliant data extraction with enterprise-grade security standards.",
    },
    {
      icon: Zap,
      title: "Instant Export",
      description: "Export to CSV, Excel, or integrate directly with your CRM via API.",
    },
  ]

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Everything You Need to Find Leads</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed for modern sales and marketing teams
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" ref={ref}>
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`p-6 rounded-xl border border-border bg-card hover:border-[#00A9E0] hover:shadow-md transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-[#00A9E0]/10 flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110">
                  <Icon className="w-6 h-6 text-[#00A9E0]" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
