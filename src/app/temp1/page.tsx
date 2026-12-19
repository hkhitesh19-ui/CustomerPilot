'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Bot,
  Cake,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Coffee,
  CreditCard,
  Dumbbell,
  Gem,
  Gift,
  Globe,
  Headphones,
  HeartPulse,
  Layers,
  Lock,
  Menu,
  MessageSquare,
  PawPrint,
  Play,
  QrCode,
  Receipt,
  Repeat,
  Rocket,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  Utensils,
  Volume2,
  X,
  Zap,
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

const HERO_INDUSTRIES = [
  { name: 'Bakeries & Cakes', icon: Cake, color: 'bg-cyan-50 text-[#0566E8] border-cyan-200' },
  { name: 'Cafes & Coffee', icon: Coffee, color: 'bg-blue-50 text-[#041E3A] border-blue-200' },
  { name: 'Restaurants', icon: Utensils, color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { name: 'Salons & Spas', icon: Scissors, color: 'bg-sky-50 text-[#0566E8] border-sky-200' },
  { name: 'Health & Clinics', icon: HeartPulse, color: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
  { name: 'Fitness & Gyms', icon: Dumbbell, color: 'bg-blue-50 text-[#0566E8] border-blue-200' },
  { name: 'Retail & Nutrition', icon: ShoppingBag, color: 'bg-teal-50 text-[#041E3A] border-teal-200' },
  { name: 'Jewellery & Ethnic', icon: Gem, color: 'bg-sky-50 text-sky-800 border-sky-200' },
  { name: 'Pet Care & Grooming', icon: PawPrint, color: 'bg-cyan-50 text-[#0566E8] border-cyan-200' },
  { name: 'And Many More', icon: QrCode, color: 'bg-slate-50 text-[#041E3A] border-slate-200' },
]

const SCAN_STEPS = [
  {
    id: 0,
    num: '1',
    title: '1. Scan',
    subtitle: 'Camera on your Counter QR',
    screenTitle: 'Cake Connection VIP',
    screenDesc: 'Scan complete! Opening WhatsApp loyalty check-in...',
    badge: 'Zero App Store',
  },
  {
    id: 1,
    num: '2',
    title: '2. Tap',
    subtitle: 'One tap to claim stamp & review',
    screenTitle: '+1 Stamp Credited!',
    screenDesc: '7/10 Stamps collected · Tap below to post 10s AI Google Review',
    badge: 'Instant WhatsApp',
  },
  {
    id: 2,
    num: '3',
    title: '3. Repeat',
    subtitle: 'Automated rewards & GST bills',
    screenTitle: 'Reward Unlocked 🎁',
    screenDesc: 'FREE 500gm Truffle Cake ready · +2 Bonus Stamps added!',
    badge: 'Lifetime Regular',
  },
]

const FAQS = [
  {
    q: 'How long does it take to launch CustomerPilot at my store?',
    a: 'Less than 2 minutes. Sign up, connect your Google Business Profile & WhatsApp, print your branded Counter QR Standee, and start collecting stamps and 5-star reviews the same day.',
  },
  {
    q: 'Do my customers need to download any mobile app?',
    a: 'No app download at all. Everything runs directly inside WhatsApp and your customer’s mobile browser — zero friction for walk-in buyers.',
  },
  {
    q: 'Is Smart AI Google Review safe for my Google Business Profile?',
    a: 'Yes. Real walk-in customers post authentic reviews from their own Google accounts. CustomerPilot never uses fake bots or review gating, and AI replies wait 60 seconds before publishing.',
  },
  {
    q: 'Is GST invoicing & WhatsApp billing supported?',
    a: 'Yes! With Smart POS & Billing, you can generate thermal receipts or full GST tax invoices (CGST/SGST/IGST) and send the PDF straight to the customer’s WhatsApp with 1 click.',
  },
  {
    q: 'Can I manage multiple store branches from one account?',
    a: 'Yes. Growth, Complete, and Agency plans support multi-location dashboards, separate keyword profiles, and unified analytics.',
  },
]

export default function Temp1NeonCartsClonePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeScanStep, setActiveScanStep] = useState(0)
  const [heroDotIndex, setHeroDotIndex] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [demoModalOpen, setDemoModalOpen] = useState(false)

  // Auto-cycle the 3-step phone spotlight like NeonCarts QuickInstall
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScanStep((prev) => (prev + 1) % 3)
    }, 3600)
    return () => clearInterval(timer)
  }, [])

  // Auto-cycle Hero industry indicator dots
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroDotIndex((prev) => (prev + 1) % 5)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const currentStep = SCAN_STEPS[activeScanStep]

  return (
    <div
      className="min-h-screen bg-[#F6FAFF] text-[#041E3A] selection:bg-[#00D4D8]/30 selection:text-[#041E3A]"
      style={{ fontFamily: "'Plus Jakarta Sans', Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Subtle Mesh Background Blobs matching NeonCarts' soft ambient aesthetic in CP Logo Cyan/Blue */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#00E1D9]/12 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-[#0566E8]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-[#00D4D8]/10 blur-3xl" />
      </div>

      {/* 1. Sticky Glass Navbar (65px height, exact NeonCarts structure) */}
      <header className="sticky top-0 z-40 h-[65px] bg-white/85 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link href="/temp1" className="flex items-center gap-2 shrink-0">
            <BrandLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#041E3A]/85">
            <a href="#pillars" className="inline-flex items-center gap-1 hover:text-[#0566E8] transition">
              Why CustomerPilot <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#tools" className="inline-flex items-center gap-1 hover:text-[#0566E8] transition">
              Products <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#pricing" className="hover:text-[#0566E8] transition">
              Pricing
            </a>
            <a href="#industries" className="hover:text-[#0566E8] transition">
              Solutions
            </a>
            <a href="#faq" className="inline-flex items-center gap-1 hover:text-[#0566E8] transition">
              Resources <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="px-3.5 py-2 text-sm font-semibold text-[#041E3A] hover:text-[#0566E8] transition"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#00C2C7] to-[#0566E8] hover:opacity-95 shadow-md shadow-[#0566E8]/20 inline-flex items-center gap-1.5 transition"
            >
              Start free trial <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#041E3A]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2.5 shadow-lg">
            <a href="#pillars" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold">
              Why CustomerPilot
            </a>
            <a href="#tools" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold">
              Products &amp; Tools
            </a>
            <a href="#industries" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold">
              Industries
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold">
              Pricing
            </a>
            <div className="pt-2 flex gap-2">
              <Link href="/login" className="flex-1 py-2 text-center rounded-full border border-slate-200 text-sm font-bold">
                Log in
              </Link>
              <Link
                href="/signup"
                className="flex-1 py-2 text-center rounded-full bg-gradient-to-r from-[#00C2C7] to-[#0566E8] text-white text-sm font-bold"
              >
                Start free trial
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Showcase Card (Exact NeonCarts Floating Container + Visual Flow + Industry Strip) */}
      <section className="pt-6 pb-6 px-4 sm:px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-[28px] bg-gradient-to-br from-white via-[#F4FAFF] to-[#E6F8FA] border border-white shadow-[0_20px_60px_-15px_rgba(5,102,232,0.12)] overflow-hidden p-6 sm:p-10"
        >
          {/* Decorative soft glow inside hero card */}
          <div className="absolute -top-20 right-1/4 w-80 h-80 bg-[#00E1D9]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-[#0566E8]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Handwritten script accent on top-right (just like NeonCarts!) */}
          <div
            className="hidden xl:block absolute top-6 right-8 text-right text-[#041E3A]/85 leading-tight -rotate-3 select-none"
            style={{ fontFamily: "'Dancing Script', cursive", fontSize: '22px' }}
          >
            Your Store.
            <br />
            Every Walk-In.
            <br />
            Lifetime.
          </div>

          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F7FA] border border-[#00C2C7]/30 text-[11px] font-extrabold uppercase tracking-wider text-[#0566E8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C2C7] animate-pulse" />
                ALL-IN-ONE RETENTION &amp; REVIEW OS
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-[#041E3A]">
                Everything You Need to{' '}
                <span className="bg-gradient-to-r from-[#00B8C4] to-[#0566E8] bg-clip-text text-transparent">
                  Retain, Review &amp; Grow
                </span>{' '}
                Your Local Business
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Launch WhatsApp digital stamp cards, AI-crafted 5-star Google reviews, automated owner replies, and
                GST billing — all in one platform.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-[#041E3A]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#00C2C7]/20 text-[#0566E8] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  No App Download
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#00C2C7]/20 text-[#0566E8] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  2-Min Setup
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#00C2C7]/20 text-[#0566E8] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  Scalable for Growth
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/signup"
                  className="px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#00C2C7] to-[#0566E8] hover:opacity-95 shadow-lg shadow-[#0566E8]/25 inline-flex items-center gap-2 transition"
                >
                  Start Your Store Today <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="px-5 py-3 rounded-full text-sm font-bold text-[#041E3A] bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <Play className="w-4 h-4 text-[#0566E8]" /> Watch Demo
                </button>
              </div>
            </div>

            {/* Hero Right Column: NeonCarts-style Floating Workflow Nodes + Laptop & Phone Mockups */}
            <div className="lg:col-span-7 relative pt-4 lg:pt-2">
              {/* Top Floating Workflow Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                {[
                  { icon: QrCode, title: 'Counter QR', sub: '2-sec scan', delay: 0 },
                  { icon: MessageSquare, title: 'WhatsApp Stamp', sub: 'Auto credited', delay: 0.1 },
                  { icon: Star, title: 'AI 5★ Review', sub: '10-sec draft', delay: 0.2 },
                  { icon: Bot, title: 'AI AutoReply', sub: '60s safe queue', delay: 0.3 },
                ].map((node) => (
                  <motion.div
                    key={node.title}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, delay: node.delay, ease: 'easeInOut' }}
                    className="bg-white/95 backdrop-blur rounded-2xl p-2.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00D4D8]/20 to-[#0566E8]/15 text-[#0566E8] flex items-center justify-center shrink-0">
                      <node.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#041E3A] truncate">{node.title}</div>
                      <div className="text-[10px] text-slate-500 truncate">{node.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Central Laptop + Phone Mockup Pair */}
              <div className="relative flex items-end justify-center gap-3">
                {/* Laptop Dashboard Frame */}
                <div className="w-full max-w-[460px] rounded-2xl bg-[#041E3A] p-2 shadow-2xl border border-slate-700/60">
                  <div className="bg-white rounded-xl overflow-hidden">
                    <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500">customerpilot.in/dashboard</span>
                      <span className="text-[10px] font-bold text-[#0566E8]">Live</span>
                    </div>
                    <div className="p-3.5 space-y-3">
                      <div className="rounded-xl bg-gradient-to-r from-[#041E3A] via-[#073362] to-[#0566E8] p-3.5 text-white flex items-center justify-between">
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-[#00E1D9] font-bold">
                            Cake Connection · Live Queue
                          </div>
                          <div className="text-sm font-extrabold mt-0.5">1,284 VIP Customers Active</div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#00E1D9] text-[#041E3A] text-[10px] font-extrabold">
                          +42% Repeat
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-lg bg-[#F4F9FF] p-2 border border-blue-100">
                          <div className="text-xs font-extrabold text-[#041E3A]">4.9 ★</div>
                          <div className="text-[10px] text-slate-500">Google Rating</div>
                        </div>
                        <div className="rounded-lg bg-[#E6F7FA] p-2 border border-cyan-100">
                          <div className="text-xs font-extrabold text-[#0566E8]">319</div>
                          <div className="text-[10px] text-slate-500">Rewards Claimed</div>
                        </div>
                        <div className="rounded-lg bg-[#F4F9FF] p-2 border border-blue-100">
                          <div className="text-xs font-extrabold text-[#041E3A]">100%</div>
                          <div className="text-[10px] text-slate-500">Auto-Replied</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overlapping Mobile Phone Mockup */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:block w-[165px] shrink-0 rounded-[24px] bg-[#041E3A] p-1.5 shadow-2xl border-2 border-[#00D4D8]/40 -ml-10 z-10"
                >
                  <div className="bg-white rounded-[18px] overflow-hidden">
                    <div className="bg-gradient-to-r from-[#00C2C7] to-[#0566E8] text-white px-2.5 py-2 text-[10px] font-bold flex items-center justify-between">
                      <span>VIP Stamp Card</span>
                      <span>7/10 ★</span>
                    </div>
                    <div className="p-2.5 space-y-2">
                      <div className="grid grid-cols-5 gap-1">
                        {Array.from({ length: 10 }).map((_, idx) => (
                          <div
                            key={idx}
                            className={`h-5 rounded flex items-center justify-center text-[9px] font-bold ${
                              idx < 7
                                ? 'bg-[#0566E8] text-white'
                                : 'bg-slate-100 text-slate-400 border border-dashed border-slate-300'
                            }`}
                          >
                            {idx < 7 ? '★' : idx + 1}
                          </div>
                        ))}
                      </div>
                      <div className="rounded-lg bg-[#E6F7FA] p-1.5 text-[9px] font-bold text-[#041E3A] text-center">
                        🎁 3 more for FREE Cake
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom Industry Mini-Strip + 4 Quick Highlights inside Hero Card (exact NeonCarts layout!) */}
          <div className="mt-8 pt-6 border-t border-slate-200/70 grid lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 flex items-center gap-2 overflow-x-auto pb-1">
              {HERO_INDUSTRIES.slice(0, 7).map((ind) => (
                <div
                  key={ind.name}
                  className="shrink-0 w-[96px] rounded-xl bg-white border border-slate-200/80 p-2 text-center shadow-2xs hover:border-[#0566E8]/50 transition"
                >
                  <div className={`w-8 h-8 mx-auto rounded-lg border flex items-center justify-center mb-1.5 ${ind.color}`}>
                    <ind.icon className="w-4 h-4" />
                  </div>
                  <div className="text-[10px] font-bold text-[#041E3A] leading-tight">{ind.name}</div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 text-xs font-semibold text-[#041E3A]">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#0566E8] shrink-0" />
                <span>Multiple Industries</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00B8C4] shrink-0" />
                <span>Google Maps SEO</span>
              </div>
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-[#0566E8] shrink-0" />
                <span>For Local Brands</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#00B8C4] shrink-0" />
                <span>Grow Without Limits</span>
              </div>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            {[0, 1, 2, 3, 4].map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setHeroDotIndex(dot)}
                aria-label={`Slide ${dot + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  heroDotIndex === dot ? 'w-6 bg-[#0566E8]' : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. Dark Midnight Navy 4-Pillar Bar (Mapped from NeonCarts' Dark Green 4-Pillar Bar) */}
      <section id="pillars" className="py-4 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="rounded-[24px] bg-[#041E3A] text-white p-6 sm:p-8 shadow-xl border border-[#0A78F5]/20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Make your brand impossible to miss',
                desc: 'Drop in your logo, set your loyalty reward, and launch a WhatsApp VIP club that looks 100% yours — not a generic template.',
                highlight: true,
              },
              {
                title: 'Go live without writing a line',
                desc: 'No developer, no agency, no waiting. Connect WhatsApp & Google Business Profile in 2 minutes and put your QR on the counter.',
                highlight: false,
              },
              {
                title: 'Own your customer base, end to end',
                desc: 'Stop losing walk-ins after one visit. Capture verified WhatsApp numbers, issue GST invoices, and bring regulars back on autopilot.',
                highlight: false,
              },
              {
                title: 'Rank #1 on Google Maps locally',
                desc: 'Turn happy buyers into keyword-rich 5-star Google reviews in 10 seconds, backed by 60-second AI owner replies.',
                highlight: false,
              },
            ].map((p) => (
              <div key={p.title} className="border-l-2 border-[#00E1D9]/60 pl-4 space-y-2">
                <h2 className={`text-sm font-bold ${p.highlight ? 'text-[#00E1D9]' : 'text-white'}`}>{p.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "All the tools you need to grow, in one place" (6-Card Grid) */}
      <section id="tools" className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#041E3A]">
              All the tools you need to grow, in one place
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Powerful features. Simple to use. Built for every Indian business.
            </p>
          </div>
          <Link
            href="/signup"
            className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#041E3A] hover:border-[#0566E8] inline-flex items-center gap-1.5 self-start transition"
          >
            Explore all features <ArrowRight className="w-3.5 h-3.5 text-[#0566E8]" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: Gift,
              title: 'WhatsApp loyalty & stamps',
              desc: 'Zero-app digital stamp cards, live counter queue, and automated reward redemptions.',
            },
            {
              icon: Star,
              title: 'Smart AI Google reviews',
              desc: '10-second category-grounded review assistant that helps customers post authentic 5★ feedback.',
            },
            {
              icon: Bot,
              title: '1-Click AI owner AutoReply',
              desc: 'Context-aware owner responses published safely via a 60-second delayed Google API queue.',
            },
            {
              icon: Receipt,
              title: 'Smart POS & WhatsApp GST bills',
              desc: 'Print thermal receipts or send branded GST tax invoices straight to customer WhatsApp.',
            },
            {
              icon: CreditCard,
              title: 'Smart digital business card',
              desc: 'Shareable mobile storefront with tap-to-call, Google Maps, VIP group & menu links.',
            },
            {
              icon: BarChart3,
              title: 'RankPilot AI™ & analytics',
              desc: 'Track repeat visit rates, keyword rankings, and weekly GBP post performance.',
            },
          ].map((tool, i) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-[#00C2C7]/50 transition"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D4D8]/15 to-[#0566E8]/15 text-[#0566E8] flex items-center justify-center mb-3.5">
                <tool.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#041E3A]">{tool.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{tool.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. "Built for every industry" (10-Card Clean Row) */}
      <section id="industries" className="py-10 px-4 sm:px-6 bg-white/70 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#041E3A]">Built for every industry</h2>
            <p className="text-sm text-slate-600 mt-1">
              From local shops to multi-outlet brands — CustomerPilot powers retention across all sectors.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
            {HERO_INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="bg-white rounded-2xl p-3 border border-slate-200/80 text-center shadow-2xs hover:-translate-y-1 hover:border-[#0566E8]/40 transition"
              >
                <div className={`w-12 h-12 mx-auto rounded-xl border flex items-center justify-center mb-2 ${ind.color}`}>
                  <ind.icon className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-bold text-[#041E3A] leading-snug">{ind.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. "Why businesses choose CustomerPilot" (4 Trust Items + 2 min Highlight Card) */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#041E3A] mb-8">
          Why businesses choose CustomerPilot
        </h2>
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Globe,
                title: 'Made for India',
                desc: 'With GST, UPI, Hinglish AI reviews, and WhatsApp workflows built in.',
              },
              {
                icon: WalletIcon,
                title: 'Affordable & transparent',
                desc: 'No hidden fees or per-message traps. Plans for every store stage.',
              },
              {
                icon: ShieldCheck,
                title: 'Secure & reliable',
                desc: 'Official Google OAuth, AES-256 encrypted tokens, and 99.9% uptime.',
              },
              {
                icon: Headphones,
                title: 'Expert support',
                desc: 'Real onboarding help on WhatsApp & call whenever you need it.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00C2C7] to-[#0566E8] text-white flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#041E3A]">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3 rounded-2xl bg-gradient-to-br from-[#F2F8FF] to-[#E6F7FA] border border-[#00C2C7]/30 p-5 flex items-center justify-between">
            <div>
              <div className="text-2xl font-extrabold text-[#0566E8]">2 min</div>
              <div className="text-xs text-slate-600 mt-0.5">From sign-up to live counter QR — no code, no agency</div>
            </div>
            <Clock className="w-7 h-7 text-[#00B8C4] shrink-0" />
          </div>
        </div>
      </section>

      {/* 7. Dark Midnight Navy Spotlight ("Your loyalty club, on every phone. Scan. Tap. Repeat.") */}
      <section className="py-4 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="rounded-[28px] bg-[#041E3A] text-white p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden border border-[#0566E8]/30">
          {/* Subtle dot grid */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#00E1D9 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A78F5]/25 border border-[#00E1D9]/30 text-xs font-bold text-[#00E1D9]">
                  <Zap className="w-3.5 h-3.5" /> QuickCheckIn
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-white/85">
                  <Volume2 className="w-3.5 h-3.5" /> 5-Second Flow
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Your loyalty club, on every phone.
                <br />
                <span className="text-[#00E1D9]">Scan. Tap. Repeat.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                Customers scan your Counter QR code. Your VIP club &amp; review card sits on their WhatsApp — no app
                download needed.
              </p>

              {/* 3 Interactive Step Buttons (matching NeonCarts) */}
              <div className="grid sm:grid-cols-3 gap-3">
                {SCAN_STEPS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveScanStep(s.id)}
                    className={`text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                      activeScanStep === s.id
                        ? 'bg-[#073362] border-[#00E1D9] shadow-lg shadow-[#00E1D9]/10'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center ${
                          activeScanStep === s.id ? 'bg-[#00E1D9] text-[#041E3A]' : 'bg-white/20 text-white'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span className="text-sm font-extrabold">{s.title}</span>
                    </div>
                    <div className="text-[11px] text-slate-300">{s.subtitle}</div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span>⊘ No app store</span>
                <span>📱 Android &amp; iPhone</span>
                <span>🎁 Free for customers</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/guide/operations"
                  className="px-5 py-2.5 rounded-full bg-white text-[#041E3A] text-xs font-extrabold hover:bg-[#E6F7FA] inline-flex items-center gap-1.5 transition"
                >
                  See how it works <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/signup"
                  className="px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-bold hover:bg-white/10 transition"
                >
                  Create your store
                </Link>
              </div>
            </div>

            {/* Glowing Animated Phone Screen on Right */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[240px] rounded-[34px] bg-[#021224] p-2.5 border-2 border-[#00E1D9]/60 shadow-[0_0_50px_rgba(0,225,217,0.22)]">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#00E1D9] text-[#041E3A] text-[10px] font-extrabold whitespace-nowrap shadow">
                  ⚡ {currentStep.badge}
                </div>
                <div className="bg-[#082544] rounded-[26px] p-4 min-h-[300px] flex flex-col justify-between text-center">
                  <div className="pt-4 space-y-3">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#00D4D8] to-[#0566E8] flex items-center justify-center shadow-lg">
                      <QrCode className="w-9 h-9 text-white" />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStep.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-1.5"
                      >
                        <div className="text-base font-extrabold text-white">{currentStep.screenTitle}</div>
                        <p className="text-xs text-slate-300 leading-relaxed">{currentStep.screenDesc}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Animated pulsing tap ring */}
                  <div className="pb-2 flex flex-col items-center gap-2">
                    <div className="relative w-11 h-11 flex items-center justify-center">
                      <span className="absolute inset-0 rounded-full bg-[#00E1D9]/40 animate-ping" />
                      <span className="relative w-8 h-8 rounded-full bg-white text-[#041E3A] flex items-center justify-center font-extrabold text-xs shadow">
                        Tap
                      </span>
                    </div>
                    <span className="text-[10px] text-[#00E1D9] font-semibold">Step {currentStep.num} of 3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. 2-Column Split: "Launch in 3 Simple Steps" + "Flexible Pricing for Every Stage" (Exact NeonCarts Split!) */}
      <section id="pricing" className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Box: 3 Simple Steps */}
          <div className="lg:col-span-6 bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-2xs">
            <h2 className="text-lg font-extrabold text-[#041E3A]">Launch your store in three simple steps</h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              No agencies. No upfront cost. Just your store and our platform.
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  num: '01',
                  title: 'Create account',
                  desc: 'Sign up, connect WhatsApp & link your Google Business Profile.',
                  icon: Store,
                },
                {
                  num: '02',
                  title: 'Set your reward',
                  desc: 'Pick your stamp goal, upload logo & print your Counter QR.',
                  icon: Gift,
                },
                {
                  num: '03',
                  title: 'Scan & grow',
                  desc: 'Collect stamps, 5-star reviews & repeat visits automatically.',
                  icon: Rocket,
                },
              ].map((step) => (
                <div key={step.num} className="rounded-2xl bg-[#F6FAFF] border border-slate-200/70 p-4 relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4D8]/20 to-[#0566E8]/15 text-[#0566E8] flex items-center justify-center">
                      <step.icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-extrabold text-slate-300">{step.num}</span>
                  </div>
                  <h3 className="text-xs font-bold text-[#041E3A]">{step.title}</h3>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Box: Flexible Pricing */}
          <div className="lg:col-span-6 bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-2xs">
            <h2 className="text-lg font-extrabold text-[#041E3A]">Flexible pricing for every stage</h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Pick the plan that fits today and scale as your outlets grow.
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  name: 'Starter',
                  sub: 'Start smart. Build your VIP club.',
                  price: '₹449',
                  note: 'billed yearly',
                  feat: 'WhatsApp Stamp Cards',
                  popular: false,
                  cta: 'Get started',
                },
                {
                  name: 'Complete',
                  sub: 'All 8 engines + Digital Card Free.',
                  price: '₹999',
                  note: 'billed yearly',
                  feat: 'AI Reviews + POS + Loyalty',
                  popular: true,
                  cta: 'Start 3-day trial',
                },
                {
                  name: 'Enterprise',
                  sub: 'For multi-branch chains & agencies.',
                  price: 'Custom',
                  note: 'dedicated support',
                  feat: 'Multi-store console',
                  popular: false,
                  cta: 'Talk to sales',
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl p-4 border relative flex flex-col justify-between ${
                    plan.popular ? 'border-[#0566E8] bg-[#F4F9FF]' : 'border-slate-200/80 bg-white'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#00C2C7] to-[#0566E8] text-white text-[10px] font-bold whitespace-nowrap">
                      Most popular
                    </span>
                  )}
                  <div>
                    <h3 className="text-sm font-bold text-[#0566E8]">{plan.name}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5 min-h-[28px]">{plan.sub}</p>
                    <div className="text-xl font-extrabold text-[#041E3A] mt-2">
                      {plan.price}
                      {plan.price !== 'Custom' && <span className="text-[11px] font-normal text-slate-500">/mo</span>}
                    </div>
                    <div className="text-[10px] text-slate-400">{plan.note}</div>
                    <div className="mt-3 pt-2.5 border-t border-slate-200/70 text-[11px] font-medium text-slate-700 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#00B8C4] shrink-0" /> {plan.feat}
                    </div>
                  </div>
                  <Link
                    href="/signup"
                    className={`mt-4 py-2 rounded-xl text-center text-xs font-bold transition ${
                      plan.popular
                        ? 'bg-gradient-to-r from-[#00C2C7] to-[#0566E8] text-white'
                        : 'border border-slate-200 text-[#041E3A] hover:border-[#0566E8]'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. 2-Column Split: "What our merchants say" + "Frequently asked questions" */}
      <section id="faq" className="py-6 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Testimonials */}
          <div className="lg:col-span-6 bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-2xs">
            <h2 className="text-lg font-extrabold text-[#041E3A] mb-5">What our merchants say</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  init: 'CC',
                  quote:
                    '"CustomerPilot replaced our paper punch cards. Repeat cake orders and 5-star Google reviews grew fast!"',
                  name: 'Cake Connection',
                  city: 'Alkapuri, Vadodara',
                },
                {
                  init: 'SN',
                  quote:
                    '"Category-locked AI reviews and WhatsApp GST invoices helped our supplement buyers trust us instantly."',
                  name: 'SVAS Nutrition',
                  city: 'Vadodara, Gujarat',
                },
                {
                  init: 'SR',
                  quote:
                    '"Our Digital Business Card & VIP WhatsApp group bring wedding shoppers back every season."',
                  name: 'Shreenath Rajwadi',
                  city: 'Manjalpur, Vadodara',
                },
              ].map((t) => (
                <div key={t.name} className="rounded-2xl bg-[#F6FAFF] border border-slate-200/70 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="w-7 h-7 rounded-full bg-[#E6F7FA] text-[#0566E8] font-extrabold text-[10px] flex items-center justify-center mb-2.5">
                      {t.init}
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{t.quote}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200/60">
                    <div className="text-xs font-bold text-[#041E3A]">{t.name}</div>
                    <div className="text-[10px] text-slate-500">{t.city}</div>
                    <div className="text-amber-500 text-xs mt-0.5">★★★★★</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-2xs">
            <h2 className="text-lg font-extrabold text-[#041E3A] mb-4">Frequently asked questions</h2>
            <div className="space-y-2.5">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="rounded-xl border border-slate-200/80 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#041E3A] hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronRight
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-90 text-[#0566E8]' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 pb-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Dark Midnight Navy Pre-Footer CTA Banner (Exact NeonCarts Banner) */}
      <section className="bg-[#041E3A] text-white py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-xl px-3 py-1.5">
              <BrandLogo />
            </div>
            <p className="text-xs text-slate-300 max-w-xs">
              Join Indian local businesses turning walk-ins into lifetime customers.
            </p>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-extrabold">Start growing your store today.</h2>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#00E1D9] mt-1.5 font-medium">
              <span>✓ Zero App Download</span>
              <span>✓ Setup in 2 minutes</span>
              <span>✓ Cancel anytime</span>
            </div>
          </div>

          <Link
            href="/signup"
            className="px-6 py-3 rounded-full text-sm font-extrabold text-[#041E3A] bg-gradient-to-r from-[#00E1D9] to-[#38BDF8] hover:opacity-95 shadow-lg inline-flex items-center gap-2 shrink-0 transition"
          >
            Start free trial <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 11. Clean 5-Column White Footer (Exact NeonCarts Footer) */}
      <footer className="bg-white border-t border-slate-200 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 text-xs text-slate-600">
          <div className="col-span-2 md:col-span-1 space-y-2.5">
            <div className="font-extrabold text-sm text-[#041E3A]">CustomerPilot</div>
            <p className="leading-relaxed">
              Autonomous WhatsApp Loyalty, Smart AI Google Reviews &amp; Retention OS for Indian local businesses.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-[#041E3A]">Products</div>
            <ul className="space-y-1.5">
              <li><Link href="/whatsapp-digital-loyalty-card" className="hover:text-[#0566E8]">WhatsApp Loyalty</Link></li>
              <li><Link href="/ai-google-review-qr-generator" className="hover:text-[#0566E8]">Smart AI Reviews</Link></li>
              <li><Link href="/ai-google-review-autoreply" className="hover:text-[#0566E8]">1-Click AutoReply</Link></li>
              <li><Link href="/smart-digital-business-card" className="hover:text-[#0566E8]">Digital Business Card</Link></li>
              <li><Link href="/dashboard/billing" className="hover:text-[#0566E8]">Smart POS &amp; GST</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-[#041E3A]">Solutions</div>
            <ul className="space-y-1.5">
              <li><Link href="/bakery-loyalty" className="hover:text-[#0566E8]">Bakery Loyalty</Link></li>
              <li><Link href="/cafe-loyalty" className="hover:text-[#0566E8]">Cafe Stamp Cards</Link></li>
              <li><Link href="/restaurant-loyalty" className="hover:text-[#0566E8]">Restaurant Retention</Link></li>
              <li><Link href="/salon-loyalty" className="hover:text-[#0566E8]">Salon &amp; Spa VIP</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-[#041E3A]">Resources</div>
            <ul className="space-y-1.5">
              <li><Link href="/pricing" className="hover:text-[#0566E8]">Pricing</Link></li>
              <li><Link href="/roi-calculator" className="hover:text-[#0566E8]">ROI Calculator</Link></li>
              <li><Link href="/guide/operations" className="hover:text-[#0566E8]">Counter Flow Guide</Link></li>
              <li><Link href="/contact" className="hover:text-[#0566E8]">Talk to Support</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-[#041E3A]">Get started</div>
            <ul className="space-y-1.5">
              <li><Link href="/signup" className="hover:text-[#0566E8]">Start 3-Day Free Trial</Link></li>
              <li><Link href="/login" className="hover:text-[#0566E8]">Merchant Login</Link></li>
              <li><Link href="/" className="hover:text-[#0566E8]">Original Homepage</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <span>© 2026 CustomerPilot. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#041E3A]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#041E3A]">Terms &amp; Conditions</Link>
          </div>
        </div>
      </footer>

      {/* Watch Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#041E3A]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#041E3A]">CustomerPilot 30-Second Counter Flow</h3>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <div className="p-3.5 rounded-xl bg-[#F4F9FF] border border-blue-100">
                <strong className="text-[#0566E8]">1. Scan:</strong> Walk-in customer scans your Acrylic Counter QR.
              </div>
              <div className="p-3.5 rounded-xl bg-[#E6F7FA] border border-cyan-100">
                <strong className="text-[#041E3A]">2. Tap:</strong> WhatsApp opens with pre-filled check-in → Stamp
                credited in 2 seconds.
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F9FF] border border-blue-100">
                <strong className="text-[#0566E8]">3. Review &amp; Repeat:</strong> 10-sec AI review draft posted on
                Google Maps + 60s owner reply.
              </div>
            </div>
            <Link
              href="/signup"
              className="block w-full py-3 rounded-full bg-gradient-to-r from-[#00C2C7] to-[#0566E8] text-white font-bold text-center text-sm"
            >
              Start 3-Day Free Trial →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

function WalletIcon(props: React.SVGProps<SVGSVGElement>) {
  return <CreditCard {...props} />
}
