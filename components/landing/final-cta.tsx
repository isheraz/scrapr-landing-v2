"use client"

import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { siteConfig } from "@/lib/site-config"

export function FinalCTA() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20 bg-gradient-to-br from-[#00A9E0] to-[#6CC24A]">
      <div
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        ref={ref}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Stop Buying Dead Leads!
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Join 500+ companies using Scrapr to find high-quality leads with real-time data.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-white text-[#00A9E0] hover:bg-gray-100 font-semibold text-base h-14 px-10 transition-all duration-200 hover:scale-105 hover:shadow-xl"
            asChild
          >
            <a href={siteConfig.cta.startTrial.href}>
              {siteConfig.cta.startTrial.text}
            </a>
          </Button>
          <p className="text-sm text-white/80">{siteConfig.finalCta.note}</p>
        </div>
      </div>
    </section>
  )
}
