'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Smartphone, Monitor, ArrowRight, Phone, MessageSquare, Mail,
  Globe, ShoppingBag, Box
} from 'lucide-react'

const MOBILE_DEMOS = [
  {
    title: 'Cake Connection',
    category: 'Bakery & Custom Orders',
    metric: 'WhatsApp Menu + Stamps',
    accent: 'from-amber-500 to-rose-500',
    tag: 'Demo Project',
  },
  {
    title: 'Manikyaa Ethnic',
    category: 'D2C Fashion Store',
    metric: 'Cart + UPI Checkout',
    accent: 'from-indigo-600 to-purple-600',
    tag: 'Demo Project',
  },
  {
    title: 'SmileCraft Dental',
    category: 'Clinic Booking Funnel',
    metric: 'Instant Slot Booking',
    accent: 'from-cyan-600 to-blue-600',
    tag: 'Demo Project',
  },
  {
    title: 'Aura Skincare',
    category: '3D Product Showcase',
    metric: 'Interactive 360° View',
    accent: 'from-emerald-600 to-teal-600',
    tag: 'Demo Project',
  },
]

const DESKTOP_DEMOS = [
  {
    title: 'Luxury D2C Apparel & Storefront',
    category: 'eCommerce Website · ₹14,999 Tier',
    image: '/images/custom-web/fashion-indigo.jpg',
    description: 'Product catalog up to 500 items, Razorpay/COD checkout, coupon engine & order tracking.',
  },
  {
    title: '3D Interactive Brand Experience',
    category: '3D Interactive Website · ₹34,999 Tier',
    image: '/images/custom-web/hero-3d-stage.jpg',
    description: 'WebGL & Three.js scroll animations, interactive 3D product rotation & mobile optimization.',
  },
  {
    title: 'Modern Boutique & Lead-Gen Studio',
    category: 'Business / Pro CMS · ₹4,999 – ₹7,999',
    image: '/images/custom-web/fashion-terracotta.jpg',
    description: 'Dynamic CMS admin panel, enquiry management, gallery & WhatsApp conversion routing.',
  },
]

const CORE_SOLUTIONS = [
  {
    title: 'Dynamic & Business Websites',
    subtitle: 'Mini (₹999), Starter (₹2,999), Business CMS (₹4,999) & Pro (₹7,999)',
    icon: Globe,
    description:
      'Conversion-focused 1-page to 12-page business websites with CMS admin panel, WhatsApp integration, Google Maps, and enquiry management.',
    href: '/services/custom-website-development#packages',
  },
  {
    title: 'eCommerce & Online Stores',
    subtitle: 'Complete D2C Storefront · ₹14,999 (Save 50%)',
    icon: ShoppingBag,
    description:
      'Full online store with product search, cart, Razorpay/Cashfree payment gateway, inventory, coupons, invoices & shipping integration.',
    href: '/services/custom-website-development#packages',
  },
  {
    title: '3D Interactive & Custom Apps',
    subtitle: 'WebGL / Three.js Showcase · ₹34,999 (Save 50%)',
    icon: Box,
    description:
      'Immersive 3D product visualization, scroll-driven storytelling, and custom workflows engineered to make your brand unforgettable.',
    href: '/services/custom-website-development#packages',
  },
]

const PROCESS_STEPS = [
  { num: '01', title: 'Analysis', desc: 'Understand your business goals & target buyers' },
  { num: '02', title: 'Plan', desc: 'Architecture, sitemap & conversion funnel blueprint' },
  { num: '03', title: 'Design', desc: 'Custom high-trust UI tailored to your brand' },
  { num: '04', title: 'Development', desc: 'Clean Next.js / CMS / eCommerce engineering' },
  { num: '05', title: 'Responsive', desc: 'Pixel-perfect mobile, tablet & desktop polish' },
  { num: '06', title: 'Changes', desc: 'Structured revision rounds until you approve' },
  { num: '07', title: 'Final', desc: 'Speed, SEO, SSL & checkout QA testing' },
  { num: '08', title: 'Launch', desc: 'Go live + bug-fix support & Growth OS sync' },
]

export function HomePortfolioAndProcess() {
  const [activeTab, setActiveTab] = useState<'all' | 'mobile' | 'desktop'>('all')

  return (
    <>
      {/* 5. PORTFOLIO SHOWCASE — "Our Recent Websites & Demo Builds" */}
      <section id="portfolio" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#0943A6]">
              Live Craft &amp; Demo Showcase
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              Our Recent Websites &amp; Sales Machine Builds
            </h2>
            <div className="w-20 h-1 bg-slate-900 mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
              Every layout below is built for speed, mobile conversion, and clear buyer action.
              (Demo showcases clearly labeled; real custom scope tailored to your business.)
            </p>

            {/* Filter Tabs */}
            <div className="inline-flex items-center gap-2 bg-slate-100 p-1 rounded-xl pt-1">
              {(['all', 'mobile', 'desktop'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-extrabold capitalize transition ${
                    activeTab === tab
                      ? 'bg-[#0943A6] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'all' ? 'All Previews' : `${tab} Views`}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Showcase Row */}
          {(activeTab === 'all' || activeTab === 'mobile') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#0943A6]" />
                  <span>Mobile-First Storefronts &amp; Funnels</span>
                </h3>
                <Link
                  href="/services/custom-website-development"
                  className="text-xs font-bold text-[#0943A6] hover:underline flex items-center gap-1"
                >
                  <span>Full Interactive Explorer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {MOBILE_DEMOS.map((demo) => (
                  <div
                    key={demo.title}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-4 hover:shadow-md transition"
                  >
                    <div
                      className={`rounded-2xl bg-gradient-to-br ${demo.accent} p-5 text-white h-44 flex flex-col justify-between shadow-inner`}
                    >
                      <span className="self-start text-[10px] font-black uppercase tracking-wider bg-black/25 px-2.5 py-0.5 rounded-full">
                        {demo.tag}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white/85">{demo.category}</p>
                        <p className="text-lg font-black mt-0.5">{demo.title}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700">{demo.metric}</span>
                      <a
                        href="#enquiry"
                        className="text-xs font-extrabold text-[#0943A6] hover:underline"
                      >
                        Request Similar →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Desktop Showcase Row */}
          {(activeTab === 'all' || activeTab === 'desktop') && (
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Monitor className="w-4 h-4 text-[#0943A6]" />
                <span>Desktop &amp; 3D Brand Experiences</span>
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {DESKTOP_DEMOS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg transition flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[11px] font-extrabold text-[#0943A6] uppercase tracking-wider">
                          {item.category}
                        </span>
                        <h4 className="text-base font-black text-slate-900 mt-1">{item.title}</h4>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <Link
                        href="/services/custom-website-development"
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0943A6] hover:underline"
                      >
                        <span>Explore Specs &amp; Features</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. CORE SERVICES 3-CARD GRID (Upgraded from otomarket.in's non-clickable cards to real links) */}
      <section className="bg-slate-50 py-14 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Whatever Your Business Needs Online, We Build It
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Click any solution below to see the complete feature matrix &amp; INR package breakdown.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CORE_SOLUTIONS.map((sol) => {
              const Icon = sol.icon
              return (
                <Link
                  key={sol.title}
                  href={sol.href}
                  className="group rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div className="p-7 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#0943A6]/10 text-[#0943A6] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className="text-[11px] font-bold text-indigo-600">{sol.subtitle}</p>
                    <h3 className="text-xl font-black text-slate-900">{sol.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {sol.description}
                    </p>
                  </div>
                  <div className="bg-[#0943A6] group-hover:bg-[#00329E] text-white px-6 py-3.5 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider transition-colors">
                    <span>{sol.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. MID-PAGE BLACK CONTACT CALLOUT BAND (With REAL clickable tel:, WhatsApp & scroll) */}
      <section className="bg-slate-950 text-white py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-3xl font-black underline decoration-cyan-400 underline-offset-8">
            Just give us a call or send us a message below. Go ahead!
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href="tel:+919033304707"
              className="inline-flex items-center gap-2 text-base sm:text-xl font-black text-cyan-300 hover:text-cyan-200 transition"
            >
              <Phone className="w-5 h-5" />
              <span>+91 90333 04707</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a
              href="mailto:support@customerpilot.in"
              className="inline-flex items-center gap-2 text-sm sm:text-lg font-bold text-white hover:text-cyan-300 transition"
            >
              <Mail className="w-5 h-5 text-emerald-400" />
              <span>support@customerpilot.in</span>
            </a>
            <a
              href="https://wa.me/919033304707?text=Hi%20CustomerPilot%2C%20I%20want%20to%20discuss%20a%20custom%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. 8-STEP WORKFLOW / PROCESS SECTION (Lavender #E8E8FC 4x2 Grid) */}
      <section className="bg-[#E8E8FC] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Our 8-Step Website Engineering Process
            </h2>
            <div className="w-20 h-1 bg-[#0943A6] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white/90 rounded-2xl p-5 border-b-4 border-[#0943A6] shadow-xs"
              >
                <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-[#0943A6] to-[#9B51E0] bg-clip-text text-transparent">
                  {step.num}
                </div>
                <h3 className="text-base font-black text-slate-900 mt-1">{step.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
