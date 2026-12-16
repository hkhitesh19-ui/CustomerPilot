'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import {
  Check, ArrowRight, MessageSquare, Phone, Shield, Sparkles,
  CheckCircle2, Loader2, ExternalLink
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

const PACKAGES = [
  {
    id: 'Mini Website (₹999)',
    name: 'Mini Website',
    regular: '₹1,999',
    offer: '₹999',
    badge: '50% OFF',
    bestFor: 'Personal brands, freelancers & 1-page launch',
    features: [
      '1 High-Converting Landing Page',
      'Mobile, Tablet & Desktop Responsive',
      'Contact Form + WhatsApp Integration',
      'Google Maps & Social Links',
      'Basic SEO + SSL + 3 Months Hosting',
    ],
    featured: false,
  },
  {
    id: 'Starter Website (₹2,999)',
    name: 'Starter Website',
    regular: '₹5,999',
    offer: '₹2,999',
    badge: '50% OFF',
    bestFor: 'Salons, clinics & local businesses',
    features: [
      '3–5 Professional Pages',
      'Image Gallery + Google Maps Integration',
      'WhatsApp & Contact Enquiry Form',
      'Basic On-Page SEO Setup',
      'SSL Certificate + Mobile Responsive',
    ],
    featured: false,
  },
  {
    id: 'Business Website (₹4,999)',
    name: 'Business Website',
    regular: '₹9,999',
    offer: '₹4,999',
    badge: 'MOST POPULAR',
    bestFor: 'Restaurants, agencies & self-managed SMBs',
    features: [
      '5–9 Pages + Full CMS Admin Panel',
      'Edit Content, Images & Enquiries Yourself',
      'WhatsApp + Social + Maps Integration',
      '6 Months Free Hosting + 30-Day Bug Fix',
      '7–10 Working Days Delivery',
    ],
    featured: true,
  },
  {
    id: 'Professional Website (₹7,999)',
    name: 'Professional Website',
    regular: '₹15,999',
    offer: '₹7,999',
    badge: 'GROWTH TIER',
    bestFor: 'Growing brands needing catalog & blog',
    features: [
      '8–12 Pages + Advanced CMS & Blog',
      'Enquiry-Based Catalog (Up to 50 Products)',
      '1 Year Free Domain (.com/.in) + Hosting',
      'Monthly Backup + 3 Months Bug-Fix Support',
      '12–15 Working Days Delivery',
    ],
    featured: false,
  },
  {
    id: 'E-commerce Website (₹14,999)',
    name: 'E-commerce Website',
    regular: '₹29,999',
    offer: '₹14,999',
    badge: 'ONLINE STORE',
    bestFor: 'D2C brands & retail stores selling online',
    features: [
      'Up to 15 Pages + 500 Products Catalog',
      'Shopping Cart, Checkout & Payment Gateway',
      'Order, Inventory, Coupons & Invoice System',
      '1 Year Free Domain + Hosting + Weekly Backup',
      '6 Months Bug-Fix Support',
    ],
    featured: false,
  },
  {
    id: '3D Interactive Website (₹34,999)',
    name: '3D Interactive Website',
    regular: '₹69,999',
    offer: '₹34,999',
    badge: 'PREMIUM 3D',
    bestFor: 'Flagship brands & immersive product launches',
    features: [
      'Custom WebGL / Three.js 3D Experience',
      'Up to 3 Interactive 3D Product Models',
      'Scroll-Driven 3D Animations & Rotation',
      'Mobile-Responsive 3D + Performance Tuned',
      '6 Months Hosting + 3 Months Support',
    ],
    featured: false,
  },
]

export function HomePackagesAndFooter() {
  const [selectedPkg, setSelectedPkg] = useState('Business Website (₹4,999)')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [businessOrMapsUrl, setBusinessOrMapsUrl] = useState('')
  const [details, setDetails] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [submittedId, setSubmittedId] = useState('')
  const nameInputRef = useRef<HTMLInputElement | null>(null)

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPkg(pkgId)
    const el = document.getElementById('enquiry')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setTimeout(() => {
      nameInputRef.current?.focus()
    }, 450)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/pricing/website-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          contact,
          businessOrMapsUrl,
          packageType: selectedPkg,
          details,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please try again.')
      } else {
        setSubmittedId(data.inquiryId || 'CONFIRMED')
      }
    } catch {
      setErrorMsg('Network error. Please retry or message us directly on WhatsApp.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* 9. PRICING / PACKAGES — "Select The Best Plan For Your Website" */}
      <section
        id="packages"
        className="py-16 bg-gradient-to-br from-[#EEF0FF] via-[#E5E9FF] to-[#F3EFFF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0943A6] text-white text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Christmas Special Offer · 15–31 Dec 2026 (Up to 50% OFF)</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              Select The Best Plan For Your Website
            </h2>
            <p className="text-xs sm:text-sm text-slate-700">
              All prices in INR (exclusive of 18% GST). Real clickable WhatsApp &amp; instant quote
              buttons — zero hidden charges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl bg-white overflow-hidden flex flex-col justify-between transition-all ${
                  pkg.featured
                    ? 'border-2 border-[#0943A6] shadow-xl ring-4 ring-[#0943A6]/10'
                    : 'border border-slate-200 shadow-sm hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Navy Card Header (otomarket-inspired high contrast header) */}
                  <div className="bg-[#0B123D] text-white p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                        {pkg.badge}
                      </span>
                      <span className="text-xs text-slate-400 line-through">{pkg.regular}</span>
                    </div>
                    <h3 className="text-xl font-black mt-3">{pkg.name}</h3>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-black text-cyan-300">{pkg.offer}</span>
                      <span className="text-[11px] text-slate-300">+ 18% GST</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-2">{pkg.bestFor}</p>
                  </div>

                  {/* Feature List */}
                  <ul className="p-6 space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Real Clickable Actions */}
                <div className="px-6 pb-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.id)}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#0943A6] hover:bg-[#00329E] text-white shadow-md'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>Select &amp; Get Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`https://wa.me/919033304707?text=${encodeURIComponent(
                      `Hi CustomerPilot Team, I am interested in the ${pkg.id} Christmas Offer package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/services/custom-website-development"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#0943A6] text-slate-900 font-extrabold text-xs sm:text-sm shadow-xs transition"
            >
              <span>View Complete 6-Tier Feature Matrix, Add-on Rate Card &amp; Terms</span>
              <ExternalLink className="w-4 h-4 text-[#0943A6]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. GROWTH OS ECOSYSTEM STRIP (Bridges Website Visitors to /growth-os) */}
      <section className="bg-white py-12 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
              Why CustomerPilot Websites Convert Better
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Every Website Can Plug Directly Into CustomerPilot Growth OS
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Need WhatsApp Loyalty Stamp Cards, AI 5-Star Google Review QR, 1-Click AutoReply, or
              RankPilot Google Maps SEO along with your website? Explore our full Retention SaaS
              suite.
            </p>
          </div>
          <Link
            href="/growth-os"
            className="shrink-0 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md transition"
          >
            <span>Explore CustomerPilot Growth OS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 11. INLINE PROJECT INQUIRY FORM (#enquiry) */}
      <section id="enquiry" className="bg-[#F4F5FA] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-7 sm:p-10 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-black uppercase tracking-widest text-[#0943A6]">
                48-Hour Free Blueprint &amp; Custom Proposal
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Tell Us About Your Website Project
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Select your package or describe your custom requirements — we will share a clear
                roadmap, timeline &amp; exact quote.
              </p>
            </div>

            {submittedId ? (
              <div
                role="status"
                className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3"
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-black text-emerald-950">
                  Inquiry Confirmed! Reference: {submittedId}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-800">
                  We received your request for <strong>{selectedPkg}</strong>. Our engineering team
                  will contact you shortly on <strong>{contact}</strong>.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/919033304707?text=${encodeURIComponent(
                      `Hi CustomerPilot, my inquiry ID is ${submittedId} for ${selectedPkg} (${businessOrMapsUrl}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-5 py-2.5 rounded-xl"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Fast-Track on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedId('')
                      setName('')
                      setContact('')
                      setBusinessOrMapsUrl('')
                      setDetails('')
                    }}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 underline"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="home-inq-name"
                      className="block text-xs font-bold text-slate-800 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="home-inq-name"
                      ref={nameInputRef}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Patel"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0943A6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-inq-contact"
                      className="block text-xs font-bold text-slate-800 mb-1.5"
                    >
                      WhatsApp Number or Email *
                    </label>
                    <input
                      id="home-inq-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="e.g. +91 98XXXXXXXX or email"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0943A6]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="home-inq-biz"
                      className="block text-xs font-bold text-slate-800 mb-1.5"
                    >
                      Business Name / Google Maps Link *
                    </label>
                    <input
                      id="home-inq-biz"
                      type="text"
                      required
                      value={businessOrMapsUrl}
                      onChange={(e) => setBusinessOrMapsUrl(e.target.value)}
                      placeholder="e.g. Apex Dental Clinic, Vadodara"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0943A6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-inq-pkg"
                      className="block text-xs font-bold text-slate-800 mb-1.5"
                    >
                      Select Website Package *
                    </label>
                    <select
                      id="home-inq-pkg"
                      value={selectedPkg}
                      onChange={(e) => setSelectedPkg(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#0943A6]"
                    >
                      {PACKAGES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.id}
                        </option>
                      ))}
                      <option value="Custom SaaS / Marketplace Quote">
                        Custom SaaS / Marketplace Quote
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="home-inq-details"
                    className="block text-xs font-bold text-slate-800 mb-1.5"
                  >
                    Project Requirements (Optional)
                  </label>
                  <textarea
                    id="home-inq-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Pages needed, features, payment gateway, 3D models, or timeline..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0943A6]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0943A6] hover:bg-[#00329E] disabled:opacity-60 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Get My Free Website Proposal</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 12. PRE-FOOTER CTA BANNER ("Do you have a project in your mind?") */}
      <section className="bg-gradient-to-r from-[#07153B] via-[#0B2563] to-[#083D6B] text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black">
            Do you have a project in your mind?
          </h2>
          <p className="text-xs sm:text-sm text-cyan-100 max-w-xl mx-auto">
            Let&apos;s turn your business idea into a high-converting website &amp; automated sales
            machine.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 bg-white text-[#0943A6] hover:bg-cyan-50 font-black text-xs sm:text-sm px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              <span>CONTACT US</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/919033304707?text=Hi%20CustomerPilot%2C%20I%20have%20a%20website%20project%20in%20mind."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 13. FOOTER (4-Column Dark Footer linking Website Studio + Growth OS) */}
      <footer className="bg-slate-950 text-slate-400 pt-14 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block bg-white px-3 py-1.5 rounded-xl no-underline"
            >
              <BrandLogo size="sm" />
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              CustomerPilot builds premium websites &amp; custom sales machines engineered for
              leads, online orders, and automated customer retention.
            </p>
            <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              <span>Vadodara, Gujarat · Serving India &amp; Global Clients</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Website Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/services/custom-website-development" className="hover:text-cyan-300">
                  Custom Website Development
                </Link>
              </li>
              <li>
                <a href="#packages" className="hover:text-cyan-300">
                  Christmas 2026 INR Packages
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-cyan-300">
                  Recent Websites &amp; Demos
                </a>
              </li>
              <li>
                <a href="#enquiry" className="hover:text-cyan-300">
                  Request Free Blueprint
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Growth OS SaaS
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/growth-os" className="text-emerald-400 font-bold hover:text-emerald-300">
                  CustomerPilot Growth OS (Main)
                </Link>
              </li>
              <li>
                <Link href="/customerpilot-complete" className="hover:text-cyan-300">
                  CustomerPilot Complete Suite
                </Link>
              </li>
              <li>
                <Link href="/rankpilot" className="hover:text-cyan-300">
                  RankPilot AI (Google Maps SEO)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-cyan-300">
                  SaaS Retention Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Contact &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="tel:+919033304707" className="hover:text-cyan-300">
                  Call: +91 90333 04707
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919033304707"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-bold hover:text-emerald-300"
                >
                  WhatsApp Support (Mon–Sat)
                </a>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-300">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-cyan-300">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>© {new Date().getFullYear()} CustomerPilot. All Rights Reserved.</span>
          <span>Websites + Sales Machines + Growth OS</span>
        </div>
      </footer>

      {/* 14. FLOATING WHATSAPP & CALL CONVERSION WIDGETS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5">
        <a
          href="tel:+919033304707"
          aria-label="Call CustomerPilot"
          className="w-12 h-12 rounded-full bg-[#0943A6] hover:bg-[#00329E] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          href="https://wa.me/919033304707?text=Hi%20CustomerPilot%20Team%2C%20I%20want%20to%20build%20a%20custom%20website."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </div>
    </>
  )
}
