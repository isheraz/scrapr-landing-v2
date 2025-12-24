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
      href: process.env.NEXT_PUBLIC_APP_URL || "#",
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
      href: process.env.NEXT_PUBLIC_APP_URL || "#",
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
        id: "leads-finder",
        title: "Leads Finder with Complete Details",
        description:
          "Extract comprehensive contact information including emails, phone numbers, social profiles, and company data - all in one search.",
        icon: "target",
      },
      {
        id: "ai-powered",
        title: "Powered and Verified with AI",
        description:
          "Our AI engine validates and enriches every data point to ensure accuracy and relevance for your campaigns.",
        icon: "sparkles",
      },
      {
        id: "real-time",
        title: "Real-Time Data Extraction",
        description: "Always get the most current information directly from the source, not outdated databases.",
        icon: "zap",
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
        id: "starter",
        name: "Starter",
        monthlyPrice: 49,
        annualPrice: 470, // 49 * 12 * 0.8
        description: "Perfect for individuals and small teams",
        features: [
          "1,000 leads per month",
          "Basic search filters",
          "CSV export",
          "Email support",
          "7-day data refresh",
        ],
        cta: "Get Started",
        ctaHref: process.env.NEXT_PUBLIC_STRIPE_PRODUCT || "#",
        ctaAnnual: "Contact Sales",
        ctaHrefAnnual: `mailto:${process.env.NEXT_PUBLIC_EMAIL || "martin@outbound-group.com"}`,
        highlighted: true,
        badge: "Most Popular",
      },
      {
        id: "pro",
        name: "Pro",
        monthlyPrice: 149,
        annualPrice: 1430, // 149 * 12 * 0.8
        description: "For growing businesses and agencies",
        features: [
          "10,000 leads per month",
          "Advanced search filters",
          "CSV + CRM integration",
          "Priority support",
          "Real-time data refresh",
          "API access",
        ],
        cta: "Contact Sales",
        ctaHref: `mailto:${process.env.NEXT_PUBLIC_EMAIL || "martin@outbound-group.com"}`,
        highlighted: false,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: null,
        annualPrice: null,
        description: "Custom solutions for large organizations",
        features: [
          "Unlimited leads",
          "Custom integrations",
          "Dedicated account manager",
          "24/7 phone support",
          "Custom data sources",
          "White-label option",
        ],
        cta: "Contact Sales",
        ctaHref: `mailto:${process.env.NEXT_PUBLIC_EMAIL || "martin@outbound-group.com"}`,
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
