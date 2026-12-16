'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle2, Smartphone, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react'
import { CountUp } from '@/components/count-up'

const HERO_BANNERS = [
  {
    id: 'slide-1',
    badgeLeft: ['Custom Design', 'Mobile Friendly'],
    badgeRight: ['E-commerce Ready', 'Sales Machine'],
    titleTop: 'PROFESSIONAL',
    titleAccent: 'Website Development',
    subtitle: 'We Don’t Just Build Premium Websites — We Build Custom Sales Machines',
    phones: [
      { name: 'Cake Connection', tag: 'Bakery Store', bg: 'from-amber-400 to-orange-500' },
      { name: 'Scent Studio', tag: 'Luxury Perfume', bg: 'from-rose-400 to-pink-600' },
      { name: 'Manikyaa', tag: 'D2C Jewellery', bg: 'from-indigo-500 to-purple-600' },
      { name: 'Mansoof Store', tag: 'Gadgets & Tech', bg: 'from-sky-500 to-blue-600' },
      { name: 'Aura Clinic', tag: 'Booking Funnel', bg: 'from-emerald-500 to-teal-600' },
    ],
  },
  {
    id: 'slide-2',
    badgeLeft: ['E-commerce Websites', 'Payment Integration'],
    badgeRight: ['SEO & Speed Ready', 'Growth OS Sync'],
    titleTop: 'HIGH-CONVERTING',
    titleAccent: 'Sales Machine Websites',
    subtitle: 'Modern | Responsive | Built Around Your Exact Business Requirements',
    phones: [
      { name: 'Taana Atelier', tag: 'Fashion D2C', bg: 'from-purple-500 to-indigo-600' },
      { name: 'Maw & Paw', tag: 'Pet Wellness', bg: 'from-teal-500 to-emerald-600' },
      { name: '3D Product Stage', tag: 'WebGL Showcase', bg: 'from-slate-700 to-indigo-900' },
      { name: 'Vinayak Jewels', tag: 'Catalog + WhatsApp', bg: 'from-amber-500 to-red-500' },
      { name: 'Royal Kitchen', tag: 'Online Ordering', bg: 'from-orange-500 to-rose-600' },
    ],
  },
]

export function HomeHeroAndAbout() {
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlideIdx((p) => (p + 1) % HERO_BANNERS.length), 6000)
    return () => clearInterval(t)
  }, [])

  const current = HERO_BANNERS[slideIdx]

  return (
    <>
      {/* 1. BRIGHT FULL-BLEED HERO BANNER (Ditto otomarket.in white/pastel showcase + multi-phone mockups) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F6FF] via-white to-[#EEF2FF] border-b border-slate-200/80 py-10 lg:py-14">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0943A6]">
              Modern | Responsive | Sales Focused
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight text-[#0B123D] leading-[1.08]">
              {current.titleTop}{' '}
              <span className="bg-gradient-to-r from-[#0943A6] via-[#7C3AED] to-[#C026D3] bg-clip-text text-transparent">
                {current.titleAccent}
              </span>
            </h1>
            <p className="text-sm sm:text-lg font-semibold text-slate-700">
              {current.subtitle}
            </p>

            {/* 4 Purple Pill/Circle Badges (Ditto otomarket.in hero badges) */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {[...current.badgeLeft, ...current.badgeRight].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#9333EA] text-white text-xs font-bold shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-200" />
                  <span>{b}</span>
                </span>
              ))}
            </div>
          </div>

          {/* 5 Angled Smartphone Storefront Mockups Fanned Across Full Width (Ditto otomarket.in hero visual) */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-end">
            {current.phones.map((phone, idx) => (
              <div
                key={phone.name}
                className={`rounded-[26px] border-[5px] border-slate-900 bg-white shadow-xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 ${
                  idx === 2 ? 'lg:scale-105 z-10' : ''
                } ${idx === 4 ? 'hidden sm:block' : ''}`}
              >
                <div className="bg-slate-900 h-4 flex items-center justify-center">
                  <span className="w-10 h-1 rounded-full bg-slate-700" />
                </div>
                <div className={`bg-gradient-to-br ${phone.bg} p-4 text-white h-40 flex flex-col justify-between`}>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black/25 self-start px-2 py-0.5 rounded-full">
                    {phone.tag}
                  </span>
                  <div>
                    <p className="text-sm font-black leading-tight">{phone.name}</p>
                    <p className="text-[10px] text-white/90 mt-0.5">Live Conversion Layout</p>
                  </div>
                </div>
                <div className="p-2.5 bg-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-700">
                  <span>Order / Book</span>
                  <span className="text-emerald-600">WhatsApp Sync</span>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Action Row + Slide Dots */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 bg-[#0943A6] hover:bg-[#00329E] text-white text-xs sm:text-sm font-extrabold px-6 py-3 rounded-xl shadow-md transition"
            >
              <span>View Website Plans (From ₹999)</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 bg-[#277128] hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold px-6 py-3 rounded-xl shadow-md transition"
            >
              <span>Get Free Quote</span>
            </a>
            <div className="flex items-center gap-2 ml-2">
              {HERO_BANNERS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-7 bg-[#0943A6]' : 'w-2.5 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION HEADING DIVIDER (Ditto "Website Designing Company" + short solid black underline) */}
      <div className="bg-white py-9 text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
          Website Designing &amp; Sales Machine Company
        </h2>
        <div className="w-36 h-[3px] bg-black mx-auto mt-3" />
      </div>

      {/* 3. ABOUT US SECTION (Ditto #F0F0F0 light gray background + overlapping white card) */}
      <section id="about" className="bg-[#F0F0F0] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-0 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden shadow-lg bg-white">
              <img
                src="/images/custom-web/hero-3d-stage.jpg"
                alt="CustomerPilot Website Engineering Team"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:-ml-12 z-10 mt-6 lg:mt-0">
            <div className="bg-white p-8 sm:p-10 shadow-xl rounded-xl space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B123D] uppercase tracking-tight">
                ABOUT US
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Welcome to <strong className="text-[#0943A6]">CustomerPilot</strong> Website Design
                &amp; Sales Machine Studio. We create all kinds of websites — we build websites you
                can be proud of, engineered around your exact business requirements to generate leads,
                bookings, and online orders.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>Web Design &amp; Development</strong> — We build high-converting Dynamic,
                eCommerce, Booking, and 3D Interactive websites.
                <br />
                <strong>Growth OS Integration</strong> — Plug your website directly into our{' '}
                <Link href="/growth-os" className="text-[#0943A6] font-bold underline">
                  CustomerPilot Growth OS
                </Link>{' '}
                (WhatsApp Loyalty, AI Google Reviews &amp; Smart POS).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. METRICS / COUNTER BAR (Ditto Dark Navy #0B123D band) */}
      <section className="bg-[#0B123D] text-white py-12">
        <div className="max-w-[1140px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-sm font-bold text-slate-200 mb-1">Years</p>
            <div className="text-4xl font-black text-white">
              <CountUp end={10} suffix="+" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-200 mb-1">Happy Clients</p>
            <div className="text-4xl font-black text-white">
              <CountUp end={1200} suffix="+" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-200 mb-1">Startup Growth</p>
            <div className="text-4xl font-black text-white">
              <CountUp end={10} suffix="+" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-200 mb-1">Core Engines</p>
            <div className="text-4xl font-black text-white">
              <CountUp end={6} suffix="+" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
