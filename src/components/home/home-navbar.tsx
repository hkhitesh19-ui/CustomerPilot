'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, MessageSquare, ArrowRight, Sparkles } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

interface HomeNavbarProps {
  onSelectQuote?: () => void
}

export function HomeNavbar({ onSelectQuote }: HomeNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Growth OS', href: '/growth-os' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Packages', href: '#packages' },
    { label: 'Custom Web', href: '/services/custom-website-development' },
    { label: 'Enquiry', href: '#enquiry' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full shadow-xs">
      {/* Top Utility Bar (otomarket-inspired royal blue bar with real clickable links) */}
      <div className="bg-[#0943A6] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+919033304707"
              className="inline-flex items-center gap-1.5 font-semibold text-white/95 hover:text-white transition"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-300" />
              <span>Call Us: +91 90333 04707</span>
            </a>
            <a
              href="https://wa.me/919033304707?text=Hi%20CustomerPilot%20Team%2C%20I%20want%20to%20build%20a%20high-converting%20website%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-emerald-300 hover:text-emerald-200 transition"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Quick Quote</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/growth-os"
              className="inline-flex items-center gap-1 text-[11px] font-bold bg-white/10 hover:bg-white/20 px-2.5 py-0.5 rounded-full text-cyan-200 transition"
            >
              <Sparkles className="w-3 h-3" />
              <span>Looking for Retention &amp; Loyalty SaaS? Visit Growth OS →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 flex items-center gap-2 no-underline">
            <BrandLogo size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-extrabold uppercase tracking-wider text-[#0943A6] hover:text-indigo-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-2 transition"
            >
              Client Login
            </Link>
            <a
              href="#enquiry"
              onClick={(e) => {
                if (onSelectQuote) {
                  e.preventDefault()
                  onSelectQuote()
                }
              }}
              className="inline-flex items-center gap-1.5 bg-[#0943A6] hover:bg-[#00329E] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-2 shadow-lg">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-bold text-[#0943A6] hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href="#enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-[#0943A6] text-white text-xs font-extrabold py-3 rounded-xl"
              >
                Get Free Website Quote →
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
