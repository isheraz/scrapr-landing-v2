"use client"

import { X, Check } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Differentiation() {
  const { ref, isVisible } = useScrollAnimation()

  const oldWay = [
    "Outdated contact information",
    "Generic, broad lists",
    "Data from months ago",
    "High bounce rates",
    "One-time purchase, no updates",
  ]

  const scraprWay = [
    "Live, verified contact details",
    "Targeted, specific searches",
    "Real-time data extraction",
    "High deliverability rates",
    "Always current and updated",
  ]

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Dynamic Search Beats Static Databases
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Stop wasting money on dead leads. See the difference between outdated lists and live data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto" ref={ref}>
          {/* Old Way */}
          <div
            className={`bg-card rounded-xl p-8 shadow-sm border border-border transition-all duration-500 hover:shadow-md ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center transition-colors duration-200">
                <X className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Static Databases</h3>
            </div>
            <ul className="space-y-4">
              {oldWay.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Scrapr Way - Updated gradient for dark mode compatibility */}
          <div
            className={`bg-gradient-to-br from-[#00A9E0] to-[#6CC24A] rounded-xl p-8 shadow-lg transition-all duration-500 hover:shadow-xl hover:scale-105 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-white/90 flex items-center justify-center">
                <Check className="w-6 h-6 text-[#6CC24A]" />
              </div>
              <h3 className="text-2xl font-bold text-white">Dynamic Search</h3>
            </div>
            <ul className="space-y-4">
              {scraprWay.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                  <span className="text-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
