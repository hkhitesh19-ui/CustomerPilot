'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  PhoneCall,
  Star,
  CheckCircle2,
  ShoppingBag,
  Calendar,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

interface WebsiteExplorerAndDemosProps {
  onExploreCategory: (packageLabel: string) => void
}

interface DemoCategory {
  id: string
  number: string
  title: string
  summary: string
  audience: string
  packageTarget: string
  badge?: string
  demoDomain: string
  demoTag: string
}

const CATEGORIES: DemoCategory[] = [
  {
    id: 'business-leadgen',
    number: '01',
    title: 'Business & Lead Generation Websites',
    summary: 'High-converting landing pages, multi-page corporate sites & local service hubs engineered for calls.',
    audience: 'Home services, legal, consultants & local pros',
    packageTarget: 'Business Website ($999)',
    demoDomain: 'allamerican-plumbing.demo',
    demoTag: 'Demo Project · Home Services (AZ)',
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'eCommerce & Online Stores',
    summary: 'D2C storefronts with fabric/print light-wipe switchers, instant cart drawer & Stripe/UPI checkout.',
    audience: 'Fashion brands, bakeries, retail & D2C',
    packageTarget: 'eCommerce Website ($1,499)',
    demoDomain: 'taana-atelier.demo',
    demoTag: 'Demo Project · D2C Apparel (Light-Wipe UI)',
  },
  {
    id: 'booking-automation',
    number: '03',
    title: 'Booking & Business Automation',
    summary: 'Live appointment slot pickers, clinic/salon scheduling, restaurant ordering & WhatsApp reminders.',
    audience: 'Dental clinics, salons, restaurants & studios',
    packageTarget: 'Business Website ($999)',
    demoDomain: 'brightsmile-dental.demo',
    demoTag: 'Demo Project · Dental Clinic Booking',
  },
  {
    id: 'custom-saas',
    number: '04',
    title: 'Custom Web Applications & SaaS',
    summary: 'Client & dealer portals, LMS systems, analytics workspaces & custom PostgreSQL/API pipelines.',
    audience: 'Startups, B2B teams & multi-location operators',
    packageTarget: 'Custom Web Application (Custom Quote)',
    demoDomain: 'nexora-workspace.demo',
    demoTag: 'Demo Project · B2B SaaS Workspace',
  },
  {
    id: 'marketplaces',
    number: '05',
    title: 'Platforms & Marketplaces',
    summary: 'Multi-vendor directories, service bidding portals & verified review platforms with split payouts.',
    audience: 'Founders launching two-sided marketplaces',
    packageTarget: 'Custom Web Application (Custom Quote)',
    demoDomain: 'citypro-market.demo',
    demoTag: 'Demo Project · Verified Vendor Marketplace',
  },
  {
    id: 'interactive-3d',
    number: '06',
    title: '3D Scroll-Driven & Animated Brand Sites',
    summary: 'WebGL/Canvas 3D stages, scroll-choreographed product storytelling & 60 FPS micro-interactions.',
    audience: 'Brands replacing generic templates with flagship craft',
    packageTarget: 'Custom Web Application (Custom Quote)',
    badge: 'Wow-Factor Hook',
    demoDomain: 'scrolltide-studio.demo',
    demoTag: 'Demo Project · Interactive 3D Canvas Stage',
  },
]

const FASHION_SWATCHES = [
  { name: 'Midnight Indigo', hex: '#1e1b4b', bg: 'from-indigo-950 via-slate-900 to-zinc-950', price: '$148', tag: 'Handloom Silk Blend' },
  { name: 'Terracotta Clay', hex: '#9a3412', bg: 'from-orange-950 via-stone-900 to-zinc-950', price: '$156', tag: 'Block-Print Linen' },
  { name: 'Sage Botanical', hex: '#14532d', bg: 'from-emerald-950 via-stone-900 to-zinc-950', price: '$142', tag: 'Organic Cotton' },
]

function Live3DCrystalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let angleY = 0.4
    let angleX = 0.25
    let targetAngleY = 0.4
    let targetAngleX = 0.25

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      targetAngleY = ((e.clientX - rect.left) / rect.width - 0.5) * 2.2
      targetAngleX = ((e.clientY - rect.top) / rect.height - 0.5) * 1.4
    }
    canvas.addEventListener('pointermove', onMove)

    const vertices = [
      [0, -1.35, 0],
      [1.05, 0, 0],
      [0, 0, 1.05],
      [-1.05, 0, 0],
      [0, 0, -1.05],
      [0, 1.35, 0],
    ]
    const edges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ]

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      angleY += (targetAngleY - angleY) * 0.06 + 0.008
      angleX += (targetAngleX - angleX) * 0.06

      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)
      const cosX = Math.cos(angleX)
      const sinX = Math.sin(angleX)

      const projected = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY
        const z1 = vx * sinY + vz * cosY
        const y2 = vy * cosX - z1 * sinX
        const z2 = vy * sinX + z1 * cosX
        const scale = 220 / (3.4 + z2)
        return { x: w * 0.5 + x1 * scale, y: h * 0.5 + y2 * scale }
      })

      ctx.strokeStyle = 'rgba(129, 140, 248, 0.85)'
      ctx.lineWidth = 1.6
      for (const [a, b] of edges) {
        ctx.beginPath()
        ctx.moveTo(projected[a].x, projected[a].y)
        ctx.lineTo(projected[b].x, projected[b].y)
        ctx.stroke()
      }

      for (const p of projected) {
        ctx.fillStyle = '#34d399'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2)
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      canvas.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-52 sm:h-60 rounded-xl bg-zinc-950 border border-white/10 cursor-crosshair"
    />
  )
}

export function WebsiteExplorerAndDemos({ onExploreCategory }: WebsiteExplorerAndDemosProps) {
  const [activeId, setActiveId] = useState<string>(CATEGORIES[0].id)
  const [plumbingSqft, setPlumbingSqft] = useState<number>(1800)
  const [swatchIdx, setSwatchIdx] = useState<number>(0)
  const [bagCount, setBagCount] = useState<number>(1)
  const [selectedSlot, setSelectedSlot] = useState<string>('11:00 AM')
  const [saasView, setSaasView] = useState<'revenue' | 'leads'>('revenue')
  const [marketFilter, setMarketFilter] = useState<string>('All')

  const activeDemo = CATEGORIES.find((c) => c.id === activeId) || CATEGORIES[0]
  const activeSwatch = FASHION_SWATCHES[swatchIdx]

  return (
    <section id="categories" className="py-20 sm:py-24 bg-[#faf9f6] border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600">
              What Can We Build For You?
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950 mt-2">
              Six Core Digital Builds. Engineered for Revenue.
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md">
            Click any category below to test a live interactive HTML/3D product preview — zero static wireframes.
          </p>
        </div>

        {/* 6-Category Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {CATEGORIES.map((cat) => {
            const is3D = Boolean(cat.badge)
            const isSelected = activeId === cat.id
            return (
              <div
                key={cat.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                  is3D
                    ? 'bg-zinc-950 text-white border border-indigo-500/60 shadow-xl'
                    : isSelected
                    ? 'bg-white border-2 border-zinc-950 shadow-md'
                    : 'bg-white border border-zinc-200 hover:border-zinc-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`text-xs font-mono font-bold ${is3D ? 'text-indigo-400' : 'text-zinc-400'}`}>
                      {cat.number}
                    </span>
                    {cat.badge && (
                      <span className="text-[10px] font-mono uppercase tracking-wider bg-indigo-600 text-white px-2.5 py-0.5 rounded-full">
                        {cat.badge}
                      </span>
                    )}
                  </div>
                  <h3 className={`text-lg font-extrabold tracking-tight ${is3D ? 'text-white' : 'text-zinc-950'}`}>
                    {cat.title}
                  </h3>
                  <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${is3D ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {cat.summary}
                  </p>
                  <p className={`text-[11px] mt-3 font-medium ${is3D ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    {cat.audience}
                  </p>
                </div>

                <div className={`mt-6 pt-4 border-t flex items-center justify-between gap-2 ${is3D ? 'border-white/10' : 'border-zinc-100'}`}>
                  <button
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`text-xs font-bold transition ${is3D ? 'text-emerald-400 hover:text-emerald-300' : 'text-zinc-700 hover:text-indigo-600'}`}
                  >
                    Inspect Live Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => onExploreCategory(cat.packageTarget)}
                    className={`inline-flex items-center gap-1 text-xs font-extrabold transition ${is3D ? 'text-white hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-800'}`}
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Live Interactive Product Showcase (#demos) */}
        <div id="demos" className="scroll-mt-24 rounded-3xl bg-[#09090b] text-white border border-zinc-800 shadow-2xl overflow-hidden">
          <div className="px-6 sm:px-10 py-7 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-400">
                Live Interactive Product Sandbox · Real HTML &amp; 3D UI
              </p>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Test How Your Customer Experiences the Site
              </h3>
            </div>
            <span className="text-xs text-zinc-400 font-mono">
              Label: Demo Project Concept
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Selector Rail */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 p-4 space-y-1.5 bg-zinc-950/60">
              {CATEGORIES.map((cat) => {
                const active = cat.id === activeDemo.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl transition flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-white text-zinc-950 shadow-md'
                        : 'text-zinc-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">{cat.title}</div>
                      <div className={`text-[11px] truncate mt-0.5 ${active ? 'text-zinc-600' : 'text-zinc-500'}`}>
                        {cat.demoTag}
                      </div>
                    </div>
                    <span className={`text-xs font-mono font-bold ${active ? 'text-indigo-600' : 'text-zinc-600'}`}>
                      {cat.number}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Interactive Studio Browser Stage */}
            <div className="lg:col-span-8 p-6 sm:p-8 bg-zinc-900/50">
              <div className="rounded-2xl border border-white/15 bg-zinc-950 overflow-hidden shadow-2xl">
                {/* Browser Top Bar */}
                <div className="px-4 py-3 bg-zinc-900 border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <div className="flex-1 max-w-sm bg-zinc-950 border border-white/10 text-zinc-300 text-[11px] font-mono px-3 py-1 rounded-md text-center truncate">
                    https://{activeDemo.demoDomain}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 bg-amber-500/10 border border-amber-400/20 px-2 py-0.5 rounded">
                    Demo Project
                  </span>
                </div>

                {/* Live Interactive UI Per Category */}
                <div className="p-6 sm:p-8 min-h-[340px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {activeDemo.id === 'business-leadgen' && (
                      <motion.div
                        key="leadgen"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                            <Star className="w-4 h-4 fill-amber-300" />
                            <span>4.9★ Google Rating (340+ Verified Local Reviews)</span>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                            <PhoneCall className="w-3.5 h-3.5" /> 45-Min Dispatch · Apache Junction, AZ
                          </span>
                        </div>
                        <div>
                          <h4 className="text-2xl font-black text-white">
                            Same-Day Water Heater &amp; Leak Repair — Upfront Flat Quote
                          </h4>
                          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                            Drag the home size slider to preview an instant upfront service estimate:
                          </p>
                        </div>
                        <div className="rounded-xl bg-zinc-900 border border-white/10 p-5 space-y-3">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-zinc-300">Property Size: {plumbingSqft.toLocaleString()} sq ft</span>
                            <span className="text-emerald-400 text-base font-black">
                              Est. Inspection + Tune-up: ${Math.round(89 + plumbingSqft * 0.03)}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={800}
                            max={4000}
                            step={200}
                            value={plumbingSqft}
                            onChange={(e) => setPlumbingSqft(Number(e.target.value))}
                            aria-label="Property size square feet"
                            className="w-full accent-indigo-500"
                          />
                        </div>
                      </motion.div>
                    )}

                    {activeDemo.id === 'ecommerce' && (
                      <motion.div
                        key={`ecom-${swatchIdx}`}
                        initial={{ opacity: 0, clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
                        animate={{ opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className={`rounded-2xl bg-gradient-to-br ${activeSwatch.bg} border border-white/15 p-6 space-y-5`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono uppercase tracking-widest text-white/70">
                            Taana-Style Light-Wipe Switcher · {activeSwatch.tag}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1 rounded-full">
                            <ShoppingBag className="w-3.5 h-3.5" /> Bag ({bagCount})
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                          <div>
                            <h4 className="text-2xl font-black text-white">{activeSwatch.name} Edition</h4>
                            <p className="text-sm text-white/75 mt-1">
                              Click a fabric swatch to trigger the diagonal light-wipe transition:
                            </p>
                          </div>
                          <div className="text-2xl font-black text-emerald-300">{activeSwatch.price}</div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                          <div className="flex items-center gap-2.5">
                            {FASHION_SWATCHES.map((sw, idx) => (
                              <button
                                key={sw.name}
                                type="button"
                                onClick={() => setSwatchIdx(idx)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition flex items-center gap-2 ${
                                  idx === swatchIdx
                                    ? 'bg-white text-zinc-950 border-white'
                                    : 'bg-black/30 text-white border-white/20 hover:border-white/50'
                                }`}
                              >
                                <span className="w-3 h-3 rounded-full border border-white/40" style={{ backgroundColor: sw.hex }} />
                                <span>{sw.name}</span>
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setBagCount((c) => c + 1)}
                            className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs px-4 py-2 rounded-lg transition"
                          >
                            + Add to Bag
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {activeDemo.id === 'booking-automation' && (
                      <motion.div
                        key="booking"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="flex items-center justify-between text-xs text-emerald-400 font-bold">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" /> Real-Time Chair Availability · Tomorrow
                          </span>
                          <span>Automated WhatsApp &amp; SMS Reminders</span>
                        </div>
                        <h4 className="text-2xl font-black text-white">
                          Book Your Dental Exam &amp; Whitening in 30 Seconds
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {['09:30 AM', '11:00 AM', '02:15 PM', '04:30 PM'].map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`py-3 px-3 rounded-xl text-xs font-extrabold border transition ${
                                selectedSlot === slot
                                  ? 'bg-emerald-500 text-zinc-950 border-emerald-400'
                                  : 'bg-zinc-900 text-zinc-200 border-white/10 hover:border-white/30'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                        <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-4 py-3 text-xs font-bold text-emerald-300 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Selected Slot: {selectedSlot} — Instant calendar lock + intake form ready.</span>
                        </div>
                      </motion.div>
                    )}

                    {activeDemo.id === 'custom-saas' && (
                      <motion.div
                        key="saas"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="text-xl font-black text-white">Nexora B2B Client &amp; Revenue Portal</h4>
                          <div className="flex rounded-lg bg-zinc-900 border border-white/10 p-1 text-xs">
                            <button
                              type="button"
                              onClick={() => setSaasView('revenue')}
                              className={`px-3 py-1 rounded-md font-bold ${saasView === 'revenue' ? 'bg-indigo-600 text-white' : 'text-zinc-400'}`}
                            >
                              Revenue
                            </button>
                            <button
                              type="button"
                              onClick={() => setSaasView('leads')}
                              className={`px-3 py-1 rounded-md font-bold ${saasView === 'leads' ? 'bg-indigo-600 text-white' : 'text-zinc-400'}`}
                            >
                              Pipeline
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {(saasView === 'revenue'
                            ? [
                                { k: 'MRR', v: '$48,200' },
                                { k: 'Net Retention', v: '114%' },
                                { k: 'Active Seats', v: '1,284' },
                              ]
                            : [
                                { k: 'Qualified Leads', v: '312' },
                                { k: 'Avg Response', v: '42s' },
                                { k: 'Booked Demos', v: '89' },
                              ]
                          ).map((m) => (
                            <div key={m.k} className="rounded-xl bg-zinc-900 border border-white/10 p-4">
                              <div className="text-[11px] font-mono text-zinc-400">{m.k}</div>
                              <div className="text-xl font-black text-white mt-1">{m.v}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeDemo.id === 'marketplaces' && (
                      <motion.div
                        key="market"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h4 className="text-xl font-black text-white">CityPro Verified Vendor Directory</h4>
                          <div className="flex gap-2">
                            {['All', 'Plumbing', 'Roofing'].map((f) => (
                              <button
                                key={f}
                                type="button"
                                onClick={() => setMarketFilter(f)}
                                className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                                  marketFilter === f ? 'bg-white text-zinc-950 border-white' : 'bg-zinc-900 text-zinc-300 border-white/10'
                                }`}
                              >
                                {f}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2.5">
                          {[
                            { name: 'Desert Valley Plumbing Co.', cat: 'Plumbing', rating: '4.9★', quote: 'From $95' },
                            { name: 'Sonoran Ridge Roofing', cat: 'Roofing', rating: '4.8★', quote: 'Free Inspection' },
                          ]
                            .filter((v) => marketFilter === 'All' || v.cat === marketFilter)
                            .map((v) => (
                              <div key={v.name} className="rounded-xl bg-zinc-900 border border-white/10 px-4 py-3 flex items-center justify-between text-xs">
                                <div>
                                  <div className="font-extrabold text-white flex items-center gap-1.5">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                    {v.name}
                                  </div>
                                  <div className="text-zinc-400 mt-0.5">{v.cat} · {v.rating} · Escrow Protected</div>
                                </div>
                                <span className="font-extrabold text-emerald-400">{v.quote}</span>
                              </div>
                            ))}
                        </div>
                      </motion.div>
                    )}

                    {activeDemo.id === 'interactive-3d' && (
                      <motion.div
                        key="3d-stage"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-black text-white flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-indigo-400" />
                            Move Pointer Over the 3D Canvas Stage
                          </h4>
                          <span className="text-[11px] font-mono text-emerald-400">60 FPS Real-Time Projection</span>
                        </div>
                        <Live3DCrystalCanvas />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-zinc-400">
                      Want this level of craft tailored to your business?
                    </span>
                    <button
                      type="button"
                      onClick={() => onExploreCategory(activeDemo.packageTarget)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-400 hover:text-emerald-300"
                    >
                      <span>Build This For My Business</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
