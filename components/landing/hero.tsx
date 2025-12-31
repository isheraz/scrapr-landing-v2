"use client"

import { useState } from "react"
import { Search, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { siteConfig } from "@/lib/site-config"
import Image from "next/image"

export function Hero() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showVideo, setShowVideo] = useState(false)

  return (
    <section className="relative overflow-hidden bg-background animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-tight">
                {siteConfig.hero.headline} <span className="text-[#00A9E0]">{siteConfig.hero.headlineHighlight}</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{siteConfig.hero.subheadline}</p>
            </div>

            {/* Interactive Demo Search */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Try it now - Enter your search criteria:</label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder={siteConfig.hero.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      window.location.href = siteConfig.cta.startTrial.href
                    }
                  }}
                  className="flex-1 h-12 text-base border-border bg-background focus:border-[#00A9E0] focus:ring-[#00A9E0] transition-all duration-200"
                />
                <Button
                  className="h-12 px-6 bg-[#6CC24A] hover:bg-[#5DB23B] text-white font-semibold transition-all duration-200 hover:scale-105"
                  onClick={() => window.location.href = siteConfig.cta.startTrial.href}
                >
                  <Search className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">{siteConfig.hero.searchNote}</p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-[#6CC24A] hover:bg-[#5DB23B] text-white font-semibold text-base h-12 px-8 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                onClick={() => window.location.href = siteConfig.cta.startTrial.href}
              >
                {siteConfig.cta.startTrial.text}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#00A9E0] text-[#00A9E0] hover:bg-[#00A9E0] hover:text-white font-semibold text-base h-12 px-8 bg-transparent transition-all duration-200 hover:scale-105"
                onClick={() => setShowVideo(!showVideo)}
              >
                <Play className="w-5 h-5 mr-2" />
                {siteConfig.cta.secondary.text}
              </Button>
            </div>
          </div>

          {/* Right Content - Video or Screenshot */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {showVideo ? (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl animate-scale-in bg-black">
                <video
                  width="100%"
                  height="100%"
                  controls
                  autoPlay
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src="/videos/hero.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : (
              <div
                className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl cursor-pointer group transition-transform duration-300 hover:scale-105"
                onClick={() => setShowVideo(true)}
              >
                <Image
                  src="/images/image.png"
                  alt="Scrapr Lead Database - Real-time lead generation with complete contact details"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Play className="w-10 h-10 text-[#00A9E0] ml-1" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/3 bg-[#00A9E0]/5 rounded-full blur-3xl dark:bg-[#00A9E0]/10"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-[#6CC24A]/5 rounded-full blur-3xl dark:bg-[#6CC24A]/10"></div>
    </section>
  )
}
