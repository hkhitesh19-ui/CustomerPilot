'use client'

import React, { useState, useMemo } from 'react'
import { Check, Sparkles, ArrowRight, Calculator, ShieldCheck } from 'lucide-react'

interface PricingAndEstimatorProps {
  onSelectPackage: (packageValue: string, estimatedRange?: string) => void
}

interface PricingTier {
  id: string
  packageValue: string
  name: string
  price: string
  billingNote: string
  description: string
  popular?: boolean
  features: string[]
  saasBonus: string
  ctaLabel: string
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    packageValue: 'Starter Website ($499)',
    name: 'Starter Website',
    price: '$499',
    billingNote: 'One-time project · Launch in 5–7 days',
    description: 'Ideal for solo pros, local shops & service providers needing a fast, high-converting 1-page presence.',
    features: [
      'Custom 1-page conversion layout',
      'Mobile-responsive & 95+ speed',
      'Click-to-call & WhatsApp CTA',
      'Qualified lead capture form',
      'Basic on-page SEO & SSL setup',
    ],
    saasBonus: 'Bonus: Smart Digital Business Card included',
    ctaLabel: 'Select Starter ($499)',
  },
  {
    id: 'growth-pro',
    packageValue: 'Business Website ($999)',
    name: 'Growth Pro (Business)',
    price: '$999',
    billingNote: 'One-time project · Launch in 7–14 days',
    description: 'Our most popular growth package for established local businesses, clinics & multi-service brands.',
    popular: true,
    features: [
      '5–7 custom conversion pages',
      'Custom UI/UX & Local SEO Schema',
      'CMS / Admin panel for easy edits',
      'Booking or WhatsApp lead routing',
      'GA4 analytics & speed optimization',
    ],
    saasBonus: 'Bonus: Digital Card + AI Review QR + 1-Click Auto-Reply Setup',
    ctaLabel: 'Select Growth Pro ($999)',
  },
  {
    id: 'ecommerce',
    packageValue: 'eCommerce Website ($1,499)',
    name: 'eCommerce Store',
    price: '$1,499',
    billingNote: 'One-time project · Launch in 14–21 days',
    description: 'Built for D2C brands, retailers & restaurants selling products or custom orders online.',
    features: [
      'Full product catalog & variants',
      'Cart, checkout & inventory management',
      'Stripe / Razorpay / Apple Pay setup',
      'Order management & WhatsApp alerts',
      'Category SEO & conversion upsells',
    ],
    saasBonus: 'Bonus: Digital Card + AI Review QR + Dynamic QR Standee Pack',
    ctaLabel: 'Select eCommerce ($1,499)',
  },
  {
    id: 'custom-app',
    packageValue: 'Custom Web Application (Custom Quote)',
    name: 'Custom Web App / SaaS',
    price: 'Custom Quote',
    billingNote: 'Scoped proposal · Milestone delivery',
    description: 'For startups, marketplaces, client/dealer portals & 3D scroll-driven interactive brand experiences.',
    features: [
      'Custom SaaS / marketplace architecture',
      'Role-based dashboards & permissions',
      'PostgreSQL / Supabase & API integrations',
      '3D scroll-driven & animated brand UI',
      'Dedicated technical roadmap & SLA',
    ],
    saasBonus: 'Bonus: Full CustomerPilot Growth OS API Integration',
    ctaLabel: 'Request Custom Quote',
  },
]

const ESTIMATOR_TYPES = [
  { id: 'landing', label: '1-Page / Landing Site', basePrice: 499, days: '5–7 days', pkg: 'Starter Website ($499)' },
  { id: 'business', label: '5–7 Page Business Site', basePrice: 999, days: '7–14 days', pkg: 'Business Website ($999)' },
  { id: 'ecommerce', label: 'eCommerce / Online Store', basePrice: 1499, days: '14–21 days', pkg: 'eCommerce Website ($1,499)' },
  { id: 'webapp', label: 'Custom Web App / SaaS / 3D', basePrice: 2800, days: '3–6 weeks', pkg: 'Custom Web Application (Custom Quote)' },
]

const ESTIMATOR_ADDONS = [
  { id: 'booking', label: 'Appointment Booking / Calendar Sync', price: 200 },
  { id: 'cms', label: 'Custom CMS / Blog & Admin Panel', price: 180 },
  { id: 'motion3d', label: '3D Scroll-Driven & Animated Hero', price: 350 },
  { id: 'growthos', label: 'CustomerPilot AI Reviews + WhatsApp Routing', price: 0, badge: 'Free Bonus' },
]

export function PricingAndEstimator({ onSelectPackage }: PricingAndEstimatorProps) {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('business')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['growthos'])

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const estimate = useMemo(() => {
    const typeObj = ESTIMATOR_TYPES.find((t) => t.id === selectedTypeId) || ESTIMATOR_TYPES[1]
    const addonsTotal = ESTIMATOR_ADDONS.reduce((sum, addon) => {
      return selectedAddons.includes(addon.id) ? sum + addon.price : sum
    }, 0)
    const min = typeObj.basePrice + addonsTotal
    const max = Math.round((min * 1.25) / 50) * 50
    return {
      min,
      max,
      rangeLabel: `$${min.toLocaleString()} – $${max.toLocaleString()}`,
      days: typeObj.days,
      pkg: typeObj.pkg,
    }
  }, [selectedTypeId, selectedAddons])

  return (
    <section id="pricing" className="py-16 sm:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Price Anchoring Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
            Transparent Flat Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
            Agency-Grade Websites Without the $3,000–$5,000 Agency Price Tag
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Typical US web agencies charge <strong>$3,000–$5,000+</strong> and take 6+ weeks. Lock in flat, transparent pricing with CustomerPilot SaaS growth bonuses included.
          </p>
        </div>

        {/* 4 Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition relative ${
                tier.popular
                  ? 'border-2 border-indigo-600 bg-white shadow-2xl shadow-indigo-600/15'
                  : 'border border-slate-200 bg-white shadow-sm hover:border-slate-300'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{tier.name}</h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900">{tier.price}</span>
                </div>
                <p className="text-[11px] font-semibold text-indigo-600 mt-1">{tier.billingNote}</p>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">{tier.description}</p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-[11px] font-bold text-emerald-800 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tier.saasBonus}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(tier.packageValue)}
                className={`select-package-btn mt-6 w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-1.5 ${
                  tier.popular
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25'
                    : 'border-2 border-indigo-600 text-indigo-700 hover:bg-indigo-50 bg-white'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* $79/month Care Plan Banner */}
        <div className="mt-8 rounded-2xl bg-slate-900 text-white p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                Optional Ongoing Care Plan · $79 / month
              </div>
              <p className="text-sm font-bold text-white mt-0.5">
                Managed cloud hosting, SSL, uptime monitoring, monthly content updates &amp; priority WhatsApp support.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectPackage('Business Website ($999)', '$999 + $79/mo Care Plan')}
            className="shrink-0 bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs px-5 py-2.5 rounded-xl transition"
          >
            Include Care Plan →
          </button>
        </div>

        {/* Interactive Website Cost & Scope Estimator */}
        <div id="estimator" className="scroll-mt-24 mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                <Calculator className="w-3.5 h-3.5" />
                Interactive Website Cost Estimator
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Estimate Your Project Scope &amp; Budget in 10 Seconds
              </h3>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Select your core build type and optional capabilities to see an instant estimated range before requesting your free proposal.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                  1. Choose Website Type
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ESTIMATOR_TYPES.map((t) => {
                    const active = selectedTypeId === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTypeId(t.id)}
                        className={`p-4 rounded-xl border text-left transition ${
                          active
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-extrabold">{t.label}</div>
                        <div className={`text-[11px] mt-1 ${active ? 'text-indigo-100' : 'text-slate-500'}`}>
                          Base from ${t.basePrice.toLocaleString()} · {t.days}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                  2. Add Capabilities (Optional)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ESTIMATOR_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id)
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-xl border text-left transition flex items-start justify-between gap-2 ${
                          checked
                            ? 'bg-indigo-50 border-indigo-500 text-indigo-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold">{addon.label}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {addon.badge ? addon.badge : `+$${addon.price}`}
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                            checked ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {checked ? '✓' : '+'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimated Project Investment
                </p>
                <div className="text-3xl sm:text-4xl font-black text-indigo-600 mt-1">
                  {estimate.rangeLabel}
                </div>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Estimated Timeline: <strong>{estimate.days}</strong>
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Recommended Tier:</span>
                  <strong className="text-slate-900">{estimate.pkg}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>48-Hr Free Demo:</span>
                  <strong className="text-emerald-600">Included ($0)</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(estimate.pkg, estimate.rangeLabel)}
                className="w-full py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm transition shadow-md flex items-center justify-center gap-2"
              >
                <span>Lock In This Estimate &amp; Get Free Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
