'use client'

import React, { useEffect, useRef } from 'react'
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
    solutionTitle: '95+ Speed Next.js Architecture',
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
    problemTitle: 'Hidden Pricing & 6-Week Delays',
    problemDesc: 'Traditional US agencies quote $3,000–$5,000+ with vague timelines and endless change-order surprises.',
    solutionTitle: 'Flat Transparent Pricing + 48-Hr Demo',
    solutionDesc: 'See a personalized demo from your Google Maps link in 48 hours, then launch in 7–14 days with locked scope.',
  },
]

function InteractiveMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animId = 0
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let t = 0
    const cols = 22
    const rows = 14

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      ctx.clearRect(0, 0, w, h)

      mouseX += (targetX - mouseX) * 0.05
      mouseY += (targetY - mouseY) * 0.05
      if (!reducedMotion) t += 0.014

      const fov = 420
      const points: { x: number; y: number; z: number }[][] = []

      for (let r = 0; r < rows; r++) {
        const rowPts: { x: number; y: number; z: number }[] = []
        for (let c = 0; c < cols; c++) {
          const nx = (c / (cols - 1) - 0.5) * 2
          const ny = (r / (rows - 1) - 0.5) * 2
          const wave =
            Math.sin(nx * 2.8 + t) * 26 +
            Math.cos(ny * 2.4 + t * 0.85) * 22 +
            Math.sin((nx + ny) * 2.0 - t * 0.6) * 14

          const x3d = nx * w * 0.62 + mouseX * 36
          const y3d = ny * h * 0.45 + 90 + mouseY * 24
          const z3d = 260 + wave + ny * 120

          const scale = fov / (fov + z3d)
          rowPts.push({
            x: w * 0.5 + x3d * scale,
            y: h * 0.56 + y3d * scale,
            z: z3d,
          })
        }
        points.push(rowPts)
      }

      ctx.lineWidth = 1
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c]
          const alpha = Math.max(0.05, Math.min(0.32, 0.34 - p.z / 950))
          ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`

          if (c < cols - 1) {
            const pRight = points[r][c + 1]
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pRight.x, pRight.y)
            ctx.stroke()
          }
          if (r < rows - 1) {
            const pDown = points[r + 1][c]
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pDown.x, pDown.y)
            ctx.stroke()
          }
        }
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  )
}

export function HeroAndObjections({ onSelectQuickQuote }: HeroAndObjectionsProps) {
  return (
    <>
      {/* Editorial Dark 3D Stage Hero */}
      <section className="relative overflow-hidden bg-[#09090b] text-white pt-20 pb-32 sm:pt-28 sm:pb-40 border-b border-white/10">
        <InteractiveMeshCanvas />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#09090b]/40 via-transparent to-[#09090b]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-5">
              CustomerPilot Web &amp; Growth Studio · 48-Hour Free Personalized Demo
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-black tracking-[-0.03em] leading-[1.04] text-white">
              Your Website Should Do More Than Look Good.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-300">
                It Should Grow Your Business.
              </span>
            </h1>

            <p className="mt-7 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed font-normal">
              Websites that turn local searches into booked customers. From conversion-focused business sites to 3D brand experiences, eCommerce stores, and custom SaaS apps —{' '}
              <span className="text-white font-semibold">whatever your business needs online, we build it.</span>
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#inquiry-form"
                onClick={onSelectQuickQuote}
                className="inline-flex items-center justify-center gap-2.5 bg-white text-zinc-950 hover:bg-zinc-100 font-extrabold px-7 py-4 rounded-xl transition text-sm sm:text-base shadow-xl shadow-white/10"
              >
                <span>Get Your Free Website Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#demos"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold px-7 py-4 rounded-xl transition text-sm sm:text-base"
              >
                <span>Inspect Live Interactive Demos</span>
                <ArrowRight className="w-4 h-4 text-zinc-400" />
              </a>
            </div>
          </motion.div>

          {/* Architectural KPI Strip */}
          <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { kpi: '48 Hours', desc: 'Free personalized demo from your Google Maps link' },
              { kpi: '7–14 Days', desc: 'Average production launch for standard builds' },
              { kpi: '95+ Vitals', desc: 'Custom Next.js speed & mobile-first execution' },
              { kpi: '$499 Flat', desc: 'Transparent builds vs $3,000–$5,000 agencies' },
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
