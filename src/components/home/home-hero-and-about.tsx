'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowRight, CheckCircle2, Smartphone, Sparkles, TrendingUp,
  Zap, ShieldCheck, Globe, Layers, Award
} from 'lucide-react'
import { CountUp } from '@/components/count-up'

const HERO_SLIDES = [
  {
    id: 'sales-machine',
    eyebrow: 'Premium Website Engineering · Built for Revenue',
    headlineTop: "We Don't Just Build",
    headlineAccent: 'Premium Websites.',
    headlineBottom: 'We Build Sales Machines.',
    subheadline:
      'Custom-engineered business websites, D2C eCommerce stores, booking portals, and 3D interactive experiences designed around your exact requirements to capture leads and drive sales.',
    badges: [
      'Custom Architecture',
      'Sales-Focused UX',
      'Mobile & Speed First',
      'Growth OS Ready',
    ],
    mockupTitle: 'Luxury Boutique & D2C Store',
    mockupMetric: '+3.4x Direct Orders',
  },
  {
    id: 'ecommerce-3d',
    eyebrow: 'eCommerce · Booking · 3D Interactive · SaaS',
    headlineTop: 'From Business Sites to',
    headlineAccent: '3D & eCommerce',
    headlineBottom: 'Built Around Your Goals.',
    subheadline:
      'Whether you need a high-converting 1-page funnel, a full 500-product online store with Razorpay & Shiprocket, or a WebGL 3D showcase — we engineer it end-to-end.',
    badges: [
      'CMS Admin Panel',
      'Razorpay & UPI Ready',
      'WhatsApp Lead Sync',
      'SEO & SSL Included',
    ],
    mockupTitle: 'Interactive 3D Product Stage',
    mockupMetric: '60 FPS WebGL Experience',
  },
]

export function HomeHeroAndAbout() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const slide = HERO_SLIDES[activeSlide]

  return (
    <>
      {/* 1. HERO SHOWCASE (otomarket-inspired visual density + Sales Machine copy) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#070B24] via-[#0B1445] to-[#1D1252] text-white py-14 lg:py-20">
        {/* Ambient radial accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 w-[28rem] h-[28rem] rounded-full bg-cyan-500/15 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-cyan-300 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.08]">
              {slide.headlineTop}{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-300 bg-clip-text text-transparent">
                {slide.headlineAccent}
              </span>
              <br />
              {slide.headlineBottom}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              {slide.subheadline}
            </p>

            {/* 4 Feature Pills (inspired by otomarket's 4 circular badges, upgraded to clean pills) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              {slide.badges.map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            {/* Real Clickable CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
              >
                <span>Get Your Free Website Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-all"
              >
                <span>View INR Packages (From ₹999)</span>
              </a>
            </div>

            {/* Slide Switcher Dots */}
            <div className="flex items-center gap-3 pt-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeSlide ? 'w-8 bg-cyan-400' : 'w-2.5 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Show hero slide ${idx + 1}`}
                />
              ))}
              <span className="text-[11px] text-slate-300 font-medium ml-1">
                Christmas 2026 Special Offer: Up to 50% OFF till 31 Dec 2026
              </span>
            </div>
          </div>

          {/* Right Angled Multi-Device Mockup Stage (live HTML + real local imagery) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Desktop Mockup Frame */}
              <div className="rounded-2xl border border-white/20 bg-slate-900/90 p-2.5 shadow-2xl">
                <div className="flex items-center justify-between px-2 pb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    https://yourbusiness.in
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400">SSL Live</span>
                </div>
                <div className="relative mt-2 rounded-xl overflow-hidden aspect-[16/10] bg-slate-950">
                  <img
                    src={
                      activeSlide === 0
                        ? '/images/custom-web/fashion-indigo.jpg'
                        : '/images/custom-web/hero-3d-stage.jpg'
                    }
                    alt={slide.mockupTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      Demo Showcase · Sales Machine
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <span className="text-sm font-black text-white">{slide.mockupTitle}</span>
                      <span className="text-[11px] font-extrabold bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-full">
                        {slide.mockupMetric}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Floating Mobile Storefront Preview */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-44 rounded-2xl border-2 border-cyan-400/50 bg-slate-950 p-2 shadow-2xl">
                <div className="rounded-xl overflow-hidden aspect-[9/14] relative">
                  <img
                    src="/images/custom-web/fashion-terracotta.jpg"
                    alt="Mobile Storefront Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-slate-950/85 p-2 text-center">
                    <p className="text-[10px] font-extrabold text-white">Mobile-First Checkout</p>
                    <p className="text-[9px] text-emerald-300 font-bold">WhatsApp + UPI Sync</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION HEADING DIVIDER ("Website Designing & Sales Engineering") */}
      <div className="bg-white py-8 text-center border-b border-slate-100">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Custom Website &amp; Sales Machine Engineering
        </h2>
        <div className="w-20 h-1 bg-[#0943A6] mx-auto mt-2.5 rounded-full" />
      </div>

      {/* 3. ABOUT US & POSITIONING (Asymmetric 2-column layout inspired by otomarket.in) */}
      <section className="bg-[#F4F5FA] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-lg">
              <img
                src="/images/custom-web/hero-3d-stage.jpg"
                alt="CustomerPilot Website Engineering Studio"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                    Built in India · Global Standards
                  </p>
                  <p className="text-sm font-extrabold mt-0.5">
                    Design + Code + Conversion Funnels
                  </p>
                </div>
                <Award className="w-7 h-7 text-amber-400 shrink-0" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-7 sm:p-10 shadow-sm border border-slate-200/80 space-y-4">
              <span className="inline-block text-xs font-black uppercase tracking-widest text-[#0943A6]">
                About CustomerPilot Web Studio
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                Why Settle for a Pretty Brochure When Your Website Can Run Like a 24/7 Sales Machine?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Most agencies hand over a slow generic template that sits idle. At{' '}
                <strong className="text-slate-900">CustomerPilot</strong>, we architect high-converting
                websites tailored to your exact business requirements — engineered with clear calls
                to action, mobile-first speed, WhatsApp enquiry routing, and optional{' '}
                <Link href="/growth-os" className="text-[#0943A6] font-bold underline">
                  Growth OS
                </Link>{' '}
                automation (Google Reviews &amp; Loyalty) so every visitor turns into a real customer.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <TrendingUp className="w-5 h-5 text-[#0943A6] mb-1.5" />
                  <p className="text-xs font-black text-slate-900">Conversion-First UI</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Layouts built to generate calls, WhatsApp chats &amp; orders.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <Layers className="w-5 h-5 text-indigo-600 mb-1.5" />
                  <p className="text-xs font-black text-slate-900">Tailored to Your Scope</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    1-page funnels, dynamic CMS, eCommerce, or 3D WebGL.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 mb-1.5" />
                  <p className="text-xs font-black text-slate-900">Transparent INR Pricing</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Clear deliverables, GST-ready billing &amp; dedicated support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. METRICS / COUNTER BAR (Dark Navy #0B123D strip from otomarket.in) */}
      <section className="bg-[#0B123D] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-cyan-300">
              <CountUp end={10} suffix="+" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-300 mt-1 uppercase tracking-wider">
              Years Engineering
            </p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-300">
              <CountUp end={1200} suffix="+" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-300 mt-1 uppercase tracking-wider">
              Indian Businesses
            </p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-amber-300">
              <CountUp end={6} />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-300 mt-1 uppercase tracking-wider">
              Tailored Packages
            </p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-purple-300">
              <CountUp end={48} suffix=" Hr" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-300 mt-1 uppercase tracking-wider">
              Blueprint Turnaround
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
