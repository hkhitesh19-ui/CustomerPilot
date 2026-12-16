'use client'

import Link from 'next/link'
import { Phone, Mail, Search, ShoppingCart, Star } from 'lucide-react'

const MOBILE_SHOWCASE = [
  {
    name: 'Cake Connection',
    type: 'Bakery & Cakes',
    headerBg: 'bg-rose-600',
    heroBg: 'from-amber-400 to-rose-500',
    badge: '100% Eggless',
    items: [
      { title: 'Choco Truffle', price: '₹549' },
      { title: 'Red Velvet', price: '₹649' },
    ],
  },
  {
    name: 'Maw & Paw',
    type: 'Pet Care & Shop',
    headerBg: 'bg-teal-700',
    heroBg: 'from-emerald-400 to-teal-600',
    badge: 'Vet Approved',
    items: [
      { title: 'Puppy Treats', price: '₹299' },
      { title: 'Grooming Spa', price: '₹799' },
    ],
  },
  {
    name: 'Manikyaa',
    type: 'Jewellery D2C',
    headerBg: 'bg-indigo-900',
    heroBg: 'from-indigo-500 to-purple-600',
    badge: 'Festive Drop',
    items: [
      { title: 'Kundan Set', price: '₹1,499' },
      { title: 'Pearl Drops', price: '₹899' },
    ],
  },
  {
    name: 'Mansoof Store',
    type: 'Smart Gadgets',
    headerBg: 'bg-blue-700',
    heroBg: 'from-orange-500 to-red-600',
    badge: 'Under ₹999',
    items: [
      { title: 'Smart Watch', price: '₹999' },
      { title: 'AirPods Pro', price: '₹799' },
    ],
  },
  {
    name: 'Dipika Beauty',
    type: 'Salon & Bridal',
    headerBg: 'bg-pink-700',
    heroBg: 'from-pink-500 to-rose-600',
    badge: 'Book Slot',
    items: [
      { title: 'Bridal Glow', price: '₹4,999' },
      { title: 'Hair Spa', price: '₹899' },
    ],
  },
  {
    name: 'Scent Studio',
    type: 'Luxury Perfume',
    headerBg: 'bg-slate-900',
    heroBg: 'from-sky-500 to-blue-700',
    badge: 'Bestseller',
    items: [
      { title: 'Oud Royale', price: '₹1,299' },
      { title: 'Citrus Mist', price: '₹999' },
    ],
  },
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
    image: '/images/home/services-devices.jpg',
    href: '/services/custom-website-development#packages',
  },
  {
    title: 'Ecommerce Website',
    subtitle: 'Complete Storefront + Gateway · ₹14,999',
    image: '/images/custom-web/fashion-indigo.jpg',
    href: '/services/custom-website-development#packages',
  },
  {
    title: 'Sales Machine & 3D Web',
    subtitle: '3D Interactive ₹34,999 + Growth OS Sync',
    image: '/images/custom-web/hero-3d-stage.jpg',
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
      {/* 5. OUR RECENT WEBSITE (Ditto otomarket.in: 6 tall realistic phone mockups + 3 laptop mockups) */}
      <section id="portfolio" className="bg-white py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-black">Our Recent Website</h2>
            <div className="w-32 h-[3px] bg-black mx-auto mt-3" />
          </div>

          {/* Top Row: 6 Tall Crisp Smartphone Storefront UIs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MOBILE_SHOWCASE.map((item) => (
              <a
                key={item.name}
                href="#enquiry"
                className="group min-h-[275px] rounded-[24px] border-[3px] border-[#4A3B2C] bg-white overflow-hidden shadow-md hover:-translate-y-1 transition flex flex-col"
              >
                {/* Status Bar + Store Header */}
                <div className={`${item.headerBg} text-white px-2.5 pt-1.5 pb-2`}>
                  <div className="flex items-center justify-between text-[7px] opacity-80 mb-1">
                    <span>9:41</span>
                    <span className="w-8 h-1 bg-black/40 rounded-full" />
                    <span>5G</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-black">
                    <span className="truncate">{item.name}</span>
                    <div className="flex items-center gap-1 opacity-95">
                      <Search className="w-2.5 h-2.5" />
                      <ShoppingCart className="w-2.5 h-2.5" />
                    </div>
                  </div>
                </div>

                {/* Storefront Hero Banner */}
                <div className={`bg-gradient-to-r ${item.heroBg} px-2.5 py-4 text-white`}>
                  <span className="inline-block text-[8px] font-black uppercase bg-black/25 px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                  <p className="text-xs font-black leading-tight mt-1">{item.type}</p>
                  <div className="flex items-center gap-0.5 text-amber-200 mt-1">
                    <Star className="w-2.5 h-2.5 fill-amber-200" />
                    <Star className="w-2.5 h-2.5 fill-amber-200" />
                    <Star className="w-2.5 h-2.5 fill-amber-200" />
                    <Star className="w-2.5 h-2.5 fill-amber-200" />
                    <Star className="w-2.5 h-2.5 fill-amber-200" />
                  </div>
                </div>

                {/* Dense 2-Column Product Cards Grid inside Phone */}
                <div className="p-2 bg-slate-50 grid grid-cols-2 gap-1.5 flex-1">
                  {item.items.map((prod) => (
                    <div
                      key={prod.title}
                      className="rounded-lg bg-white border border-slate-200 p-1.5 text-center flex flex-col justify-between"
                    >
                      <div className={`h-14 rounded bg-gradient-to-br ${item.heroBg} opacity-20 mb-1`} />
                      <p className="text-[8px] font-bold text-slate-800 truncate">{prod.title}</p>
                      <p className="text-[9px] font-black text-[#0943A6]">{prod.price}</p>
                    </div>
                  ))}
                </div>

                <div className="py-1.5 px-2.5 bg-white border-t border-slate-100 text-[9px] font-extrabold text-[#0943A6] flex justify-between">
                  <span>Order / Book</span>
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

      {/* 6. CORE SERVICES 3-CARD ROW (Ditto otomarket.in: full-bleed device mockup directly above solid #0943A6 blue bar) */}
      <section className="bg-white pb-14 pt-4">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 grid md:grid-cols-3 gap-7">
          {CORE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md hover:shadow-xl transition flex flex-col justify-between"
            >
              <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-[#0943A6] group-hover:bg-[#00329E] text-white text-center py-4 px-4 font-bold text-base tracking-wide transition-colors">
                {card.title}
              </div>
            </Link>
          ))}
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
