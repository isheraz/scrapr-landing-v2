"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

import { siteConfig } from "@/lib/site-config"

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="pricing" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose the plan that fits your needs. No hidden fees, cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-background rounded-lg p-1 shadow-sm border border-border">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${!isAnnual ? "bg-[#00A9E0] text-white" : "text-muted-foreground hover:text-foreground"
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => { }}
              disabled
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-not-allowed opacity-60 text-muted-foreground`}
            >
              Annual
              <span className="ml-2 text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">Coming Soon</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto" ref={ref}>
          {siteConfig.pricing.tiers.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-xl p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${plan.highlighted ? "border-2 border-[#00A9E0] shadow-lg" : "border border-border"
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#00A9E0] text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.monthlyPrice ? (
                  <>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        ${isAnnual && plan.annualPrice ? Math.round(plan.annualPrice / 12) : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    {isAnnual && plan.annualPrice && (
                      <p className="text-sm text-muted-foreground mt-1">Billed ${plan.annualPrice} annually</p>
                    )}
                  </>
                ) : (
                  <div className="text-4xl font-bold text-foreground">{plan.monthlyPrice === 0 ? (<>$0   <span className="text-sm text-muted-foreground font-normal">/one time</span>
                  </>) : "Custom"}</div>
                )}
              </div>

              <Button
                className={`w-full mb-6 transition-all duration-200 hover:scale-105 ${plan.highlighted
                  ? "bg-[#6CC24A] hover:bg-[#5DB23B] text-white"
                  : "bg-background border-2 border-[#00A9E0] text-[#00A9E0] hover:bg-[#00A9E0] hover:text-white"
                  }`}
                asChild={!!(isAnnual && (plan as any).ctaHrefAnnual ? (plan as any).ctaHrefAnnual : plan.ctaHref)}
              >
                {(() => {
                  const href = isAnnual && (plan as any).ctaHrefAnnual ? (plan as any).ctaHrefAnnual : plan.ctaHref
                  const text = isAnnual && (plan as any).ctaAnnual ? (plan as any).ctaAnnual : plan.cta
                  return href ? <a href={href}>{text}</a> : text
                })()}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#6CC24A] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
