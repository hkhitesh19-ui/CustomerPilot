'use client'

import React, { useState, useMemo } from 'react'
import { Check, Sparkles, ArrowRight, Calculator, ShieldCheck, Gift } from 'lucide-react'

interface PricingAndEstimatorProps {
  onSelectPackage: (packageValue: string, estimatedRange?: string) => void
}

interface PricingTier {
  id: string
  packageValue: string
  name: string
  regularPrice: string
  offerPrice: string
  youSave: string
  delivery: string
  bestFor: string
  description: string
  popular?: boolean
  highlight3D?: boolean
  features: string[]
  ctaLabel: string
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'mini',
    packageValue: 'Mini Website (₹999)',
    name: 'Mini Website',
    regularPrice: '₹1,999',
    offerPrice: '₹999',
    youSave: 'Save ₹1,000 (50% OFF)',
    delivery: '3–5 Working Days · 100% Advance',
    bestFor: 'Individuals, freelancers, personal brands & small businesses',
    description:
      'A simple and affordable one-page website to establish an online presence and showcase essential business information.',
    features: [
      '1 custom responsive landing page',
      'Contact form, WhatsApp & Google Maps',
      'Basic SEO setup, SEO URLs & SSL',
      '3 Months Free Shared Hosting',
      '7 Days Bug-Fix Support · 1 Revision',
    ],
    ctaLabel: 'Select Mini (₹999)',
  },
  {
    id: 'starter',
    packageValue: 'Starter Website (₹2,999)',
    name: 'Starter Website',
    regularPrice: '₹5,999',
    offerPrice: '₹2,999',
    youSave: 'Save ₹3,000 (50% OFF)',
    delivery: '5–7 Working Days · 100% Advance',
    bestFor: 'Salons, clinics & pros needing a multi-page static site',
    description:
      '3–5 professional pages with gallery, Google Maps & WhatsApp — ideal when you do not need an Admin Panel.',
    features: [
      '3–5 professional responsive pages',
      'Image Gallery & Google Maps included',
      'Contact form, WhatsApp & Social links',
      'Basic SEO setup & SSL certificate',
      'No Admin Panel (developer-assisted edits)',
    ],
    ctaLabel: 'Select Starter (₹2,999)',
  },
  {
    id: 'business',
    packageValue: 'Business Website (₹4,999)',
    name: 'Business Website',
    regularPrice: '₹9,999',
    offerPrice: '₹4,999',
    youSave: 'Save ₹5,000 (50% OFF)',
    delivery: '7–10 Working Days · 100% Advance',
    bestFor: 'Restaurants, local businesses & startups wanting self-editing',
    description:
      'Dynamic 7–9 page website with CMS Admin Panel so you can update menus, photos, content & enquiries yourself.',
    popular: true,
    features: [
      '7–9 dynamic responsive pages',
      'CMS Admin Panel (Content, Image, Enquiry)',
      'Google Maps & Image Gallery included',
      '6 Months Free Hosting · Standard Security',
      '30 Days Bug-Fix Support · 2 Revisions',
    ],
    ctaLabel: 'Select Business (₹4,999)',
  },
  {
    id: 'professional',
    packageValue: 'Professional Website (₹7,999)',
    name: 'Professional Website',
    regularPrice: '₹15,999',
    offerPrice: '₹7,999',
    youSave: 'Save ₹8,000 (50% OFF)',
    delivery: '12–15 Working Days · 50% + 50%',
    bestFor: 'Growing businesses needing CMS, blog & product catalogs',
    description:
      'Includes an advanced website structure, CMS, blog management, and up to 50 enquiry-based product listings.',
    features: [
      '8–12 advanced responsive pages',
      'CMS + Blog Management + Monthly Backup',
      'Enquiry Catalog (Up to 50 Products)',
      '1 Year Free Domain (.com/.in) + 12M Hosting',
      '3 Months Bug-Fix Support · 2 Revisions',
    ],
    ctaLabel: 'Select Professional (₹7,999)',
  },
  {
    id: 'ecommerce',
    packageValue: 'E-commerce Website (₹14,999)',
    name: 'E-commerce Website',
    regularPrice: '₹29,999',
    offerPrice: '₹14,999',
    youSave: 'Save ₹15,000 (50% OFF)',
    delivery: '3–4 Weeks · 40% / 30% / 30%',
    bestFor: 'Businesses ready to sell products online',
    description:
      'Complete online shopping website with product catalog, cart, payment gateway, customer accounts, orders, inventory & coupons.',
    features: [
      'Up to 15 pages + Up to 500 Products*',
      'Cart, Checkout & Payment Gateway',
      'Orders, Inventory, Coupons & Invoices',
      '1 Year Free Domain + 12M Hosting + Weekly Backup',
      '6 Months Bug-Fix Support · 3 Revisions',
    ],
    ctaLabel: 'Select E-commerce (₹14,999)',
  },
  {
    id: '3d-interactive',
    packageValue: '3D Interactive Website (₹34,999)',
    name: '3D Interactive Website',
    regularPrice: '₹69,999',
    offerPrice: '₹34,999',
    youSave: 'Save ₹35,000 (50% OFF)',
    delivery: '4–6 Weeks · 40% / 30% / 30%',
    bestFor: 'Premium brands, product showcases & creative companies',
    description:
      'Custom 3D website featuring interactive elements, 3D animations, object rotation, scroll effects, and WebGL / Three.js development.',
    highlight3D: true,
    features: [
      '3–5 custom 3D WebGL / Three.js sections',
      'Up to 3 client-supplied 3D models*',
      'Interactive scroll & 3D object rotation',
      '6 Months Free Hosting · Advanced Security',
      '3 Months Bug-Fix Support · 3 Revisions',
    ],
    ctaLabel: 'Select 3D Website (₹34,999)',
  },
]

const ESTIMATOR_TYPES = [
  { id: 'mini', label: 'Mini Website (1 Page)', basePrice: 999, regularPrice: 1999, days: '3–5 Working Days', pkg: 'Mini Website (₹999)' },
  { id: 'starter', label: 'Starter Website (3–5 Pages, Static)', basePrice: 2999, regularPrice: 5999, days: '5–7 Working Days', pkg: 'Starter Website (₹2,999)' },
  { id: 'business', label: 'Business Website (7–9 Pages + CMS)', basePrice: 4999, regularPrice: 9999, days: '7–10 Working Days', pkg: 'Business Website (₹4,999)' },
  { id: 'professional', label: 'Professional Website (8–12 Pages)', basePrice: 7999, regularPrice: 15999, days: '12–15 Working Days', pkg: 'Professional Website (₹7,999)' },
  { id: 'ecommerce', label: 'E-commerce Website (Up to 500 Products)', basePrice: 14999, regularPrice: 29999, days: '3–4 Weeks', pkg: 'E-commerce Website (₹14,999)' },
  { id: '3d', label: '3D Interactive Website (WebGL/Three.js)', basePrice: 34999, regularPrice: 69999, days: '4–6 Weeks', pkg: '3D Interactive Website (₹34,999)' },
]

const ESTIMATOR_ADDONS = [
  { id: 'blog', label: 'Blog Module (Business / 3D)', price: 1500 },
  { id: 'cms3d', label: 'CMS Admin Panel (3D)', price: 4000 },
  { id: 'pro-cart', label: 'Cart & Checkout (Professional)', price: 6000 },
  { id: 'pg', label: 'Payment Gateway (Razorpay / PayU / Cashfree)', price: 2500 },
  { id: 'seo', label: 'Advanced SEO (On-page, 10 Keywords)', price: 3000 },
  { id: 'backup', label: 'Website Backup Setup (Annual)', price: 1000 },
  { id: 'multilang', label: 'Multi-language Support (1 Language)', price: 3000 },
  { id: 'logo', label: 'Logo Design', price: 1500 },
]

export function PricingAndEstimator({ onSelectPackage }: PricingAndEstimatorProps) {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('business')
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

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
    const subtotal = typeObj.basePrice + addonsTotal
    const gst = Math.round(subtotal * 0.18)
    const totalWithGst = subtotal + gst
    const savings = typeObj.regularPrice - typeObj.basePrice
    return {
      subtotal,
      gst,
      totalWithGst,
      savings,
      rangeLabel: `₹${subtotal.toLocaleString('en-IN')} + 18% GST (₹${totalWithGst.toLocaleString('en-IN')} total)`,
      days: typeObj.days,
      pkg: typeObj.pkg,
    }
  }, [selectedTypeId, selectedAddons])

  return (
    <section id="pricing" className="py-16 sm:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Christmas Offer Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-4 py-1.5 rounded-full border border-rose-200">
            <Gift className="w-3.5 h-3.5" />
            <span>🎄 Christmas Special Offers 2026 · Valid 15 Dec – 31 Dec 2026</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
            Final Christmas Offer Pricing — Up to 50% OFF
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            All prices are in <strong>INR (₹)</strong> and exclusive of <strong>18% GST</strong>. Christmas prices apply to orders confirmed with advance payment during the offer period.
          </p>
        </div>

        {/* 6 Christmas Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-5 flex flex-col justify-between transition relative ${
                tier.popular
                  ? 'border-2 border-indigo-600 bg-white shadow-2xl shadow-indigo-600/15'
                  : tier.highlight3D
                    ? 'border border-zinc-800 bg-zinc-950 text-white shadow-xl'
                    : 'border border-slate-200 bg-white shadow-sm hover:border-slate-300'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow whitespace-nowrap">
                  Most Popular · 50% OFF
                </div>
              )}
              {tier.highlight3D && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-zinc-950 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow whitespace-nowrap">
                  Custom WebGL / 3D
                </div>
              )}

              <div>
                <h3 className={`text-base font-extrabold ${tier.highlight3D ? 'text-white' : 'text-slate-900'}`}>
                  {tier.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2 flex-wrap">
                  <span className={`text-2xl sm:text-3xl font-black ${tier.highlight3D ? 'text-white' : 'text-slate-900'}`}>
                    {tier.offerPrice}
                  </span>
                  <span className={`text-xs line-through font-semibold ${tier.highlight3D ? 'text-zinc-500' : 'text-slate-400'}`}>
                    {tier.regularPrice}
                  </span>
                </div>

                <div className="mt-1.5 inline-block text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 border border-emerald-500/25">
                  {tier.youSave}
                </div>

                <p className={`text-[11px] font-semibold mt-2 ${tier.highlight3D ? 'text-indigo-300' : 'text-indigo-600'}`}>
                  {tier.delivery}
                </p>

                <p className={`text-[11px] mt-2 leading-relaxed ${tier.highlight3D ? 'text-zinc-300' : 'text-slate-600'}`}>
                  <strong className={tier.highlight3D ? 'text-white' : 'text-slate-800'}>Best For:</strong> {tier.bestFor}.
                </p>

                <ul className={`mt-4 space-y-2 border-t pt-3.5 ${tier.highlight3D ? 'border-white/10' : 'border-slate-100'}`}>
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-1.5 text-[11px] font-medium ${
                        tier.highlight3D ? 'text-zinc-200' : 'text-slate-700'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(tier.packageValue)}
                className={`select-package-btn mt-5 w-full py-2.5 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
                  tier.popular
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/25'
                    : tier.highlight3D
                      ? 'bg-white text-zinc-950 hover:bg-zinc-100'
                      : 'border-2 border-indigo-600 text-indigo-700 hover:bg-indigo-50 bg-white'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Section 4: Christmas Offer Savings Summary Strip */}
        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Christmas Offer Savings Summary (15 Dec – 31 Dec 2026)</span>
              </div>
              <p className="text-xs text-emerald-900/80 mt-1">
                All prices exclude 18% GST. Christmas offers cannot be combined with other discounts or coupons.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRICING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="bg-white border border-emerald-200 rounded-xl px-3 py-2 text-[11px]"
                >
                  <div className="font-bold text-slate-900">{tier.name}</div>
                  <div className="text-emerald-700 font-extrabold">
                    {tier.offerPrice}{' '}
                    <span className="text-slate-400 font-normal line-through">{tier.regularPrice}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AMC / Maintenance Plans Banner */}
        <div className="mt-6 rounded-2xl bg-slate-900 text-white p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                Optional Technical Support &amp; Annual Maintenance (AMC)
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                Business AMC: <strong>₹999/mo</strong> · Pro AMC: <strong>₹1,999/mo</strong> · E-commerce AMC: <strong>₹2,999/mo</strong> · Change Requests: <strong>₹500/hr</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectPackage('Business Website (₹4,999)', 'Business Website ₹4,999 + AMC Plan')}
            className="shrink-0 bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs px-5 py-2.5 rounded-xl transition"
          >
            Ask About AMC →
          </button>
        </div>

        {/* Interactive INR Website Cost & Add-on Estimator */}
        <div id="estimator" className="scroll-mt-24 mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                <Calculator className="w-3.5 h-3.5" />
                Interactive INR Cost &amp; Add-on Estimator
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Calculate Your Christmas Offer + Add-ons (+18% GST)
              </h3>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Select a Christmas package and any optional add-ons from our rate card to see your instant pre-GST &amp; total estimate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                  1. Choose Christmas Offer Package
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
                          ₹{t.basePrice.toLocaleString('en-IN')} (Reg. ₹{t.regularPrice.toLocaleString('en-IN')}) · {t.days}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                  2. Optional Add-ons (Rate Card)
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
                            +₹{addon.price.toLocaleString('en-IN')}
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

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimated Subtotal (Excl. GST)
                </p>
                <div className="text-3xl sm:text-4xl font-black text-indigo-600 mt-1">
                  ₹{estimate.subtotal.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-emerald-700 mt-1 font-bold">
                  Christmas Savings on Base Package: ₹{estimate.savings.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Selected Package:</span>
                  <strong className="text-slate-900">{estimate.pkg}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>18% GST:</span>
                  <strong className="text-slate-900">₹{estimate.gst.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-sm">
                  <span className="font-bold text-slate-900">Total Payable (Incl. GST):</span>
                  <strong className="text-indigo-700 font-black">
                    ₹{estimate.totalWithGst.toLocaleString('en-IN')}
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery Timeline:</span>
                  <strong className="text-slate-900">{estimate.days}</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(estimate.pkg, estimate.rangeLabel)}
                className="w-full py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm transition shadow-md flex items-center justify-center gap-2"
              >
                <span>Lock In This Estimate &amp; Book</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
