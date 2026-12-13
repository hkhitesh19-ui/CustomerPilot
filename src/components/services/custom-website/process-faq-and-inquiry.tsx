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
    q: 'How much does a custom website cost?',
    a: 'Starter 1-page conversion websites start at $499, 5–7 page Business (Growth Pro) websites are $999, and full eCommerce stores are $1,499. Complex SaaS apps, marketplaces, or 3D interactive sites are custom-quoted based on scope.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'You receive a free personalized demo within 48 hours of submitting your business details or Google Maps link. Full production builds typically launch in 5–7 days (Starter), 7–14 days (Growth Pro), or 14–21 days (eCommerce).',
  },
  {
    q: 'Do you build custom websites or use templates?',
    a: 'We build custom, conversion-focused Next.js & React websites tailored to your brand and industry. For ultra-simple brochure budgets, we can also advise when a lightweight starter layout makes more financial sense.',
  },
  {
    q: 'Can I update my website myself?',
    a: 'Yes. Growth Pro, eCommerce, and Custom Web App packages include a clean CMS or admin panel so your team can update text, photos, products, and offers without touching code.',
  },
  {
    q: 'Will my website be mobile-friendly?',
    a: '100% yes. Every site is designed mobile-first so tap targets, click-to-call buttons, menus, and checkout flows work smoothly on iOS and Android devices.',
  },
  {
    q: 'Do you provide SEO services?',
    a: 'Every build includes technical on-page SEO (clean headings, meta tags, OpenGraph, XML sitemap, and Schema.org JSON-LD). We also offer dedicated Google Business Profile ranking via RankPilot AI.',
  },
  {
    q: 'Do you provide domain and hosting?',
    a: 'We help configure your custom domain and SSL certificate. You can host on your own cloud account or opt into our $79/month Care Plan for fully managed hosting, backups, and monthly updates.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: 'Yes! Share your current URL or Google Maps link in the form below and we will audit speed/conversion gaps and send a redesigned demo preview in 48 hours.',
  },
  {
    q: 'Do you provide ongoing maintenance?',
    a: 'Yes — our optional $79/month Care Plan covers managed hosting, uptime monitoring, security patches, and priority content/offer updates.',
  },
  {
    q: 'Do you work with clients across the USA?',
    a: 'Yes, we work remotely with local businesses, D2C brands, and startups across all 50 US states as well as India and global markets, with responsive WhatsApp and email communication.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept major credit/debit cards, Stripe, bank transfers, and UPI/Razorpay for Indian businesses. Projects are billed transparently in clear milestones.',
  },
  {
    q: 'What happens if I need additional features later?',
    a: 'Because we build on modular React/Next.js architecture, you can add booking calendars, customer portals, eCommerce checkout, or API integrations anytime without rebuilding from scratch.',
  },
]

const PACKAGE_OPTIONS = [
  'Starter Website ($499)',
  'Business Website ($999)',
  'eCommerce Website ($1,499)',
  'Custom Web Application (Custom Quote)',
  'Landing Page / One-Page Website',
  'Booking & Automation Website',
  'Marketplace / Portal',
  'Not Sure – Need Guidance',
]

const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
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
  const [budget, setBudget] = useState('Under $1,000')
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
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free 48-Hour Personalized Demo · No Obligation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Ready to Turn Your Website Into a Business Growth Engine?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              Tell us what you want to build or paste your Google Maps link. We&apos;ll prepare a personalized demo and tailored proposal for your business.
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
