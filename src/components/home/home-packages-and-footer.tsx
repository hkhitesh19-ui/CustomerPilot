'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import {
  Check, ChevronRight, MessageSquare, Phone, CheckCircle2, Loader2,
  ArrowRight, Star, Facebook, Instagram, Linkedin
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

const FLAGSHIP_PLANS = [
  {
    id: 'Business Website (₹4,999)',
    titleLine1: 'DYNAMIC',
    titleLine2: 'WEBSITE',
    sub: 'PLAN · ₹4,999',
    regular: '₹9,999',
    features: [
      'CMS Admin Panel',
      'Mobile Responsive',
      '7–9 Professional Pages',
      'Enquiry Management',
      'All Pages Editable',
      'Click to Call & WhatsApp',
      'Image & Content Management',
      '6 Months Free Hosting',
      '30 Days Bug-Fix Support',
      'SSL Certificate & Basic SEO',
      '7–10 Working Days Delivery',
    ],
  },
  {
    id: 'E-commerce Website (₹14,999)',
    titleLine1: 'E-COMMERCE',
    titleLine2: 'WEBSITE',
    sub: 'PLAN · ₹14,999',
    regular: '₹29,999',
    features: [
      'Admin Panel & Up to 500 Products',
      'Customer Registration (Login/Signup)',
      'Customer Invoicing & Tax Ready',
      'Order & Inventory Management',
      'Discount & Coupon System',
      'Online Payment Gateway (Razorpay)',
      'COD Payment & Shipping Sync',
      'Cart, Checkout & Wishlist',
      'Product Search & Filters',
      '1 Year Free Domain + Hosting',
      '6 Months Bug-Fix Support',
    ],
  },
  {
    id: '3D Interactive Website (₹34,999)',
    titleLine1: '3D & SALES',
    titleLine2: 'MACHINE',
    sub: 'PLAN · ₹34,999',
    regular: '₹69,999',
    features: [
      'Custom 3D WebGL / Three.js Design',
      'Interactive 3D Product Models (Up to 3)',
      'Scroll-Driven 3D Animations',
      '3D Object Rotation & Effects',
      'Mobile Responsive 3D Tuning',
      'Performance Optimization',
      'WhatsApp & Lead Funnel Sync',
      'Growth OS Ready (Loyalty + Reviews)',
      '6 Months Free Hosting',
      '3 Months Bug-Fix Support',
      '4–6 Weeks Delivery Timeline',
    ],
  },
]

const OTHER_TIERS = [
  { id: 'Mini Website (₹999)', label: 'Mini Website — ₹999 (1 Page)' },
  { id: 'Starter Website (₹2,999)', label: 'Starter Website — ₹2,999 (3–5 Pages)' },
  { id: 'Professional Website (₹7,999)', label: 'Professional Website — ₹7,999 (8–12 Pages + 50 Catalog)' },
]

const CUSTOMER_BADGES = [
  'Cake Connection',
  'Maw & Paw',
  'Aakar Graphics',
  'Shreenath Dairy',
  'Suvarna Jewellery',
  'Vinayak Jewels',
  'Manikyaa Boutique',
  'Aura Dental Clinic',
  'Royal Kitchen',
  'Klassy Kreations',
  'Sportology',
  'Nature’s Lap',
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
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => nameInputRef.current?.focus(), 450)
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
        setErrorMsg(data.error || 'Could not submit inquiry.')
      } else {
        setSubmittedId(data.inquiryId || 'CONFIRMED')
      }
    } catch {
      setErrorMsg('Network error. Please retry or message us on WhatsApp.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* 9. SELECT THE BEST PLAN FOR YOUR WEBSITE (Ditto otomarket.in 3-column pastel purple-blue gradient cards) */}
      <section
        id="packages"
        className="py-16 bg-gradient-to-br from-[#DCD8FF] via-[#CED8FF] to-[#E6DCFF]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-black">
              Select The Best Plan For Your Website
            </h2>
            <div className="w-36 h-[3px] bg-black mx-auto mt-3" />
            <p className="text-xs sm:text-sm font-bold text-[#0B123D] mt-3">
              Christmas Special Offer (15–31 Dec 2026) · Up to 50% OFF · Excl. 18% GST
            </p>
          </div>

          {/* 3 Vertical Comparison Cards (Ditto otomarket.in Navy Header + Orange Title + Chevron Rows + Green WhatsApp Button) */}
          <div className="grid md:grid-cols-3 gap-7 items-stretch">
            {FLAGSHIP_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="relative bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between border border-slate-200"
              >
                <div>
                  {/* Dark Navy Curved Top Header */}
                  <div className="bg-[#0B123D] text-white px-6 pt-6 pb-8 rounded-b-[42px] text-center relative">
                    <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-2">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                    </div>
                    <h3 className="text-2xl font-black tracking-tight leading-none">
                      {plan.titleLine1}
                    </h3>
                    <p className="text-2xl font-black text-[#FF9800] tracking-tight leading-tight mt-0.5">
                      {plan.titleLine2}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-extrabold">
                      <span className="text-cyan-300">{plan.sub}</span>
                      <span className="text-slate-400 line-through">{plan.regular}</span>
                    </div>
                  </div>

                  {/* White Checklist Rows with Chevron (Ditto otomarket.in) */}
                  <ul className="px-5 py-4 divide-y divide-slate-100">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="py-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[#0B123D] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{feat}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom White Base + Diagonal Corner Ribbon + Floating Green WHATSAPP ENQUIRY Pill (Ditto otomarket.in) */}
                <div className="relative bg-white px-5 pt-2 pb-6 text-center space-y-2 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-10 w-28 h-28 bg-[#0B123D] rotate-45 border-t-4 border-[#FF9800]"
                  />
                  <a
                    href={`https://wa.me/919033304707?text=${encodeURIComponent(
                      `Hi CustomerPilot Team, I want to enquire about ${plan.id}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full bg-[#277128] hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider shadow-md transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WHATSAPP ENQUIRY</span>
                  </a>
                  <div className="relative z-10">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(plan.id)}
                      className="text-[11px] font-bold text-[#0943A6] hover:underline cursor-pointer"
                    >
                      Or Select &amp; Submit Enquiry Below ↓
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compact Row for Mini ₹999, Starter ₹2,999 & Pro ₹7,999 + Full Comparison Link */}
          <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black text-[#0B123D] uppercase mr-1">
                More INR Tiers:
              </span>
              {OTHER_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleSelectPackage(tier.id)}
                  className="text-xs font-bold bg-[#E8E8FC] hover:bg-[#0943A6] hover:text-white text-[#0943A6] px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  {tier.label}
                </button>
              ))}
            </div>
            <Link
              href="/services/custom-website-development"
              className="text-xs font-black text-[#0943A6] hover:underline flex items-center gap-1"
            >
              <span>Full Feature Table &amp; Terms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. OUR CUSTOMERS LOGO WALL (Ditto otomarket.in) */}
      <section className="bg-white py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-black">Our Customers</h2>
            <div className="w-28 h-[3px] bg-black mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {CUSTOMER_BADGES.map((brand) => (
              <div
                key={brand}
                className="h-16 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center px-3 text-center text-xs font-black text-slate-700 shadow-2xs"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. PAYMENT MODE SECTION (Ditto otomarket.in #E8E8FC 5-card row) */}
      <section className="bg-[#E8E8FC] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-black">Payment Mode</h2>
            <div className="w-28 h-[3px] bg-black mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 text-xs space-y-1">
              <p className="font-black text-[#0943A6] uppercase">Bank / Invoice</p>
              <p className="font-bold text-slate-900">CustomerPilot Studio</p>
              <p className="text-slate-600">GST-Ready Invoice</p>
              <p className="text-slate-600">NEFT / IMPS / RTGS</p>
            </div>
            {['Paytm', 'Google Pay', 'PhonePe', 'UPI'].map((method) => (
              <div
                key={method}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center"
              >
                <p className="text-base font-black text-[#0943A6]">{method}</p>
                <p className="text-xs font-bold text-slate-700 mt-1">+91 90333 04707</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. INLINE ENQUIRY FORM (#enquiry) */}
      <section id="enquiry" className="bg-white py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-9 shadow-md space-y-5">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl font-black text-black">Quick Website Enquiry</h2>
              <div className="w-24 h-[3px] bg-black mx-auto" />
              <p className="text-xs text-slate-600 pt-1">
                Submit your requirement for a free proposal &amp; 48-hour demo.
              </p>
            </div>

            {submittedId ? (
              <div
                role="status"
                className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2"
              >
                <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                <p className="text-base font-black text-emerald-950">
                  Inquiry Confirmed! Ref: {submittedId}
                </p>
                <p className="text-xs text-emerald-800">
                  Selected: <strong>{selectedPkg}</strong>. We will reach out on{' '}
                  <strong>{contact}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {errorMsg && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="home-inq-name"
                      className="block text-xs font-bold text-slate-800 mb-1"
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
                      placeholder="Your Name"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-inq-contact"
                      className="block text-xs font-bold text-slate-800 mb-1"
                    >
                      WhatsApp / Email *
                    </label>
                    <input
                      id="home-inq-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="home-inq-biz"
                      className="block text-xs font-bold text-slate-800 mb-1"
                    >
                      Business Name / City *
                    </label>
                    <input
                      id="home-inq-biz"
                      type="text"
                      required
                      value={businessOrMapsUrl}
                      onChange={(e) => setBusinessOrMapsUrl(e.target.value)}
                      placeholder="e.g. Cake Connection, Vadodara"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-inq-pkg"
                      className="block text-xs font-bold text-slate-800 mb-1"
                    >
                      Select Package *
                    </label>
                    <select
                      id="home-inq-pkg"
                      value={selectedPkg}
                      onChange={(e) => setSelectedPkg(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    >
                      <option value="Mini Website (₹999)">Mini Website (₹999)</option>
                      <option value="Starter Website (₹2,999)">Starter Website (₹2,999)</option>
                      <option value="Business Website (₹4,999)">Business Website (₹4,999)</option>
                      <option value="Professional Website (₹7,999)">
                        Professional Website (₹7,999)
                      </option>
                      <option value="E-commerce Website (₹14,999)">
                        E-commerce Website (₹14,999)
                      </option>
                      <option value="3D Interactive Website (₹34,999)">
                        3D Interactive Website (₹34,999)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="home-inq-details"
                    className="block text-xs font-bold text-slate-800 mb-1"
                  >
                    Requirements (Optional)
                  </label>
                  <textarea
                    id="home-inq-details"
                    rows={2}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your website requirements..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-5 rounded-lg bg-[#0943A6] hover:bg-[#00329E] text-white font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Get My Free Website Proposal</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 13. PRE-FOOTER DARK TECH CTA BANNER (Ditto otomarket.in) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#071B4B] via-[#0B2D6E] to-[#084C6E] text-white py-16 px-4 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold">Do you have a project in your mind?</h2>
          <div>
            <Link
              href="/contact"
              className="inline-block bg-white text-[#0943A6] hover:bg-slate-100 font-black text-xs sm:text-sm px-8 py-3 rounded-lg shadow-lg uppercase tracking-wider transition"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </section>

      {/* 14. SOLID BLACK 4-COLUMN FOOTER + GREEN COPYRIGHT BAR (Ditto otomarket.in) */}
      <footer className="bg-black text-slate-300 pt-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 pb-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <h4 className="text-sm font-black text-white uppercase">ABOUT US</h4>
            <div className="inline-block bg-white px-2.5 py-1 rounded">
              <BrandLogo size="sm" />
            </div>
            <p className="leading-relaxed text-slate-400">
              Welcome to CustomerPilot Website Design &amp; Sales Machine Company. We build
              high-converting websites &amp; Growth OS systems you can be proud of.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-black text-white uppercase">COMPANY INFO</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/growth-os" className="text-emerald-400 font-bold hover:text-emerald-300">
                  Growth OS (Retention SaaS)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Term &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-black text-white uppercase">SERVICES</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/custom-website-development" className="hover:text-white">
                  Website Designing
                </Link>
              </li>
              <li>
                <Link href="/services/custom-website-development#packages" className="hover:text-white">
                  Ecommerce Designing
                </Link>
              </li>
              <li>
                <Link href="/rankpilot" className="hover:text-white">
                  Search Engine Optimization
                </Link>
              </li>
              <li>
                <Link href="/customerpilot-complete" className="hover:text-white">
                  CustomerPilot Complete
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-black text-white uppercase">OPERATING HOURS</h4>
            <p className="text-slate-400">Mon - Sat : 10 A.M to 7 P.M</p>
            <p>
              <a href="tel:+919033304707" className="text-white font-bold hover:underline">
                Call : +91 90333 04707
              </a>
            </p>
            <h4 className="text-sm font-black text-white uppercase pt-2">SOCIAL MEDIA</h4>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://wa.me/919033304707"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-7 h-7 rounded bg-[#0943A6] text-white flex items-center justify-center"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://wa.me/919033304707"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-7 h-7 rounded bg-[#0943A6] text-white flex items-center justify-center"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://wa.me/919033304707"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-7 h-7 rounded bg-[#0943A6] text-white flex items-center justify-center"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#277128] text-white text-center py-2.5 text-xs font-bold">
          © Copyright CustomerPilot {new Date().getFullYear()}. ALL RIGHT RESERVED
        </div>
      </footer>

      {/* 15. FLOATING WHATSAPP & PHONE BUTTONS (Bottom-Left Ditto otomarket.in) */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5">
        <a
          href="https://wa.me/919033304707?text=Hi%20CustomerPilot%20Team%2C%20I%20want%20to%20build%20a%20website."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry"
          className="w-12 h-12 rounded-full bg-[#277128] hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
        <a
          href="tel:+919033304707"
          aria-label="Call CustomerPilot"
          className="w-12 h-12 rounded-full bg-[#1B5E20] hover:bg-emerald-700 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </>
  )
}
