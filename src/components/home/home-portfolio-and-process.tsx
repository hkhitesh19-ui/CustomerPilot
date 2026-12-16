'use client'

import Link from 'next/link'
import { Globe, ShoppingBag, Box, Phone, Mail } from 'lucide-react'

const MOBILE_SHOWCASE = [
  { name: 'Cake Connection', type: 'Bakery & Cakes', gradient: 'from-amber-400 to-rose-500' },
  { name: 'Maw & Paw', type: 'Pet Care & Shop', gradient: 'from-emerald-400 to-teal-600' },
  { name: 'Manikyaa Store', type: 'Jewellery D2C', gradient: 'from-indigo-500 to-purple-600' },
  { name: 'Smart Kitchen', type: 'Home Appliances', gradient: 'from-orange-400 to-red-500' },
  { name: 'Dipika Beauty', type: 'Salon & Booking', gradient: 'from-pink-500 to-rose-600' },
  { name: 'Scent Studio', type: 'Luxury Perfume', gradient: 'from-sky-500 to-blue-700' },
]

const DESKTOP_SHOWCASE = [
  {
    title: 'Fashion & Apparel D2C Store',
    subtitle: 'E-commerce Website · Cart & Razorpay',
    image: '/images/custom-web/fashion-indigo.jpg',
  },
  {
    title: '3D Interactive Product Experience',
    subtitle: 'WebGL & Three.js Custom Build',
    image: '/images/custom-web/hero-3d-stage.jpg',
  },
  {
    title: 'Boutique & Lead-Gen Website',
    subtitle: 'Dynamic CMS + WhatsApp Conversion',
    image: '/images/custom-web/fashion-terracotta.jpg',
  },
]

const CORE_CARDS = [
  {
    title: 'Dynamic Website',
    subtitle: 'Mini ₹999 · Starter ₹2,999 · Business CMS ₹4,999',
    icon: Globe,
    href: '/services/custom-website-development#packages',
  },
  {
    title: 'Ecommerce Website',
    subtitle: 'Complete Storefront + Gateway · ₹14,999',
    icon: ShoppingBag,
    href: '/services/custom-website-development#packages',
  },
  {
    title: 'Sales Machine & 3D Web',
    subtitle: '3D Interactive ₹34,999 + Growth OS Sync',
    icon: Box,
    href: '/services/custom-website-development#packages',
  },
]

const PROCESS_STEPS = [
  { num: '01', title: 'Analysis' },
  { num: '02', title: 'Plan' },
  { num: '03', title: 'Design' },
  { num: '04', title: 'Development' },
  { num: '05', title: 'Responsive' },
  { num: '06', title: 'Changes' },
  { num: '07', title: 'Final' },
  { num: '08', title: 'Launch' },
]

export function HomePortfolioAndProcess() {
  return (
    <>
      {/* 5. OUR RECENT WEBSITE (Ditto otomarket.in: 6 mobile mockups + 3 desktop laptop mockups) */}
      <section id="portfolio" className="bg-white py-14">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-black">Our Recent Website</h2>
            <div className="w-32 h-[3px] bg-black mx-auto mt-3" />
          </div>

          {/* Top Row: 6 Vertical Mobile Mockups */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MOBILE_SHOWCASE.map((item) => (
              <a
                key={item.name}
                href="#enquiry"
                className="group rounded-[22px] border-4 border-slate-900 bg-white overflow-hidden shadow-md hover:-translate-y-1 transition"
              >
                <div className="bg-slate-900 h-3.5 flex justify-center items-center">
                  <span className="w-8 h-1 bg-slate-700 rounded-full" />
                </div>
                <div
                  className={`bg-gradient-to-br ${item.gradient} h-40 p-3 text-white flex flex-col justify-between`}
                >
                  <span className="text-[9px] font-bold uppercase bg-black/25 self-start px-2 py-0.5 rounded-full">
                    Demo
                  </span>
                  <div>
                    <p className="text-xs font-black">{item.name}</p>
                    <p className="text-[10px] text-white/90">{item.type}</p>
                  </div>
                </div>
                <div className="py-2 px-2.5 bg-slate-50 text-[10px] font-bold text-[#0943A6] flex justify-between">
                  <span>View Style</span>
                  <span>→</span>
                </div>
              </a>
            ))}
          </div>

          {/* Bottom Row: 3 Wide Laptop Mockups */}
          <div className="grid md:grid-cols-3 gap-6">
            {DESKTOP_SHOWCASE.map((desk) => (
              <Link
                key={desk.title}
                href="/services/custom-website-development"
                className="group block rounded-2xl border border-slate-200 bg-slate-100 p-3 shadow-sm hover:shadow-lg transition"
              >
                <div className="rounded-xl overflow-hidden border-4 border-slate-900 bg-slate-900 aspect-[16/10]">
                  <img
                    src={desk.image}
                    alt={desk.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="h-2.5 bg-slate-300 rounded-b-xl mx-6" />
                <div className="mt-3 text-center">
                  <p className="text-sm font-black text-slate-900">{desk.title}</p>
                  <p className="text-xs font-semibold text-[#0943A6]">{desk.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORE SERVICES 3-CARD ROW (Ditto otomarket.in white card + solid #0943A6 blue bottom bar) */}
      <section className="bg-white pb-14 pt-4">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 grid md:grid-cols-3 gap-7">
          {CORE_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md hover:shadow-xl transition flex flex-col justify-between"
              >
                <div className="p-8 flex flex-col items-center text-center space-y-3 bg-gradient-to-b from-slate-50 to-white">
                  <div className="w-16 h-16 rounded-2xl bg-[#E8E8FC] text-[#0943A6] flex items-center justify-center group-hover:scale-105 transition">
                    <Icon className="w-8 h-8" />
                  </div>
                  <p className="text-xs font-bold text-slate-600">{card.subtitle}</p>
                </div>
                <div className="bg-[#0943A6] group-hover:bg-[#00329E] text-white text-center py-4 px-4 font-bold text-base tracking-wide transition-colors">
                  {card.title}
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 7. MID-PAGE SOLID BLACK CONTACT CALLOUT BAND (Ditto otomarket.in black band) */}
      <section className="bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <h2 className="text-xl sm:text-3xl font-bold underline underline-offset-8 decoration-white">
            Just give us a call or send us a message below. Go ahead!
          </h2>
          <p className="pt-2">
            <a
              href="tel:+919033304707"
              className="inline-flex items-center gap-2 text-lg sm:text-2xl font-bold text-white hover:text-cyan-300 transition"
            >
              <Phone className="w-5 h-5" />
              <span>+91 90333 04707</span>
            </a>
          </p>
          <p>
            <a
              href="mailto:support@customerpilot.in"
              className="inline-flex items-center gap-2 text-base sm:text-xl font-medium text-slate-200 hover:text-cyan-300 transition"
            >
              <Mail className="w-5 h-5" />
              <span>support@customerpilot.in</span>
            </a>
          </p>
        </div>
      </section>

      {/* 8. 8-STEP WORKFLOW SECTION (Ditto #E8E8FC soft lavender 4x2 grid) */}
      <section className="bg-[#E8E8FC] py-14">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="border-b-2 border-[#0943A6] pb-3">
              <div className="text-4xl font-black bg-gradient-to-r from-[#0943A6] to-[#9B51E0] bg-clip-text text-transparent">
                {step.num}
              </div>
              <p className="text-lg font-bold text-[#0B123D] mt-1">{step.title}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
