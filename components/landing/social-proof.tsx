"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function SocialProof() {
  const { ref, isVisible } = useScrollAnimation()

  const stats = [
    { value: "500+", label: "Companies Trust Us" },
    { value: "1M+", label: "Leads Generated" },
    { value: "98%", label: "Data Accuracy" },
    { value: "24/7", label: "Live Updates" },
  ]

  return (
    <section className="bg-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-[#00A9E0] mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
