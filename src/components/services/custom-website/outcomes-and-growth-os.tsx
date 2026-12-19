'use client'

import React from 'react'
import { Check, X } from 'lucide-react'

const OUTCOMES = [
  { num: '01', title: 'More Leads & Sales', desc: 'Conversion-focused hierarchy, clear above-the-fold offers, and frictionless inquiry paths.' },
  { num: '02', title: 'Mobile-First Execution', desc: 'Over 75% of local buyers search on mobile. Every button, menu, and form feels native.' },
  { num: '03', title: 'SEO & Local Schema', desc: 'Clean semantic HTML, OpenGraph metadata, and LocalBusiness JSON-LD built in from day one.' },
  { num: '04', title: 'Fast Performance', desc: 'Lightweight Next.js builds without heavy page-builder bloat or broken third-party plugins.' },
  { num: '05', title: 'Easy Management', desc: 'Optional CMS & admin panel so your team can update offers, photos, and pages anytime.' },
  { num: '06', title: 'Code Ownership', desc: 'You own 100% of your source code, content, and domain — zero long-term agency lock-in.' },
]

const GROWTH_OS_INTEGRATIONS = [
  { title: 'Smart AI Google Reviews', tag: '30-Day Growth OS Bonus', desc: 'Google review QR & AI reply setup included (30-day onboarding trial, zero review-gating).' },
  { title: 'WhatsApp Lead Routing', tag: 'Instant Alert', desc: 'Route form leads and quote requests straight to your sales WhatsApp.' },
  { title: 'GBP Local SEO (RankPilot)', tag: 'Map Pack Ready', desc: 'City & service schema aligned with your Google Business Profile.' },
  { title: 'Smart Digital Business Card', tag: 'Free With Build', desc: 'Includes a contactless vCard + Dynamic QR link synced to your site.' },
]

const COMPARISON_ROWS = [
  {
    aspect: 'Design & Architecture',
    template: 'Cookie-cutter layout used by thousands of competitors',
    custom: 'Business-specific UX tailored to your offer & buyer journey',
  },
  {
    aspect: 'Integrations & Workflows',
    template: 'Fragile third-party plugins that break on updates',
    custom: 'Clean booking, WhatsApp routing, CRM & payment APIs',
  },
  {
    aspect: 'Speed & Core Vitals',
    template: 'Bloated scripts & slow mobile load times',
    custom: 'Next.js / React architecture built for instant mobile response',
  },
  {
    aspect: 'Conversion Mechanism',
    template: 'Generic "Contact Us" page with low lead quality',
    custom: 'Interactive demos, cost estimators & qualified inquiry forms',
  },
]

const INCLUDED_DELIVERABLES = [
  'Responsive mobile-first design',
  'Qualified contact & quote forms',
  'On-page SEO & Schema markup',
  'SSL & security headers',
  'Core Web Vitals optimization',
  'GA4 / GTM analytics ready',
  'WhatsApp & social integration',
  'Launch & post-launch support',
]

const TECH_STACK = [
  { layer: 'Frontend', stack: 'React, Next.js, TypeScript, Tailwind CSS, Framer Motion' },
  { layer: '3D & Motion', stack: 'HTML5 Canvas / WebGL, Scroll-Synced Transforms' },
  { layer: 'Backend', stack: 'Node.js, Next.js API Routes, REST & Webhooks' },
  { layer: 'Database', stack: 'PostgreSQL, Supabase, Prisma ORM' },
  { layer: 'Commerce', stack: 'Next.js, Razorpay, PayU, Cashfree, Shiprocket' },
]

export function OutcomesAndGrowthOS() {
  return (
    <>
      <section className="py-20 sm:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-700">
              Why Businesses Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950 mt-2">
              Sales-Focused Website Development — Not Just Pretty Mockups
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mt-3 leading-relaxed">
              A website alone doesn&apos;t guarantee sales — traffic, trust, offer clarity, and fast follow-up do. We engineer every page around those conversion drivers.
            </p>
          </div>

          {/* Clean Hairline 6-Outcome Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
            {OUTCOMES.map((item) => (
              <div key={item.num} className="p-7 border-r border-b border-zinc-200 bg-white">
                <span className="text-xs font-mono font-bold text-indigo-600">{item.num}</span>
                <h3 className="text-lg font-extrabold text-zinc-950 mt-3">{item.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Pre-Wired CustomerPilot Growth OS Strip */}
          <div className="mt-16 rounded-3xl bg-[#09090b] text-white p-8 sm:p-10 border border-zinc-800">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-400">
                  Pre-Wired CustomerPilot Growth OS
                </p>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                  Every Website Connects to Your Retention &amp; Review Engine
                </h3>
              </div>
              <p className="text-xs text-zinc-400 max-w-md">
                Instead of handing you a static site and disappearing, we bundle CustomerPilot&apos;s growth tools into your launch.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GROWTH_OS_INTEGRATIONS.map((item) => (
                <div key={item.title} className="rounded-2xl bg-zinc-900 border border-white/10 p-5 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                    {item.tag}
                  </span>
                  <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison + Deliverables + Tech Stack */}
      <section className="py-20 bg-[#faf9f6] border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-14">
          <div>
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">
                Custom Conversion Architecture vs. Generic Templates
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 mt-2">
                Templates work for ultra-simple brochure needs — but growing businesses need speed, tailored UX, and clean integrations.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
              <div className="grid grid-cols-12 bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider">
                <div className="col-span-12 sm:col-span-3 p-4">Area</div>
                <div className="col-span-6 sm:col-span-4 p-4 border-t sm:border-t-0 sm:border-l border-white/10 text-zinc-400">
                  Generic Template
                </div>
                <div className="col-span-6 sm:col-span-5 p-4 border-t sm:border-t-0 sm:border-l border-white/10 text-emerald-400">
                  CustomerPilot Custom Build
                </div>
              </div>
              {COMPARISON_ROWS.map((row) => (
                <div key={row.aspect} className="grid grid-cols-12 border-t border-zinc-200 text-xs sm:text-sm">
                  <div className="col-span-12 sm:col-span-3 p-4 font-bold text-zinc-950 bg-zinc-50">
                    {row.aspect}
                  </div>
                  <div className="col-span-6 sm:col-span-4 p-4 border-t sm:border-t-0 sm:border-l border-zinc-200 text-zinc-600 flex items-start gap-2">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.template}</span>
                  </div>
                  <div className="col-span-6 sm:col-span-5 p-4 border-t sm:border-t-0 sm:border-l border-zinc-200 text-zinc-900 font-semibold flex items-start gap-2 bg-emerald-50/30">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{row.custom}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-7">
              <h3 className="text-xl font-black text-zinc-950 mb-4">
                Included With Every Website Build
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INCLUDED_DELIVERABLES.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-700 font-medium">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-zinc-500 mt-5 pt-4 border-t border-zinc-100">
                Third-party domain, cloud hosting renewals, or optional AMC Maintenance (₹999–₹2,999/mo) are itemized transparently upfront.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 p-7">
              <h3 className="text-xl font-black text-zinc-950 mb-2">Production Tech Stack</h3>
              <p className="text-xs text-zinc-500 mb-4">
                Modern engineering chosen for speed, SEO, and clean scalability.
              </p>
              <div className="space-y-3">
                {TECH_STACK.map((item) => (
                  <div key={item.layer} className="flex items-start justify-between gap-3 text-xs border-b border-zinc-100 pb-2.5 last:border-0 last:pb-0">
                    <span className="font-mono font-bold text-indigo-600 shrink-0">{item.layer}</span>
                    <span className="text-zinc-700 font-semibold text-right">{item.stack}</span>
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
