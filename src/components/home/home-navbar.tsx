'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, MessageSquare, Facebook, Instagram, Linkedin } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

export function HomeNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'HOME', href: '/' },
    { label: 'GROWTH OS', href: '/growth-os' },
    { label: 'ABOUT US', href: '#about' },
    { label: 'PACKAGES', href: '#packages' },
    { label: 'ENQUIRY', href: '#enquiry' },
    { label: 'CONTACT US', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full shadow-xs">
      {/* Top Royal Blue Bar (Ditto otomarket.in) */}
      <div className="bg-[#0943A6] text-white text-xs py-2 px-4 sm:px-8">
        <div className="max-w-[1260px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 font-medium">
            <a href="tel:+919033304707" className="hover:underline text-white">
              Call Us : +91 90333 04707
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-[11px]">
            <Link href="/growth-os" className="text-cyan-200 hover:text-white font-bold">
              CustomerPilot Growth OS (Loyalty &amp; Reviews SaaS) →
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation Bar (Ditto otomarket.in) */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 flex flex-col no-underline">
            <BrandLogo size="sm" />
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            <nav className="flex items-center gap-6" aria-label="Main Navigation">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[13px] font-semibold uppercase tracking-wide text-[#0943A6] hover:text-[#00329E] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 text-[#0943A6]">
              <a
                href="https://wa.me/919033304707"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-6 h-6 rounded bg-[#0943A6] text-white flex items-center justify-center hover:bg-[#00329E]"
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </a>
              <a
                href="tel:+919033304707"
                aria-label="Call"
                className="w-6 h-6 rounded bg-[#0943A6] text-white flex items-center justify-center hover:bg-[#00329E]"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/growth-os"
                aria-label="Facebook"
                className="w-6 h-6 rounded bg-[#0943A6] text-white flex items-center justify-center hover:bg-[#00329E]"
              >
                <Facebook className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services/custom-website-development"
                aria-label="Instagram"
                className="w-6 h-6 rounded bg-[#0943A6] text-white flex items-center justify-center hover:bg-[#00329E]"
              >
                <Instagram className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/customerpilot-complete"
                aria-label="LinkedIn"
                className="w-6 h-6 rounded bg-[#0943A6] text-white flex items-center justify-center hover:bg-[#00329E]"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0943A6]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-2 shadow-lg">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-bold text-[#0943A6] hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
