'use client'

import React, { useState } from 'react'
import {
  ChevronDown,
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
  Loader2,
  Sparkles,
} from 'lucide-react'

interface ProcessFaqAndInquiryProps {
  selectedPackage: string
  onPackageChange: (value: string) => void
  estimatedRange: string
  nameInputRef: React.RefObject<HTMLInputElement | null>
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Tell Us Your Requirements',
    desc: 'Share your business name, Google Maps link, goals, and website needs in 60 seconds.',
  },
  {
    step: '02',
    title: 'Get Your 48-Hr Demo & Proposal',
    desc: 'We prepare a personalized demo preview along with clear scope, timeline, and flat pricing.',
  },
  {
    step: '03',
    title: 'Design & Development',
    desc: 'Your website is custom-built around your conversion goals, mobile UX, and local SEO.',
  },
  {
    step: '04',
    title: 'Review & Approve',
    desc: 'Walk through the staging link and request revisions within the agreed project scope.',
  },
  {
    step: '05',
    title: 'Launch & Grow',
    desc: 'Go live on your domain with SSL, analytics, CustomerPilot growth tools, and ongoing support.',
  },
]

const INDUSTRIES = [
  'Home Services (Plumbing, HVAC, Roofing)',
  'Healthcare & Dental Clinics',
  'Restaurants, Bakeries & Cafes',
  'Real Estate & Property Teams',
  'Retail & D2C Brands',
  'Legal & Accounting Firms',
  'Education & Coaching',
  'Consultants & Agencies',
  'Fitness, Salons & Wellness',
]

const FAQS = [
  {
    q: 'How much does a website cost during the Christmas 2026 Offer?',
    a: 'From 15 December to 31 December 2026, you get up to 50% OFF across 6 packages: Mini Website ₹999 (Reg. ₹1,999), Starter Website ₹2,999 (Reg. ₹5,999), Business Website ₹4,999 (Reg. ₹9,999), Professional Website ₹7,999 (Reg. ₹15,999), E-commerce Website ₹14,999 (Reg. ₹29,999), and 3D Interactive Website ₹34,999 (Reg. ₹69,999). All prices are in INR and exclude 18% GST.',
  },
  {
    q: 'What is the difference between Starter (₹2,999) and Business (₹4,999)?',
    a: 'Starter (₹2,999) is a 3–5 page static-style website (e.g. for a Salon) with gallery, Google Maps, and WhatsApp — edits require developer assistance. Business (₹4,999) is a 7–9 page dynamic website (e.g. for a Restaurant) with a CMS Admin Panel so you can update menus, photos, content, and customer enquiries yourself.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'Timelines begin after advance payment and receipt of all required content: Mini (3–5 Working Days), Business (7–10 Working Days), Professional (12–15 Working Days), E-commerce (3–4 Weeks), and 3D Interactive (4–6 Weeks).',
  },
  {
    q: 'Do you build custom websites or use templates?',
    a: 'We build custom, mobile/tablet/desktop responsive websites tailored to your brand, conversion goals, and industry — plus custom WebGL / Three.js 3D experiences for 3D Interactive packages.',
  },
  {
    q: 'Can I update my website myself?',
    a: 'Yes! Business, Professional, and E-commerce packages include a CMS Admin Panel for content, image, gallery, and enquiry management. Blog management is included in Professional & E-commerce (and available as a ₹1,500 add-on for Business/3D). CMS Admin Panel is available as a ₹4,000 add-on for 3D Interactive.',
  },
  {
    q: 'Is domain and hosting included?',
    a: 'Free Hosting is included for 3 Months (Mini), 6 Months (Business & 3D), and 12 Months (Professional & E-commerce). A 1-Year Free Domain (.com/.in) is included in Professional & E-commerce packages. Renewals are Actual Cost + ₹200 handling for domain and ₹3,000/year for shared hosting.',
  },
  {
    q: 'What are the payment terms and revisions?',
    a: 'Mini & Business: 100% Advance (1 & 2 revisions). Professional: 50% Advance + 50% Before Go-Live (2 revisions). E-commerce & 3D Interactive: 40% Advance + 30% at Design Approval + 30% Before Go-Live (3 revisions).',
  },
  {
    q: 'What is included in E-commerce & 3D Interactive packages?',
    a: 'E-commerce includes up to 15 pages, up to 500 products, cart, checkout, payment gateway, customer login, orders, inventory, coupons, tracking, wishlist, reviews, invoices, and shipping integration. 3D Interactive includes 3–5 custom 3D sections, WebGL/Three.js, object rotation, and up to 3 client-supplied 3D models.',
  },
  {
    q: 'Do you provide ongoing maintenance & bug-fix support?',
    a: 'Yes. Free bug-fix support is included (7 Days for Mini, 30 Days for Business, 3 Months for Pro & 3D, 6 Months for E-commerce). Optional AMC plans are ₹999/mo (Business), ₹1,999/mo (Pro), and ₹2,999/mo (E-commerce), or ₹500/hr for change requests.',
  },
]

const PACKAGE_OPTIONS = [
  'Mini Website (₹999)',
  'Starter Website (₹2,999)',
  'Business Website (₹4,999)',
  'Professional Website (₹7,999)',
  'E-commerce Website (₹14,999)',
  '3D Interactive Website (₹34,999)',
  'Not Sure – Need Guidance',
]

const BUDGET_OPTIONS = [
  'Under ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000 – ₹40,000',
  '₹40,000+',
  'Not Sure',
]

const TIMELINE_OPTIONS = [
  'ASAP',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Flexible',
]

export function ProcessFaqAndInquiry({
  selectedPackage,
  onPackageChange,
  estimatedRange,
  nameInputRef,
}: ProcessFaqAndInquiryProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [businessOrMapsUrl, setBusinessOrMapsUrl] = useState('')
  const [budget, setBudget] = useState('Under ₹5,000')
  const [timeline, setTimeline] = useState('Within 2–4 weeks')
  const [details, setDetails] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submittedResult, setSubmittedResult] = useState<{ inquiryId: string; message: string } | null>(null)

  const handleCopyInquiry = async () => {
    const summary = [
      `Name: ${name || '(Not provided)'}`,
      `Email / WhatsApp: ${contact || '(Not provided)'}`,
      `Business / Google Maps Link: ${businessOrMapsUrl || '(Not provided)'}`,
      `Website Package / Type: ${selectedPackage}`,
      `Estimated Budget: ${budget}`,
      `Launch Timeline: ${timeline}`,
      estimatedRange ? `Estimator Range: ${estimatedRange}` : null,
      details ? `Details: ${details}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    setSubmitting(true)

    try {
      const res = await fetch('/api/pricing/website-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          contact,
          businessOrMapsUrl,
          packageType: selectedPackage,
          budget,
          timeline,
          details,
          estimatedRange,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Please check your details and try again.')
        return
      }
      setSubmittedResult({
        inquiryId: data.inquiryId,
        message: data.message,
      })
    } catch {
      setErrorMsg('Network error while submitting inquiry. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* 5-Step Process & 9 Industries */}
      <section id="process" className="py-16 sm:py-20 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3.5 py-1 rounded-full">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3">
              Simple 5-Step Process From Idea to Live Customers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-slate-950/80 border border-slate-800 p-5 flex flex-col gap-2"
              >
                <span className="text-xs font-black text-indigo-400">STEP {item.step}</span>
                <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Industries We Serve */}
          <div className="mt-14 pt-12 border-t border-slate-800 text-center">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-5">
              Industries We Serve Across USA &amp; Global Markets
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {INDUSTRIES.map((ind) => (
                <span
                  key={ind}
                  className="px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="py-16 sm:py-20 bg-slate-50 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl font-black text-slate-900 mt-3">
              Clear Answers Before You Commit
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-indigo-600 transition"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-indigo-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Final CTA + Qualified Project Inquiry Form */}
      <section id="inquiry-form" className="py-16 sm:py-20 bg-white border-t border-slate-200 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>🎄 Claim Your Christmas Offer Before 31 December 2026</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Book Your Website Today! Build Your Website. Grow Your Business.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Select your Christmas Special package or share your requirements below. Prices, features, add-ons and delivery timelines are subject to the final approved project scope and written quotation.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg">
            {submittedResult ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center space-y-3"
              >
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-black text-emerald-950">
                  Request Confirmed ({submittedResult.inquiryId})
                </h3>
                <p className="text-sm text-emerald-800 max-w-xl mx-auto">
                  {submittedResult.message}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedResult(null)}
                    className="text-xs font-bold text-indigo-600 hover:underline"
                  >
                    Submit Another Project Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {estimatedRange && (
                  <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-xs font-bold text-indigo-800 flex items-center justify-between">
                    <span>Estimator Scope Attached: {estimatedRange}</span>
                    <span>Package: {selectedPackage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-contact" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Business Email or WhatsApp Number *
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="alex@company.com or +1 (555) 234-5678"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-business" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Business Name / Google Maps Link *
                    </label>
                    <input
                      id="inquiry-business"
                      type="text"
                      required
                      value={businessOrMapsUrl}
                      onChange={(e) => setBusinessOrMapsUrl(e.target.value)}
                      placeholder="e.g. BrightSmile Dental or https://maps.app.goo.gl/..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-package" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Select Package / What Do You Want To Build? *
                    </label>
                    <select
                      id="inquiry-package"
                      value={selectedPackage}
                      onChange={(e) => onPackageChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      {PACKAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-budget" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Estimated Budget
                    </label>
                    <select
                      id="inquiry-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-timeline" className="block text-xs font-bold text-slate-700 mb-1.5">
                      When Do You Want To Launch?
                    </label>
                    <select
                      id="inquiry-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-details" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Project Details (Optional)
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your target city, key services/products, or reference websites you like..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                {errorMsg && (
                  <div role="alert" className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-bold text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 transition"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Inquiry Copied!' : 'Copy Project Inquiry'}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-lg shadow-indigo-600/25 transition"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Your Free Website Consultation</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
