'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowRight, Shield, MessageSquare } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

interface SiteShellProps {
  children: React.ReactNode
  onQuoteClick?: () => void
}

const NAV_LINKS = [
  { label: 'Services', href: '#categories' },
  { label: 'Live Demos', href: '#demos' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'How It Works', href: '#process' },
  { label: 'FAQs', href: '#faqs' },
]

export function SiteShell({ children, onQuoteClick }: SiteShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 shrink-0" onClick={handleNavClick}>
              <BrandLogo size="sm" />
            </Link>
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-bold text-indigo-700">
              Web &amp; Growth Studio
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600" aria-label="Main Navigation">
            <Link href="/" className="hover:text-slate-900 transition">
              Home
            </Link>
            <Link href="/services" className="hover:text-slate-900 transition">
              All Services
            </Link>
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-indigo-600 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="hidden sm:inline-flex text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg transition"
            >
              Sign In
            </Link>
            <a
              href="#inquiry-form"
              onClick={() => {
                handleNavClick()
                onQuoteClick?.()
              }}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-sm shadow-indigo-600/20 transition"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
            <Link
              href="/"
              onClick={handleNavClick}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={handleNavClick}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              All Services
            </Link>
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <Link
                href="/contact"
                onClick={handleNavClick}
                className="text-xs font-semibold text-slate-600 px-3 py-2"
              >
                Contact Support
              </Link>
              <Link
                href="/login"
                onClick={handleNavClick}
                className="text-xs font-bold text-indigo-600 px-3 py-2"
              >
                Merchant Sign In →
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <BrandLogo size="sm" />
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                Website Development &amp; Growth Partner for US &amp; global local businesses, D2C brands, and SaaS teams. Built for speed, SEO, and booked revenue.
              </p>
              <a
                href="https://wa.me/919033304707?text=Hi%20CustomerPilot%20Team%2C%20I%20would%20like%20to%20discuss%20a%20custom%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-950/60 hover:bg-emerald-900/60 px-3.5 py-2 rounded-xl border border-emerald-500/30 transition"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Desk: +91 90333 04707</span>
              </a>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-3">Website Solutions</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#categories" className="hover:text-white transition">Business &amp; Lead Gen Sites</a></li>
                <li><a href="#categories" className="hover:text-white transition">eCommerce &amp; Online Stores</a></li>
                <li><a href="#categories" className="hover:text-white transition">Booking &amp; Automation</a></li>
                <li><a href="#categories" className="hover:text-white transition">Custom Web Apps &amp; SaaS</a></li>
                <li><a href="#demos" className="hover:text-white transition">Interactive Live Demos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-3">CustomerPilot Platform</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><Link href="/services" className="hover:text-white transition">All 10 Growth Services</Link></li>
                <li><Link href="/rankpilot" className="hover:text-white transition">RankPilot AI (Local SEO)</Link></li>
                <li><Link href="/ai-google-review-qr-generator" className="hover:text-white transition">Smart AI Google Reviews</Link></li>
                <li><Link href="/whatsapp-digital-loyalty-card" className="hover:text-white transition">WhatsApp Loyalty Cards</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition">SaaS Pricing &amp; Combos</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-3">Company &amp; Policies</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><Link href="/contact" className="hover:text-white transition">Contact &amp; Support</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link></li>
                <li><Link href="/security" className="hover:text-white transition">Security &amp; Architecture</Link></li>
                <li><span className="text-slate-500">support@customerpilot.in</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span>© {new Date().getFullYear()} CustomerPilot Technologies. Serving USA, India &amp; Global SMBs.</span>
            </div>
            <span className="text-slate-400 font-medium">Mon–Sat · 48-Hour Free Demo Turnaround</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
