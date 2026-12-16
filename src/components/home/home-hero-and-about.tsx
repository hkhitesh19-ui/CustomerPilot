'use client'

import Link from 'next/link'
import { Monitor, Smartphone, ShoppingCart, TrendingUp, ArrowRight } from 'lucide-react'
import { CountUp } from '@/components/count-up'

const HERO_BADGES = [
  { label: 'Custom\nDesign', icon: Monitor, bg: 'bg-pink-100 text-pink-600 border-pink-200' },
  { label: 'Mobile\nFriendly', icon: Smartphone, bg: 'bg-purple-100 text-purple-600 border-purple-200' },
  { label: 'E-Commerce\nReady', icon: ShoppingCart, bg: 'bg-rose-100 text-rose-600 border-rose-200' },
  { label: 'Grow\nYour Sales', icon: TrendingUp, bg: 'bg-blue-100 text-blue-600 border-blue-200' },
]

export function HomeHeroAndAbout() {
  return (
    <>
      {/* 1. FULL-BLEED OTOMARKET-STYLE HERO (Left copy + 4 circular badges + gradient pill | Right 5 real iPhones banner) */}
      <section className="relative overflow-hidden bg-[#F5F3FF] border-b border-slate-200/70">
        <img
          src="/images/home/hero-phones-stage.jpg"
          alt="5 Custom eCommerce and Business Website Mockups"
          className="hidden lg:block absolute inset-0 w-full h-full object-cover object-right"
        />
        {/* Soft left readability wash so dark navy text is razor-sharp over the pastel wave */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent w-[54%]"
        />

        <div className="relative max-w-[1340px] mx-auto px-4 sm:px-8 py-12 lg:py-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.28em] text-slate-600">
              MODERN &nbsp;|&nbsp; RESPONSIVE &nbsp;|&nbsp; SALES-FOCUSED
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-black tracking-tight text-[#0B123D] leading-[1.06]">
              Build Your{' '}
              <span className="bg-gradient-to-r from-[#5B21B6] via-[#9333EA] to-[#EC4899] bg-clip-text text-transparent">
                Digital Presence
              </span>
              <br />
              With a Powerful{' '}
              <span className="relative inline-block">
                Website
                <span className="block h-1 w-24 bg-[#EC4899] rounded-full mt-1" />
              </span>
            </h1>

            <p className="text-sm sm:text-base font-semibold text-slate-700 max-w-xl">
              We Don&apos;t Just Build Premium Websites — We Build Custom{' '}
              <strong className="text-[#0943A6]">Sales Machines</strong> tailored to your exact
              requirements.
            </p>

            {/* 4 Pastel Circular Icon Badges (Ditto otomarket.in) */}
            <div className="grid grid-cols-4 gap-3 max-w-md pt-1">
              {HERO_BADGES.map((b) => {
                const Icon = b.icon
                return (
                  <div key={b.label} className="flex flex-col items-center text-center gap-1.5">
                    <div
                      className={`w-12 h-12 rounded-full border ${b.bg} flex items-center justify-center shadow-xs`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 whitespace-pre-line leading-tight">
                      {b.label}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Pink-to-Blue Gradient Pill CTA (Ditto otomarket.in GET STARTED ->) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#packages"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EC4899] via-[#9333EA] to-[#2563EB] hover:opacity-95 text-white text-xs sm:text-sm font-black uppercase tracking-wider px-8 py-3.5 rounded-full shadow-lg transition"
              >
                <span>GET STARTED</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-white border border-slate-300 text-[#0943A6] text-xs sm:text-sm font-extrabold px-5 py-3.5 rounded-full shadow-xs transition"
              >
                <span>Free Quote</span>
              </a>
            </div>
          </div>

          {/* Mobile/Tablet fallback hero visual */}
          <div className="lg:hidden rounded-2xl overflow-hidden shadow-lg border border-white">
            <img
              src="/images/home/hero-phones-stage.jpg"
              alt="Custom Website Mobile Storefront Mockups"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. SECTION HEADING DIVIDER (Ditto "Website Designing Company" + short black underline) */}
      <div className="bg-white py-9 text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
          Website Designing Company
        </h2>
        <div className="w-36 h-[3px] bg-black mx-auto mt-3" />
      </div>

      {/* 3. ABOUT US SECTION (Ditto #F0F0F0 light gray background + real team photo + overlapping white card) */}
      <section id="about" className="bg-[#F0F0F0] py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 grid lg:grid-cols-12 gap-0 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden shadow-lg bg-white">
              <img
                src="/images/home/about-team.jpg"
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
                can be proud of, engineered around your exact requirements to generate leads,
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
