'use client'

import React from 'react'
import {
  TrendingUp,
  Smartphone,
  Search,
  Zap,
  LayoutDashboard,
  ShieldCheck,
  Star,
  MessageSquare,
  MapPin,
  QrCode,
  Check,
  X,
} from 'lucide-react'

const OUTCOMES = [
  {
    title: 'More Leads & Sales',
    desc: 'Conversion-focused layouts, sticky mobile CTAs, and frictionless inquiry paths engineered to turn traffic into booked calls.',
    icon: TrendingUp,
  },
  {
    title: 'Mobile-First Design',
    desc: 'Over 75% of local searches happen on phones. Every button, menu, and form feels effortless on any screen size.',
    icon: Smartphone,
  },
  {
    title: 'SEO-Ready Structure',
    desc: 'Clean semantic HTML, local Schema.org JSON-LD, OpenGraph tags, and fast Core Web Vitals built in from day one.',
    icon: Search,
  },
  {
    title: 'Fast Performance',
    desc: 'Optimized Next.js rendering and lightweight SVG/vector assets for near-instant page loads without bloated plugins.',
    icon: Zap,
  },
  {
    title: 'Easy Management',
    desc: 'Clean admin controls, CMS editing, or automated WhatsApp catalog updates whenever your team needs to change offers.',
    icon: LayoutDashboard,
  },
  {
    title: 'Secure & Scalable',
    desc: 'SSL-hardened, validated APIs, and modular architecture designed to grow from a 1-page site to a full SaaS portal.',
    icon: ShieldCheck,
  },
]

const GROWTH_OS_INTEGRATIONS = [
  {
    title: 'Smart AI Google Reviews',
    desc: 'Embed live 5-star Google review feeds and QR review generators directly on your site.',
    bonus: 'Bundled SaaS Bonus',
    icon: Star,
    color: 'text-amber-600 bg-amber-50 border-amber-200',
  },
  {
    title: 'WhatsApp Lead Routing',
    desc: 'Every form submit or product inquiry can route straight to your sales WhatsApp in real time.',
    bonus: 'Instant Lead Alert',
    icon: MessageSquare,
    color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  },
  {
    title: 'GBP Local SEO (RankPilot)',
    desc: 'Schema-aligned city & service landing structure synced with your Google Business Profile.',
    bonus: 'Map Pack Ready',
    icon: MapPin,
    color: 'text-sky-600 bg-sky-50 border-sky-200',
  },
  {
    title: 'Dynamic QR & Digital Card',
    desc: 'Connect counter QR standees and your Smart Digital Business Card to your new website.',
    bonus: 'Free With Every Build',
    icon: QrCode,
    color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  },
]

const COMPARISON_ROWS = [
  {
    aspect: 'Design & Layout',
    template: 'Generic cookie-cutter layouts used by thousands of competitors',
    custom: 'Business-specific architecture tailored to your exact offer & buyer',
  },
  {
    aspect: 'Functionality & Integrations',
    template: 'Limited customization; breaks when stacking third-party plugins',
    custom: 'Custom booking, WhatsApp routing, CRM, & API workflows built cleanly',
  },
  {
    aspect: 'Speed & Technical SEO',
    template: 'Heavy scripts, slow mobile load times, bloated DOM',
    custom: 'Requirement-based Next.js/React build with clean Schema & Core Vitals',
  },
  {
    aspect: 'Conversion Experience',
    template: 'Generic "Contact Us" page with low lead qualification',
    custom: 'Conversion-focused UX with cost estimators, demos & 1-click CTAs',
  },
]

const INCLUDED_DELIVERABLES = [
  'Responsive mobile-first design',
  'Qualified contact & quote forms',
  'Basic on-page SEO & Schema setup',
  'SSL & security configuration',
  'Performance & Core Vitals optimization',
  'Analytics setup (GA4 / GTM ready)',
  'Social & WhatsApp integration',
  'Deployment, launch & post-launch support',
]

const TECH_STACK = [
  { layer: 'Frontend', stack: 'React, Next.js, TypeScript, Tailwind CSS' },
  { layer: 'Backend', stack: 'Node.js, Next.js API Routes, REST & Webhooks' },
  { layer: 'Database', stack: 'PostgreSQL, Supabase, Prisma ORM' },
  { layer: 'eCommerce', stack: 'Shopify, WooCommerce, Stripe, Razorpay' },
  { layer: 'Growth & CRM', stack: 'WhatsApp API, Google Business Profile, GA4' },
]

export function OutcomesAndGrowthOS() {
  return (
    <>
      {/* Why Businesses Choose Us */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
              Why Businesses Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
              Sales-Focused Website Development — Not Just Pretty Mockups
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3">
              A website alone doesn&apos;t guarantee sales — traffic, trust, offer clarity, and fast follow-up do. We engineer every page around those conversion drivers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OUTCOMES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-6 bg-white hover:border-indigo-300 hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>

          {/* Pre-wired CustomerPilot Growth OS */}
          <div className="mt-16 rounded-3xl bg-slate-950 text-white p-6 sm:p-10 border border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  Pre-Wired CustomerPilot Growth OS
                </span>
                <h3 className="text-2xl sm:text-3xl font-black mt-1">
                  Every Website Connects Directly to Your Retention &amp; Review Engine
                </h3>
              </div>
              <p className="text-xs text-slate-400 max-w-md">
                Unlike standalone agencies that hand you a static site and disappear, we bundle CustomerPilot&apos;s growth tools right into your launch.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GROWTH_OS_INTEGRATIONS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${item.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-300 bg-emerald-950 border border-emerald-700/50 px-2 py-0.5 rounded-full">
                          {item.bonus}
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Template vs Custom Comparison + What's Included + Tech Stack */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Comparison Table */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Custom Conversion Architecture vs. Generic Templates
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Templates can be cost-effective for ultra-simple brochure needs — but growing businesses need tailored UX and speed.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-12 bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider">
                <div className="col-span-12 sm:col-span-3 p-4">Comparison Area</div>
                <div className="col-span-6 sm:col-span-4 p-4 border-t sm:border-t-0 sm:border-l border-slate-800 text-slate-300">
                  Template-Based / Freelancer
                </div>
                <div className="col-span-6 sm:col-span-5 p-4 border-t sm:border-t-0 sm:border-l border-slate-800 text-emerald-400">
                  CustomerPilot Custom Approach
                </div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.aspect}
                  className="grid grid-cols-12 border-t border-slate-200 text-xs sm:text-sm"
                >
                  <div className="col-span-12 sm:col-span-3 p-4 font-bold text-slate-900 bg-slate-50/70">
                    {row.aspect}
                  </div>
                  <div className="col-span-6 sm:col-span-4 p-4 border-t sm:border-t-0 sm:border-l border-slate-200 text-slate-600 flex items-start gap-2">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.template}</span>
                  </div>
                  <div className="col-span-6 sm:col-span-5 p-4 border-t sm:border-t-0 sm:border-l border-slate-200 text-slate-800 font-semibold flex items-start gap-2 bg-emerald-50/30">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{row.custom}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included + Tech Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h3 className="text-xl font-black text-slate-900 mb-4">
                What&apos;s Included With Every Website
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INCLUDED_DELIVERABLES.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 mt-5 pt-4 border-t border-slate-100">
                Note: Third-party domain registration, cloud hosting, paid plugins, or ongoing care plans are clearly itemized upfront with zero surprise renewals.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h3 className="text-xl font-black text-slate-900 mb-2">
                Modern Technology Stack
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Proven production engineering — chosen for reliability, speed, and easy future scaling.
              </p>
              <div className="space-y-3">
                {TECH_STACK.map((item) => (
                  <div key={item.layer} className="flex items-start justify-between gap-3 text-xs border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                    <span className="font-extrabold text-indigo-600 shrink-0">{item.layer}</span>
                    <span className="text-slate-700 font-semibold text-right">{item.stack}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
