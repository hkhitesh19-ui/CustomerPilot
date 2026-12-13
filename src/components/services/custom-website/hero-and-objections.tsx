'use client'

import React from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  XCircle,
  Zap,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

interface HeroAndObjectionsProps {
  onSelectQuickQuote: () => void
}

const TRUST_PILLS = [
  'Custom Built',
  'Mobile First',
  'SEO Ready',
  'Conversion Focused',
]

const OBJECTION_PAIRS = [
  {
    problemTitle: 'Slow, Bloated Templates',
    problemDesc: 'Generic WordPress/Wix themes take 5+ seconds to load, killing mobile visitors before they even read your offer.',
    solutionTitle: '95+ Speed Next.js Architecture',
    solutionDesc: 'Hand-crafted React & Next.js pages engineered for instant mobile loading and Google Core Web Vitals.',
  },
  {
    problemTitle: 'Pretty Pages With Zero Calls',
    problemDesc: 'Most agencies build online brochures with hidden CTAs, no lead qualification, and zero booking automation.',
    solutionTitle: 'Conversion-First Growth Funnel',
    solutionDesc: 'Clear above-the-fold offers, click-to-call, WhatsApp routing, and pre-wired AI Google Review & Loyalty hooks.',
  },
  {
    problemTitle: 'Hidden Pricing & 6-Week Delays',
    problemDesc: 'Traditional US agencies quote $3,000–$5,000+ with vague timelines and endless change-order fees.',
    solutionTitle: 'Flat Transparent Pricing + 48-Hr Demo',
    solutionDesc: 'See a personalized demo from your Google Maps link in 48 hours, then launch in 7–14 days with clear scope.',
  },
]

export function HeroAndObjections({ onSelectQuickQuote }: HeroAndObjectionsProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-28 sm:pt-24 sm:pb-36">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.35), transparent 45%), radial-gradient(circle at 80% 30%, rgba(16, 185, 129, 0.25), transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-bold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Website Development &amp; Growth Partner · 48-Hour Free Personalized Demo</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Your Website Should Do More Than Look Good.{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
              It Should Grow Your Business.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Websites that turn local searches into booked customers. From high-converting business sites to eCommerce stores, booking automation, and custom web apps —{' '}
            <strong className="text-white">whatever your business needs online, we build it.</strong>
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {TRUST_PILLS.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-semibold text-slate-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {pill}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#inquiry-form"
              onClick={onSelectQuickQuote}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-600/30 transition text-sm sm:text-base"
            >
              <span>Get Your Free Website Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#demos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold px-8 py-4 rounded-2xl transition text-sm sm:text-base"
            >
              <span>View Live Demos</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Key Outcome Metrics */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { value: '48 Hours', label: 'Free Personalized Demo', icon: Clock },
              { value: '7–14 Days', label: 'Typical Launch Timeline', icon: Zap },
              { value: '95+ Score', label: 'Mobile Speed & Core Vitals', icon: TrendingUp },
              { value: '$499 Flat', label: 'vs $3,000–$5,000 Agencies', icon: ShieldCheck },
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="bg-slate-900/75 border border-slate-800 rounded-2xl p-4 text-left"
                >
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold mb-1">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{stat.value}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Overlapping Dark-to-Light Problem vs Solution Strip */}
      <section className="relative z-10 -mt-14 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-900/10 p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Why Most Business Websites Fail
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              We Fix the 3 Biggest Website Frustrations Upfront
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OBJECTION_PAIRS.map((item) => (
              <div
                key={item.problemTitle}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{item.problemTitle}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.problemDesc}</p>
                </div>
                <div className="border-t border-slate-200 pt-4 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>{item.solutionTitle}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{item.solutionDesc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Low-Friction 48-Hr Demo Banner */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-indigo-600 to-slate-900 text-white p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">
                Zero-Risk Offer · No Long Discovery Calls
              </p>
              <p className="text-base sm:text-lg font-extrabold mt-1">
                Send your Google Maps link — get a Free Personalized Website Demo in 48 Hours.
              </p>
            </div>
            <a
              href="#inquiry-form"
              onClick={onSelectQuickQuote}
              className="shrink-0 inline-flex items-center gap-2 bg-white text-indigo-700 hover:bg-indigo-50 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl transition shadow-md"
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
