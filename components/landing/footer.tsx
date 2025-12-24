"use client"

import Image from "next/image"
import Link from "next/link"
import { Linkedin, Twitter, Github } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { siteConfig } from "@/lib/site-config"

export function Footer() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" ref={ref}>
        <div
          className={`grid md:grid-cols-4 gap-8 mb-8 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
        >
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Image
              src={siteConfig.brand.icon || "/placeholder.svg"}
              alt={siteConfig.brand.name}
              width={120}
              height={40}
              className="h-8 w-auto mb-4 transition-all duration-300"
            />
            <p className="text-sm text-muted-foreground mb-4">{siteConfig.brand.description}</p>
            <div className="flex gap-4">
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  className="text-muted-foreground hover:text-[#00A9E0] transition-all duration-200 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {siteConfig.social.twitter && (
                <a
                  href={siteConfig.social.twitter}
                  className="text-muted-foreground hover:text-[#00A9E0] transition-all duration-200 hover:scale-110"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {siteConfig.social.github && (
                <a
                  href={siteConfig.social.github}
                  className="text-muted-foreground hover:text-[#00A9E0] transition-all duration-200 hover:scale-110"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-2">
              {siteConfig.footer.product.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#00A9E0] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              {siteConfig.footer.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#00A9E0] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              {siteConfig.footer.legal.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-[#00A9E0] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
