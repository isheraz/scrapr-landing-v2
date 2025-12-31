// Site Configuration
// Manage all CTAs, links, and configurable content here

// Site Configuration
// Manage all CTAs, links, and configurable content here

export const siteConfig = {
  // Brand Information
  brand: {
    name: "Scrapr",
    tagline: "Dynamic Search",
    description: "Dynamic lead generation powered by real-time data extraction.",
    logoLight: "/images/logo-dark.png",
    logoDark: "/images/logo-dark.png",
    icon: "/images/icon.png",
  },

  // Contact Information
  contact: {
    email: process.env.NEXT_PUBLIC_EMAIL || "martin@outbound-group.com",
    phone: "",
    address: "",
  },

  // Social Media Links
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "#",
    twitter: "",
    github: "",
    facebook: "",
    instagram: "",
  },

  // Call-to-Action Buttons
  cta: {
    primary: {
      text: "Get Started",
      href: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
      variant: "primary" as const, // Uses green color
    },
    secondary: {
      text: "Watch Demo",
      href: "#demo",
      variant: "secondary" as const, // Uses blue color
    },
    login: {
      text: "Login",
      href: process.env.NEXT_PUBLIC_APP_URL || "#",
      variant: "link" as const,
    },
    startTrial: {
      text: "Start Free Trial",
      href: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
      variant: "primary" as const,
    },
  },

  // Hero Section
  hero: {
    headline: "Generate High-Quality Leads",
    headlineHighlight: "in Seconds",
    subheadline: "Stop buying outdated lists. Get live data directly from the source with Dynamic Search.",
    searchPlaceholder: "e.g., Software companies in New York",
    searchNote: "No credit card required • See results instantly",
    videoId: "OzrE26-AUWw", // YouTube video ID
    videoTitle: "Scrapr Demo",
  },

  // Navigation Links
  navigation: {
    main: [],
  },

  // Footer Links
  footer: {
    product: [
      { name: "Features", href: "/#features" },
      { name: "Pricing", href: "/#pricing" },
      // { name: "API", href: "#" },
      // { name: "Integrations", href: "#" },
    ],
    company: [
      { name: "About", href: "/about" },
      // { name: "Blog", href: "#" },
      // { name: "Careers", href: "#" },
      { name: "Contact", href: `mailto:${process.env.NEXT_PUBLIC_EMAIL || "martin@outbound-group.com"}` },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  },

  // Features Section
  features: {
    headline: "Everything You Need to Find Quality Leads",
    subheadline: "Powered by AI and verified with real-time data extraction",
    items: [
      {
        id: "live-streaming",
        title: "Real-Time Live Streaming",
        description:
          "Watch leads appear instantly with our live progress bar. No waiting for bulk jobs to finish - start working immediately.",
        icon: "zap",
      },
      {
        id: "dual-views",
        title: "Dual Result Views",
        description:
          "Access fully enriched leads with verified contact info, or view raw candidates for complete transparency on every search.",
        icon: "target",
      },
      {
        id: "split-billing",
        title: "Smart Split Billing",
        description: "Pay only for what you get. 35 credits for a lead, +15 only if a verified email is found. Full usage history included.",
        icon: "credit-card",
      },
      {
        id: "multi-source",
        title: "Multi-Source Aggregation",
        description: "We scan multiple sources to give you the most complete and accurate lead profiles available.",
        icon: "globe",
      },
      {
        id: "export",
        title: "Instant Export & Integration",
        description:
          "Download to CSV or integrate directly with your CRM. Works seamlessly with Salesforce, HubSpot, and more.",
        icon: "download",
      },
      {
        id: "api",
        title: "Developer-Friendly API",
        description: "Build custom workflows with our RESTful API. Complete documentation and SDKs available.",
        icon: "code",
      },
    ],
  },

  // How It Works Section
  howItWorks: {
    headline: "How Dynamic Search Works",
    subheadline: "Three simple steps to get high-quality leads",
    steps: [
      {
        number: 1,
        title: "Define Your Search",
        description: "Set your target criteria: industry, location, company size, and more.",
        icon: "search",
      },
      {
        number: 2,
        title: "Extract Live Data",
        description: "Our dynamic scraping engine fetches real-time data from multiple sources.",
        icon: "zap",
      },
      {
        number: 3,
        title: "Export & Use",
        description: "Download to CSV or sync directly to your CRM. Start reaching out immediately.",
        icon: "download",
      },
    ],
  },

  // Differentiation Section
  differentiation: {
    headline: "Why Dynamic Search Beats Static Databases",
    subheadline: "The difference between outdated lists and live data",
    oldWay: {
      title: "Old Way",
      subtitle: "Static Databases",
      points: [
        "Data updated quarterly or annually",
        "Generic, non-targeted lists",
        "High bounce rates (30-40%)",
        "Same data sold to everyone",
        "Limited filtering options",
      ],
    },
    newWay: {
      title: "Scrapr Way",
      subtitle: "Dynamic Search",
      points: [
        "Real-time data extraction",
        "Highly targeted, custom results",
        "Low bounce rates (<5%)",
        "Fresh data unique to you",
        "Advanced search criteria",
      ],
    },
  },

  // Pricing Section
  pricing: {
    headline: "Simple, Transparent Pricing",
    subheadline: "Start free, upgrade as you grow",
    toggleLabels: {
      monthly: "Monthly",
      annual: "Annual",
    },
    annualDiscount: "Save 20%",
    tiers: [
      {
        id: "trial",
        name: "Free Trial",
        monthlyPrice: 0,
        annualPrice: 0,
        description: "Experience the power of Scrapr",
        features: [
          "250 one-time credits",
          "Real-time live scraping",
          "Dual result views",
          "Basic search filters",
          "Auto-save to database",
        ],
        cta: "Start Free Trial",
        ctaHref: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
        ctaAnnual: "Start Free Trial",
        ctaHrefAnnual: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
        highlighted: false,
      },
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: 49,
        annualPrice: 470, // 49 * 12 * 0.8
        description: "Perfect for individuals and small teams",
        features: [
          "1,000 credits per month",
          "All Free Trial features",
          "CSV & Excel export",
          "Advanced search filters",
          "Priority email support",
          "Job history retention",
        ],
        stripeId: "prod_TGmj8VHrdDd3i0",
        cta: "Get Started",
        ctaHref: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
        ctaAnnual: "Get Started",
        ctaHrefAnnual: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
        highlighted: true,
        badge: "Most Popular",
      },
      {
        id: "pro",
        name: "Pro",
        monthlyPrice: 199,
        annualPrice: 1910, // 199 * 12 * 0.8
        description: "For scaling businesses and agencies",
        features: [
          "5,000 credits per month",
          "All Starter features",
          "JSON & PDF export",
          "Unlimited project folders",
          "Premium 1-on-1 support",
          "Early access to new features",
        ],
        stripeId: "prod_ThnpgqLVJz71Tq",
        cta: "Get Started",
        ctaHref: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
        ctaAnnual: "Get Started",
        ctaHrefAnnual: `${process.env.NEXT_PUBLIC_APP_URL || "#"}?mode=signup`,
        highlighted: false,
      },
    ],
  },

  // Final CTA Section
  finalCta: {
    headline: "Ready to Stop Buying Dead Leads?",
    subheadline: "Join thousands of companies generating quality leads with Scrapr",
    ctaText: "Start Your Free Trial",
    note: "No credit card required • Cancel anytime",
  },

  // SEO & Metadata
  seo: {
    home: {
      title: "Scrapr - Dynamic Lead Generation & Real-Time Data Extraction",
      description:
        "Stop buying outdated lists. Generate high-quality leads with real-time data extraction. AI-powered, verified, and always current.",
    },
    about: {
      title: "About Scrapr - Dynamic Lead Generation Platform",
      description:
        "Learn how Scrapr is revolutionizing lead generation with dynamic, real-time data extraction technology.",
    },
    terms: {
      title: "Terms of Use - Scrapr",
      description: "Read our terms of use and service agreement for using Scrapr.",
    },
    privacy: {
      title: "Privacy Policy - Scrapr",
      description: "Learn how Scrapr collects, uses, and protects your data.",
    },
  },
}

// Type exports for TypeScript support
export type SiteConfig = typeof siteConfig
export type CTAVariant = "primary" | "secondary" | "link"
