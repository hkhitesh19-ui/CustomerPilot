'use client'

import React, { useState } from 'react'
import {
  ArrowRight,
  Building2,
  ShoppingBag,
  CalendarCheck,
  Code2,
  Layers,
  Sparkles,
  PhoneCall,
  Star,
  CheckCircle2,
} from 'lucide-react'

interface WebsiteExplorerAndDemosProps {
  onExploreCategory: (packageLabel: string) => void
}

interface DemoCategory {
  id: string
  number: string
  title: string
  summary: string
  audience: string
  packageTarget: string
  badge?: string
  icon: React.ComponentType<{ className?: string }>
  demoLabel: string
  demoDomain: string
  demoHeadline: string
  demoSubheadline: string
  demoCta: string
  demoAccent: string
  demoHighlights: string[]
}

const CATEGORIES: DemoCategory[] = [
  {
    id: 'business-leadgen',
    number: '01',
    title: 'Business & Lead Generation Websites',
    summary: 'One-page sites, high-converting landing pages, multi-page corporate sites, portfolios & local service hubs.',
    audience: 'For local businesses, home services, clinics & consultants',
    packageTarget: 'Business Website ($999)',
    icon: Building2,
    demoLabel: 'Demo Project · Home Services (Apache Junction, AZ)',
    demoDomain: 'plumbing-experts-demo.customerpilot.in',
    demoHeadline: '24/7 Emergency Plumbing & Water Heater Repair in 45 Minutes',
    demoSubheadline: 'Licensed, insured local technicians. Upfront flat-rate pricing with instant dispatch.',
    demoCta: 'Call Now or Book Online →',
    demoAccent: 'from-blue-600 to-indigo-700',
    demoHighlights: ['Click-to-Call Header', 'ZIP Code Service Checker', '4.9★ Google Review Strip'],
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'eCommerce & Online Stores',
    summary: 'D2C storefronts, visual product catalogues, WhatsApp ordering, Stripe/Razorpay checkout & headless commerce.',
    audience: 'For retailers, fashion brands, bakeries & online sellers',
    packageTarget: 'eCommerce Website ($1,499)',
    icon: ShoppingBag,
    demoLabel: 'Demo Project · Luxury Fashion D2C Store',
    demoDomain: 'atelier-luxe-demo.customerpilot.in',
    demoHeadline: 'Tailored Minimalist Apparel — Free Express Shipping Over $120',
    demoSubheadline: 'Curated seasonal drops with 1-click variant selector, express checkout & order tracking.',
    demoCta: 'Shop Collection →',
    demoAccent: 'from-slate-800 to-slate-950',
    demoHighlights: ['Variant & Size Swatches', 'Slide-Out Cart Drawer', 'Stripe & Apple Pay Ready'],
  },
  {
    id: 'booking-automation',
    number: '03',
    title: 'Booking & Business Automation',
    summary: 'Appointment calendars, dental/clinic scheduling, restaurant table & pickup ordering, memberships & events.',
    audience: 'For clinics, salons, restaurants & fitness studios',
    packageTarget: 'Business Website ($999)',
    icon: CalendarCheck,
    demoLabel: 'Demo Project · Dental Clinic & Patient Portal',
    demoDomain: 'brightsmile-dental-demo.customerpilot.in',
    demoHeadline: 'Book Your Gentle Dental Checkup & Teeth Whitening in 30 Seconds',
    demoSubheadline: 'Real-time chair availability, insurance verification & automated SMS/WhatsApp reminders.',
    demoCta: 'Book Appointment Slot →',
    demoAccent: 'from-teal-600 to-emerald-700',
    demoHighlights: ['Live Slot Picker', 'Automated Reminders', 'New Patient Intake Form'],
  },
  {
    id: 'custom-saas',
    number: '04',
    title: 'Custom Web Applications & SaaS',
    summary: 'SaaS platforms, client & dealer portals, LMS systems, analytics dashboards & custom API workflows.',
    audience: 'For startups, B2B teams & scaling operators',
    packageTarget: 'Custom Web Application (Custom Quote)',
    icon: Code2,
    demoLabel: 'Demo Project · B2B SaaS Operations Workspace',
    demoDomain: 'nexora-workspace-demo.customerpilot.in',
    demoHeadline: 'Unified Revenue, Client Onboarding & Automated Billing Dashboard',
    demoSubheadline: 'Role-based access control, PostgreSQL data sync, and real-time webhook pipelines.',
    demoCta: 'Launch Interactive Workspace →',
    demoAccent: 'from-indigo-600 to-purple-700',
    demoHighlights: ['RBAC & Team Roles', 'Live KPI Telemetry', 'REST & Webhook APIs'],
  },
  {
    id: 'marketplaces',
    number: '05',
    title: 'Platforms & Marketplaces',
    summary: 'Multi-vendor marketplaces, local business directories, service booking portals & community review platforms.',
    audience: 'For founders building two-sided digital platforms',
    packageTarget: 'Custom Web Application (Custom Quote)',
    icon: Layers,
    demoLabel: 'Demo Project · Local Service Vendor Marketplace',
    demoDomain: 'citypro-directory-demo.customerpilot.in',
    demoHeadline: 'Find Verified Local Pros, Compare Quotes & Book With Escrow Protection',
    demoSubheadline: 'Vendor onboarding, split payouts, geo-filtered search, and verified customer reviews.',
    demoCta: 'Browse Verified Pros →',
    demoAccent: 'from-amber-600 to-orange-700',
    demoHighlights: ['Vendor Payout Splits', 'Geo-Radius Search', 'Verified Review Badges'],
  },
  {
    id: 'interactive-3d',
    number: '06',
    title: '3D Scroll-Driven & Animated Brand Sites',
    summary: 'Immersive 3D product showcases, scroll-choreographed storytelling, interactive configurators & PWAs.',
    audience: 'For ambitious brands wanting an unforgettable visual edge',
    packageTarget: 'Custom Web Application (Custom Quote)',
    badge: 'Wow-Factor Hook',
    icon: Sparkles,
    demoLabel: 'Demo Project · 3D Scroll-Driven Brand Experience',
    demoDomain: 'avau-3d-brand-demo.customerpilot.in',
    demoHeadline: 'Interactive 3D Product Storytelling Built at 60 FPS Without Page Bloat',
    demoSubheadline: 'Stand out from generic WordPress competitors with scroll-synced motion and micro-interactions.',
    demoCta: 'Experience Interactive Demo →',
    demoAccent: 'from-violet-600 via-indigo-600 to-sky-600',
    demoHighlights: ['60 FPS Scroll Motion', 'Interactive Canvas', 'Zero External Image Bloat'],
  },
]

export function WebsiteExplorerAndDemos({ onExploreCategory }: WebsiteExplorerAndDemosProps) {
  const [activeId, setActiveId] = useState<string>(CATEGORIES[0].id)
  const activeDemo = CATEGORIES.find((c) => c.id === activeId) || CATEGORIES[0]

  return (
    <section id="categories" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
            What Can We Build For You?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
            6 Core Website Categories. Built Around Your Revenue Goal.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Instead of confusing you with 25+ technical buzzwords, pick the business outcome you need — and preview how it looks live.
          </p>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const is3D = Boolean(cat.badge)
            return (
              <div
                key={cat.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition ${
                  is3D
                    ? 'bg-gradient-to-br from-indigo-50 via-white to-sky-50 border-2 border-indigo-500 shadow-lg shadow-indigo-500/10'
                    : 'bg-white border border-slate-200 hover:border-indigo-300 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${is3D ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-slate-400">{cat.number}</span>
                    </div>
                    {cat.badge && (
                      <span className="text-[11px] font-extrabold uppercase tracking-wide bg-indigo-600 text-white px-2.5 py-1 rounded-full">
                        {cat.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900">{cat.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{cat.summary}</p>
                  <p className="text-[11px] font-semibold text-slate-500 mt-3">{cat.audience}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className="text-xs font-bold text-slate-700 hover:text-indigo-600 transition"
                  >
                    Preview Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => onExploreCategory(cat.packageTarget)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-600 hover:text-indigo-800 transition"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Interactive 6-Industry Website Explorer & Live Demo Showcase */}
        <div id="demos" className="scroll-mt-24 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-slate-200 bg-slate-900 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Demo Explorer · Clearly Labeled Demo Projects
              </span>
              <h3 className="text-2xl sm:text-3xl font-black mt-1">
                See How Your Industry Website Converts Visitors
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Zero fake testimonials. Explore interactive industry-specific demo concepts to see layout hierarchy and conversion flow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Industry Tabs */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 p-4 space-y-2 bg-slate-50">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon
                const isActive = cat.id === activeDemo.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition flex items-center gap-3 ${
                      isActive
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-indigo-600'}`} />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">{cat.title}</div>
                      <div className={`text-[11px] truncate ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                        {cat.demoLabel}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Live Browser Preview Mockup (Inline SVG + Interactive UI, Zero External Broken Images) */}
            <div className="lg:col-span-8 p-6 sm:p-8 bg-slate-100/70 flex flex-col justify-between gap-6">
              <div className="rounded-2xl border border-slate-300 bg-white shadow-lg overflow-hidden">
                {/* Browser Chrome */}
                <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 max-w-md bg-slate-800 text-slate-300 text-[11px] font-mono px-3 py-1 rounded-md text-center truncate">
                    https://{activeDemo.demoDomain}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">
                    Demo Project
                  </span>
                </div>

                {/* Simulated Page Content */}
                <div className={`bg-gradient-to-br ${activeDemo.demoAccent} text-white p-6 sm:p-8`}>
                  <div className="flex items-center justify-between text-xs text-white/80 pb-4 border-b border-white/15 mb-5">
                    <span className="font-bold">{activeDemo.demoLabel}</span>
                    <span className="inline-flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-full font-semibold">
                      <PhoneCall className="w-3 h-3" /> 24/7 Conversion Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-7 space-y-3">
                      <div className="inline-flex items-center gap-1 text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-full">
                        <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
                        <span>4.9★ Rated Local Experience</span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-black leading-snug">
                        {activeDemo.demoHeadline}
                      </h4>
                      <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                        {activeDemo.demoSubheadline}
                      </p>
                      <button
                        type="button"
                        onClick={() => onExploreCategory(activeDemo.packageTarget)}
                        className="mt-2 inline-flex items-center gap-2 bg-white text-slate-900 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow hover:bg-slate-100 transition"
                      >
                        <span>{activeDemo.demoCta}</span>
                      </button>
                    </div>

                    {/* Inline SVG Wireframe Illustration */}
                    <div className="md:col-span-5">
                      <svg
                        viewBox="0 0 240 160"
                        className="w-full h-auto rounded-xl bg-white/10 border border-white/20 p-2"
                        role="img"
                        aria-label={`${activeDemo.title} interactive preview`}
                      >
                        <rect x="10" y="10" width="220" height="22" rx="6" fill="rgba(255,255,255,0.18)" />
                        <circle cx="24" cy="21" r="5" fill="#34d399" />
                        <rect x="36" y="17" width="80" height="8" rx="4" fill="rgba(255,255,255,0.5)" />
                        <rect x="10" y="42" width="135" height="65" rx="8" fill="rgba(255,255,255,0.14)" />
                        <rect x="20" y="54" width="105" height="10" rx="4" fill="rgba(255,255,255,0.8)" />
                        <rect x="20" y="70" width="85" height="7" rx="3" fill="rgba(255,255,255,0.45)" />
                        <rect x="20" y="84" width="64" height="14" rx="5" fill="#34d399" />
                        <rect x="155" y="42" width="75" height="65" rx="8" fill="rgba(255,255,255,0.2)" />
                        <circle cx="192" cy="68" r="14" fill="rgba(255,255,255,0.35)" />
                        <rect x="168" y="88" width="48" height="8" rx="4" fill="rgba(255,255,255,0.65)" />
                        <rect x="10" y="117" width="68" height="30" rx="6" fill="rgba(255,255,255,0.16)" />
                        <rect x="86" y="117" width="68" height="30" rx="6" fill="rgba(255,255,255,0.16)" />
                        <rect x="162" y="117" width="68" height="30" rx="6" fill="rgba(255,255,255,0.16)" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Highlights Bar */}
                <div className="px-6 py-4 bg-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4">
                    {activeDemo.demoHighlights.map((hl) => (
                      <span key={hl} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {hl}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onExploreCategory(activeDemo.packageTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-600 hover:text-indigo-800"
                  >
                    <span>Build Similar For My Business</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
