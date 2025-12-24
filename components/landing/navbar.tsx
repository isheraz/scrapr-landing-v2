"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { siteConfig } from "@/lib/site-config"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme } = useTheme()
  const pathname = usePathname()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const isHomePage = pathname === "/"

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="relative h-10 w-[140px]">
              <Image
                src="/images/logo.png"
                alt={`${siteConfig.brand.name} - ${siteConfig.brand.tagline}`}
                fill
                className="object-contain transition-all duration-300 dark:opacity-100 opacity-0 absolute"
                priority
              />
              <Image
                src="/images/logo-dark.png"
                alt={`${siteConfig.brand.name} - ${siteConfig.brand.tagline}`}
                fill
                className="object-contain transition-all duration-300 dark:opacity-0 opacity-100 absolute"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {isHomePage ? (
              <>
                {(siteConfig.navigation.main as any[])
                  .filter((link) => link.type === "scroll")
                  .map((link) => (
                    <button
                      key={link.name}
                      onClick={() => scrollToSection(link.href.split("#")[1])}
                      className="text-sm font-medium text-foreground hover:text-[#00A9E0] transition-colors duration-200"
                    >
                      {link.name}
                    </button>
                  ))}
              </>
            ) : (
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-[#00A9E0] transition-colors duration-200"
              >
                Home
              </Link>
            )}
            {(siteConfig.navigation.main as any[])
              .filter((link) => link.type === "link")
              .map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-[#00A9E0] transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
          </div>

          {/* Desktop CTA + Theme Toggle */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link
              href={siteConfig.cta.login.href}
              className="text-sm font-medium text-[#00A9E0] hover:underline transition-all duration-200"
            >
              {siteConfig.cta.login.text}
            </Link>
            <Button
              className="bg-[#6CC24A] hover:bg-[#5DB23B] text-white font-semibold transition-all duration-200 hover:scale-105"
              asChild
            >
              <Link href={siteConfig.cta.primary.href}>{siteConfig.cta.primary.text}</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button className="p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-foreground" />
              ) : (
                <Menu className="h-6 w-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu with animation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {isHomePage ? (
              <>
                {(siteConfig.navigation.main as any[])
                  .filter((link) => link.type === "scroll")
                  .map((link) => (
                    <button
                      key={link.name}
                      onClick={() => scrollToSection(link.href.split("#")[1])}
                      className="block w-full text-left text-base font-medium text-foreground hover:text-[#00A9E0] py-2 transition-colors duration-200"
                    >
                      {link.name}
                    </button>
                  ))}
              </>
            ) : (
              <Link
                href="/"
                className="block w-full text-left text-base font-medium text-foreground hover:text-[#00A9E0] py-2 transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
            )}
            {(siteConfig.navigation.main as any[])
              .filter((link) => link.type === "link")
              .map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block w-full text-left text-base font-medium text-foreground hover:text-[#00A9E0] py-2 transition-colors duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            <div className="pt-3 space-y-2">
              <Link
                href={siteConfig.cta.login.href}
                className="block w-full text-left text-base font-medium text-[#00A9E0] py-2"
              >
                {siteConfig.cta.login.text}
              </Link>
              <Button className="w-full bg-[#6CC24A] hover:bg-[#5DB23B] text-white font-semibold" asChild>
                <Link href={siteConfig.cta.primary.href}>{siteConfig.cta.primary.text}</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
