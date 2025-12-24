"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { siteConfig } from "@/lib/site-config"

export function PrivacyContent() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div
        ref={ref}
        className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Scrapr ("we," "our," or "us") values your privacy. This Privacy Policy explains how we handle information
              collected through our lead finding tool (the "Service").
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
            <ul className="list-disc list-inside space-y-3 text-muted-foreground ml-4">
              <li>Business-related data scraped through the Service (e.g., company name, address, phone number)</li>
              <li>User account details (e.g., email address, login credentials)</li>
              <li>Usage logs for support and performance (e.g., scrape history)</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              We do not collect or process personal data such as individual names or emails unless provided voluntarily
              by users.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Data</h2>
            <ul className="list-disc list-inside space-y-3 text-muted-foreground ml-4">
              <li>Provide access to your own scraped records</li>
              <li>Maintain system performance and analytics</li>
              <li>Offer customer support</li>
            </ul>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Data Storage & Security</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Your data is stored in a secure database with Row-Level Security (RLS) so only you can access your
              records.
            </p>
            <p className="text-muted-foreground leading-relaxed font-semibold">
              We do not share, sell, or resell any of your scraped data.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Legal Basis</h2>
            <p className="text-muted-foreground leading-relaxed">
              We process your account data based on your consent and the need to perform our services. You are
              responsible for ensuring compliance with local laws (e.g., GDPR) when using the data.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. User Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">If you are in the EU, UK, or California:</p>
            <ul className="list-disc list-inside space-y-3 text-muted-foreground ml-4">
              <li>You may request access, correction, or deletion of your data.</li>
              <li>You can export or delete your scraped data anytime within the platform.</li>
              <li>
                Contact us at{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-[#00A9E0] hover:underline">
                  {siteConfig.contact.email}
                </a>{" "}
                to make any requests.
              </li>
            </ul>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Third-Party Sources</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our Service interacts with public websites (like Google Maps) to collect business data. We do not control
              or endorse these sites and are not responsible for their content or practices.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this policy to reflect changes in our practices or legal obligations. We'll notify users of
              major changes.
            </p>
          </section>

          <section className="mb-8 bg-card border border-border rounded-xl p-6 hover:shadow-md transition-all duration-300">
            <h2 className="text-2xl font-bold text-foreground mb-4">8. Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have questions or concerns, email us at{" "}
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
