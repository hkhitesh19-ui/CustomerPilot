'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ChevronDown,
  CreditCard,
  Gift,
  Star,
  MessageSquare,
  Compass,
  QrCode as QrIcon,
  Users,
  Rocket,
  Sparkles,
  Menu,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

export function SiteHeader() {
  const [productsOpen, setProductsOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="no-underline flex-shrink-0 flex items-center">
          <BrandLogo size="sm" />
        </Link>

        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={productsOpen}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              Products <ChevronDown className="w-4 h-4 opacity-60" />
            </button>
            {productsOpen && (
              <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
                <Link href="/smart-digital-business-card" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5 text-cyan-600" /> Smart Digital Business Card</span>
                    <span className="text-[10px] bg-cyan-50 text-cyan-700 font-bold px-1.5 py-0.5 rounded-md">vCard + QR</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Contactless digital visiting card with 1-tap save &amp; ordering</span>
                </Link>
                <Link href="/whatsapp-digital-loyalty-card" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Gift className="w-3.5 h-3.5 text-amber-500" /> Digital Loyalty &amp; Stamps</span>
                    <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-1.5 py-0.5 rounded-md">VIP Club</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">WhatsApp stamp cards &amp; automatic repeat rewards</span>
                </Link>
                <Link href="/ai-google-review-qr-generator" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-emerald-500" /> Smart AI Google Reviews</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded-md">AI Drafts</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Post-purchase WhatsApp review counter QR Code</span>
                </Link>
                <Link href="/ai-google-review-autoreply" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5 text-indigo-500" /> 1-Click AI AutoReply</span>
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.5 rounded-md">1-Sec Publish</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Context-aware owner responses on Google Maps</span>
                </Link>
                <Link href="/rankpilot" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Compass className="w-3.5 h-3.5 text-blue-600" /> GBP Optimization (RankPilot AI)</span>
                    <span className="text-[10px] bg-blue-50 text-blue-700 font-extrabold px-1.5 py-0.5 rounded-md border border-blue-200">Top 3 Rank</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Local SEO &amp; Google Maps ranking automation</span>
                </Link>
                <Link href="/dashboard/DynamicQRStudio" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><QrIcon className="w-3.5 h-3.5 text-emerald-600" /> Dynamic QR Studio</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded-md">₹100/mo</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Self-hosted dynamic QR, zero paid APIs</span>
                </Link>
                <Link href="/whatsapp-group-booster" className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 transition">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-teal-600" /> WhatsApp Group Booster</span>
                    <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-1.5 py-0.5 rounded-md">₹299/mo</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Pre-redirect customer name &amp; phone capture</span>
                </Link>
                <Link href="/services/custom-website-development" className="flex flex-col p-2.5 rounded-xl hover:bg-indigo-50/70 transition border border-transparent hover:border-indigo-100">
                  <span className="text-xs font-bold text-slate-900 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Rocket className="w-3.5 h-3.5 text-indigo-600" /> Custom Website Development</span>
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 font-extrabold px-1.5 py-0.5 rounded-md">₹999+</span>
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">Business, eCommerce, Booking &amp; 3D Interactive sites</span>
                </Link>
                <div className="border-t border-slate-100 my-1 pt-1">
                  <Link href="/growth-os" className="flex flex-col p-2.5 rounded-xl bg-emerald-50/70 hover:bg-emerald-50 transition border border-emerald-100">
                    <span className="text-xs font-extrabold text-emerald-950 flex items-center justify-between">
                      <span>🚀 CustomerPilot Growth OS</span>
                      <span className="text-[9px] bg-emerald-500 text-slate-950 font-black px-1.5 py-0.5 rounded-full uppercase">SaaS</span>
                    </span>
                    <span className="text-[10px] text-emerald-800 font-medium mt-0.5">WhatsApp Loyalty, AI Google Reviews &amp; Smart POS</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              Solutions <ChevronDown className="w-4 h-4 opacity-60" />
            </button>
            {solutionsOpen && (
              <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
                <Link href="/all-services" className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50/70 hover:bg-emerald-100/70 transition text-xs font-bold text-emerald-800 mb-1">
                  📋 All 12 Services (Master Table)
                </Link>
                <Link href="/bakery-loyalty" className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-slate-50 transition text-xs font-semibold text-slate-800">
                  🍰 Bakery Loyalty Engine
                </Link>
                <Link href="/cafe-loyalty" className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-slate-50 transition text-xs font-semibold text-slate-800">
                  ☕ Cafe &amp; Coffee Cards
                </Link>
                <Link href="/restaurant-loyalty" className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-slate-50 transition text-xs font-semibold text-slate-800">
                  🍽️ Restaurant Retention
                </Link>
                <Link href="/salon-loyalty" className="flex items-center gap-2 p-2.5 rounded-xl hover:bg-slate-50 transition text-xs font-semibold text-slate-800">
                  💇 Salon &amp; Spa VIP Club
                </Link>
              </div>
            )}
          </div>

          <Link href="/services" className="px-3 py-2 rounded-lg text-sm font-bold text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 transition flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> All Services
          </Link>
          <Link href="/packages" className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            Packages
          </Link>
          <Link href="/services/custom-website-development" className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            Website Offers
          </Link>
          <Link href="/growth-os" className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            Growth OS
          </Link>
          <Link href="/pricing" className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            Pricing
          </Link>
          <Link href="/case-studies/cake-connection" className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            Case Study
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/login" className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 px-2 sm:px-3 py-1.5 rounded-lg transition">
            Sign In
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition focus:outline-hidden"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 space-y-3 shadow-xl">
          <Link href="/packages" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-50">
            Website Packages
          </Link>
          <Link href="/services/custom-website-development" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-50">
            Custom Website Offers
          </Link>
          <Link href="/growth-os" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-semibold text-emerald-700 rounded-lg hover:bg-emerald-50">
            CustomerPilot Growth OS
          </Link>
          <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-50">
            All Services
          </Link>
          <Link href="/all-services" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-bold text-emerald-700 rounded-lg hover:bg-emerald-50">
            12-Service Master Table
          </Link>
          <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-50">
            SaaS Pricing
          </Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-50">
            Contact Us
          </Link>
        </div>
      )}
    </header>
  )
}
