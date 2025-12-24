"use client"

import { Search, Zap, Download } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation()

  const steps = [
    {
      icon: Search,
      title: "Define Your Search",
      description: "Set your criteria - location, industry, company size, job titles, and more.",
    },
    {
      icon: Zap,
      title: "Extract Live Data",
      description: "Our dynamic scraping engine pulls real-time data from multiple sources across the web.",
    },
    {
      icon: Download,
      title: "Export & Use",
      description: "Download as CSV, Excel, or sync directly to your CRM. Data that actually works.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to get high-quality leads powered by real-time data
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8" ref={ref}>
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={index}
                className={`relative p-8 rounded-xl border border-border bg-card hover:border-[#00A9E0] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute -top-4 left-8 w-8 h-8 rounded-full bg-[#6CC24A] text-white flex items-center justify-center font-bold text-sm shadow-md">
                  {index + 1}
                </div>
                <div className="w-16 h-16 rounded-lg bg-[#00A9E0]/10 flex items-center justify-center mb-6 group-hover:bg-[#00A9E0]/20 transition-all duration-300 group-hover:scale-110">
                  <Icon className="w-8 h-8 text-[#00A9E0]" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
