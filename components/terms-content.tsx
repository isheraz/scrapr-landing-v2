"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { siteConfig } from "@/lib/site-config"

export function TermsContent() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div
        ref={ref}
        className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">Terms of Use</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Welcome to Scrapr ("we," "our," "us"). These Terms of Use ("Terms") govern your use of our lead finding
              software (the "Service"). By using the Service, you agree to be bound by these Terms.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Eligibility</h2>
            <p className="text-muted-foreground leading-relaxed">
              You must be at least 18 years old and using the Service for lawful business purposes.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Permitted Use</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our tool allows you to collect publicly available business data (e.g., business names, phone numbers,
              websites) from third-party sources like Google Maps for B2B prospecting and sales outreach.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Only use the Service for legal purposes.</li>
              <li>
                Not collect or store personal data (e.g., individual emails, names) unless you comply with applicable
                data protection laws.
              </li>
              <li>Comply with any laws (e.g., GDPR, CCPA) in your jurisdiction.</li>
            </ul>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. User Responsibility</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">You are responsible for:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>The data you collect using the Service.</li>
              <li>
                Ensuring your use complies with local laws and third-party terms (e.g., Google Maps' Terms of Service).
              </li>
              <li>Obtaining any necessary consents or permissions for your outreach.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We do not provide legal advice and are not liable for how you use the data.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Prohibited Conduct</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">You must not:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>Use the Service for spamming, finding personal data, or unlawful marketing.</li>
              <li>Resell or redistribute found data without permission.</li>
              <li>Attempt to breach or bypass our system's security or rate limits.</li>
            </ul>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Storage</h2>
            <p className="text-muted-foreground leading-relaxed">
              Your data is securely stored in our database using Row-Level Security (RLS). You can export or delete your
              data at any time.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Service Availability</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update, suspend, or discontinue the Service at any time, with or without notice.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Disclaimers</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">We do not guarantee:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
              <li>The accuracy or completeness of any data found</li>
              <li>That finding will always be available or compliant with external websites' terms</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-3">You use the Service at your own risk.</p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, or
              consequential damages arising out of your use of the Service.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">9. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update these Terms at any time. Continued use after changes means you accept the new Terms.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              Questions? Email us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-[#00A9E0] hover:underline">
                {siteConfig.contact.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
