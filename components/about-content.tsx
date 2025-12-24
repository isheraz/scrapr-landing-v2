"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Target, Zap, Shield, Users } from "lucide-react"
import Image from "next/image"

export function AboutContent() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation()
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation()
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation()

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center" ref={heroRef}>
          <div
            className={`transition-all duration-700 ${
              heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
              About <span className="text-[#00A9E0]">Scrapr</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We're building the future of lead generation with dynamic, real-time data extraction that actually works.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-6xl mx-auto" ref={missionRef}>
          <div
            className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${
              missionVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Stop buying outdated databases. We believe sales teams deserve better than stale contact lists and dead
                leads.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Scrapr delivers <span className="font-semibold text-[#00A9E0]">Dynamic Search</span> - a revolutionary
                approach that scrapes live data from the web in real-time, ensuring you always have the most accurate,
                up-to-date information.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every lead is <span className="font-semibold text-[#6CC24A]">verified with AI</span>, providing complete
                details that convert into real business opportunities.
              </p>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/modern-office-team-collaboration-data-analytics.jpg"
                alt="Scrapr Team"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto" ref={valuesRef}>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What Drives Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values shape everything we build and every decision we make.
            </p>
          </div>

          <div
            className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-700 delay-100 ${
              valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Value 1 */}
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-[#00A9E0]/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-[#00A9E0]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Accuracy First</h3>
              <p className="text-muted-foreground">
                We prioritize data accuracy over volume. Every lead is real-time and AI-verified.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-[#6CC24A]/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-[#6CC24A]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Speed & Efficiency</h3>
              <p className="text-muted-foreground">
                Get quality leads in seconds, not hours. Our dynamic search is built for performance.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-[#00A9E0]/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-[#00A9E0]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Trust & Compliance</h3>
              <p className="text-muted-foreground">
                We take data privacy seriously. Full compliance with GDPR, CCPA, and industry standards.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-[#6CC24A]/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-[#6CC24A]" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Customer Success</h3>
              <p className="text-muted-foreground">
                Your success is our success. We're here to help you close more deals with better data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Get in Touch</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Have questions? Want to learn more about how Scrapr can transform your lead generation?
          </p>
          <a
            href="mailto:martin@outbound-group.com"
            className="inline-block bg-[#6CC24A] hover:bg-[#5DB23B] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
          >
            Contact Us
          </a>
        </div>
      </section>
    </>
  )
}
