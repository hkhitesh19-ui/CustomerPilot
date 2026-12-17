'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'

interface HeroAndObjectionsProps {
  onSelectQuickQuote: () => void
}

const OBJECTION_PAIRS = [
  {
    index: '01',
    problemTitle: 'Slow, Bloated Templates',
    problemDesc: 'Generic WordPress & Wix themes stall for 5+ seconds on mobile, losing buyers before your headline even loads.',
    solutionTitle: 'Fast-Loading Next.js Architecture',
    solutionDesc: 'Hand-crafted React & Next.js builds engineered for instant mobile rendering and Google Core Web Vitals.',
  },
  {
    index: '02',
    problemTitle: 'Pretty Pages With Zero Calls',
    problemDesc: 'Most agencies ship static brochures with buried CTAs, zero lead qualification, and no booking automation.',
    solutionTitle: 'Conversion-First Growth Funnel',
    solutionDesc: 'Above-the-fold offers, click-to-call, WhatsApp routing, and pre-wired AI Google Review & Loyalty hooks.',
  },
  {
    index: '03',
    problemTitle: 'Hidden Pricing & Renewal Surprises',
    problemDesc: 'Most agencies hide domain, hosting, CMS, and revision charges until after you pay an advance.',
    solutionTitle: 'Up to 50% OFF Christmas Offer + Clear Terms',
    solutionDesc: 'Transparent INR pricing from ₹999 to ₹34,999 (+18% GST), locked deliverables, and clear hosting & support policies.',
  },
]

export function HeroAndObjections({ onSelectQuickQuote }: HeroAndObjectionsProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 8, ry: nx * 10 })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0 })

  return (
    <>
      {/* Full-Width Split Studio 3D Hero */}
      <section className="relative overflow-hidden bg-[#09090b] text-white pt-16 pb-28 sm:pt-20 sm:pb-36 border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 35%, rgba(99, 102, 241, 0.18), transparent 50%), radial-gradient(circle at 20% 70%, rgba(16, 185, 129, 0.12), transparent 45%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-bold text-emerald-300 mb-5">
                <span>🎄 Christmas Special Offers 2026</span>
                <span className="text-white/40">•</span>
                <span>15 Dec – 31 Dec 2026</span>
                <span className="text-white/40">•</span>
                <span className="text-amber-300 font-extrabold">Up to 50% OFF</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-black tracking-[-0.03em] leading-[1.06] text-white">
                Professional Websites to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-300">
                  Grow Your Business Online.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Lock in up to 50% OFF Christmas pricing on Mini (₹999), Starter (₹2,999), Business (₹4,999), Professional (₹7,999), E-commerce (₹14,999), and 3D Interactive websites.{' '}
                <span className="text-white font-semibold">All prices are in INR and exclusive of 18% GST.</span>
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2.5 bg-white text-zinc-950 hover:bg-zinc-100 font-extrabold px-7 py-4 rounded-xl transition text-sm sm:text-base shadow-xl shadow-white/10"
                >
                  <span>Claim 50% OFF Christmas Offer</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#comparison"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold px-6 py-4 rounded-xl transition text-sm sm:text-base"
                >
                  <span>Compare All Features</span>
                  <ArrowRight className="w-4 h-4 text-zinc-400" />
                </a>
              </div>
            </motion.div>

            {/* Right Interactive 3D Visual Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              onPointerMove={handleHeroPointerMove}
              onPointerLeave={resetTilt}
              className="lg:col-span-6"
            >
              <div
                className="relative rounded-3xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl shadow-indigo-950/50 transition-transform duration-200 ease-out"
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <img
                  src="/images/custom-web/hero-3d-stage.jpg"
                  alt="3D architectural glass and obsidian web interface sculpture"
                  className="w-full h-[340px] sm:h-[420px] object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-white/15 px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                      Bespoke 3D &amp; Conversion Builds
                    </div>
                    <div className="text-sm font-extrabold text-white mt-0.5">
                      Custom Next.js · Smooth Motion · Growth OS Wired
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-lg font-black text-white">₹999+</div>
                    <div className="text-[11px] text-emerald-400">Up to 50% OFF · +18% GST</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Architectural KPI Strip */}
          <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { kpi: 'Up to 50% OFF', desc: 'Christmas Offer valid 15 Dec – 31 Dec 2026' },
              { kpi: '₹999 Starting', desc: 'Mini Website (Regular ₹1,999 · Save ₹1,000)' },
              { kpi: '3–5 Days+', desc: 'Fast delivery from 3–5 working days to 4–6 weeks' },
              { kpi: 'Excl. 18% GST', desc: 'Transparent INR pricing with advance confirmation' },
            ].map((item) => (
              <div key={item.kpi}>
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {item.kpi}
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overlapping Architectural Problem vs. Solution Strip */}
      <section className="relative z-20 -mt-14 pb-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto bg-[#faf9f6] text-zinc-900 rounded-3xl border border-zinc-200/90 shadow-2xl shadow-zinc-950/10 overflow-hidden">
          <div className="px-6 sm:px-10 py-8 border-b border-zinc-200/80 flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-white">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600">
                Why Most Business Websites Fail
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 mt-2">
                Three Expensive Agency Mistakes We Eliminate Upfront
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 max-w-md">
              Built custom, mobile-first, SEO-ready, and conversion-focused — without agency bloat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80">
            {OBJECTION_PAIRS.map((item) => (
              <div key={item.index} className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-zinc-400">{item.index}</span>
                  <div className="flex items-start gap-2 text-sm font-bold text-rose-600">
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{item.problemTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{item.problemDesc}</p>
                </div>

                <div className="pt-5 border-t border-zinc-200/80 space-y-2">
                  <div className="flex items-start gap-2 text-sm font-extrabold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                    <span>{item.solutionTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed font-medium">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 48-Hr Risk-Free Offer Bar */}
          <div className="bg-zinc-950 text-white px-6 sm:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-400">
                Zero-Risk Offer · No Long Discovery Calls
              </p>
              <p className="text-base sm:text-lg font-extrabold mt-1">
                Send your Google Maps link — receive a Free Personalized Website Demo in 48 Hours.
              </p>
            </div>
            <a
              href="#inquiry-form"
              onClick={onSelectQuickQuote}
              className="shrink-0 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition"
            >
              <span>Request 48-Hr Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
