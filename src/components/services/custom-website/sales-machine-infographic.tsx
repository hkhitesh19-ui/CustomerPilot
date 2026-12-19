'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  Calculator,
  CheckCircle2,
  Clock,
  CreditCard,
  Gift,
  IndianRupee,
  Languages,
  Lock,
  MapPin,
  Moon,
  Pause,
  PhoneCall,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type PackageTier = 0 | 1 | 2 | 3 // 0=All, 1=Lead, 2=Sales, 3=Growth

interface FeaturePoint {
  title: string
  detail: string
  tier: 1 | 2 | 3
}

interface SalesStage {
  id: number
  shortTitle: string
  title: string
  subtitle: string
  icon: React.ComponentType<{ className?: string }>
  accent: string
  features: FeaturePoint[]
}

const TIER_META: Record<1 | 2 | 3, { label: string; badgeClass: string }> = {
  1: { label: 'Lead', badgeClass: 'bg-cyan-600 text-white' },
  2: { label: 'Sales', badgeClass: 'bg-blue-600 text-white' },
  3: { label: 'Growth', badgeClass: 'bg-amber-500 text-slate-950' },
}

const PACKAGE_OPTIONS: { tier: PackageTier; label: string; price: number }[] = [
  { tier: 0, label: 'All features', price: 34999 },
  { tier: 1, label: 'Lead Machine', price: 14999 },
  { tier: 2, label: 'Sales Machine', price: 34999 },
  { tier: 3, label: 'Growth Machine', price: 69999 },
]

const SALES_STAGES: SalesStage[] = [
  {
    id: 1,
    shortTitle: 'Get Traffic',
    title: '1. Get Traffic — Bring the right people to your website',
    subtitle: 'Rank on Google local searches, open in under 2 seconds, and bring visitors back with pixels.',
    icon: Search,
    accent: 'from-violet-600 to-purple-600',
    features: [
      {
        title: 'Separate Pages for Each Service & Area (Local SEO)',
        detail:
          'Individual pages for every service and city/area you serve — so when someone searches "Best [service] in Vadodara", your business shows up on top.',
        tier: 2,
      },
      {
        title: 'Google Maps Link',
        detail: 'Your website is connected directly to your Google Business Profile and Maps.',
        tier: 1,
      },
      {
        title: 'Special Pages for Ads',
        detail:
          'Customers who click your Facebook or Google ad reach that exact offer — not a confusing homepage.',
        tier: 2,
      },
      {
        title: 'Fast Mobile Opening & Google-Friendly Setup',
        detail:
          'Opens in under 2 seconds on mobile phones (slow websites lose visitors), with clean SEO setup.',
        tier: 1,
      },
      {
        title: 'Follow-Around Ads Tracker (Retargeting Pixels)',
        detail:
          'Show your ads again on Instagram and Facebook to visitors who left without buying.',
        tier: 2,
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'Capture Leads',
    title: '2. Capture Leads — Turn visitors into enquiries',
    subtitle: 'Every visitor gets an effortless way to call, WhatsApp, or book an appointment.',
    icon: PhoneCall,
    accent: 'from-blue-600 to-indigo-600',
    features: [
      {
        title: 'Always-Visible Call & WhatsApp Button',
        detail:
          'No matter how much the customer scrolls on their phone, Call and WhatsApp buttons stay fixed on screen.',
        tier: 1,
      },
      {
        title: 'Clear Offer + Short 3-Field Form',
        detail:
          'Name, Phone Number, Requirement. For costly services, broken into 2–3 small easy steps.',
        tier: 1,
      },
      {
        title: 'Freebie to Collect Numbers (Lead Magnet)',
        detail:
          'A free checkup, checklist, or price calculator in return for the customer’s phone number.',
        tier: 2,
      },
      {
        title: 'Before-Leaving Offer (Exit-Intent Popup)',
        detail:
          'The moment a visitor tries to close your website, a small offer box pops up ("Wait! Get a free consultation").',
        tier: 2,
      },
      {
        title: 'Direct Appointment Booking',
        detail:
          'Customers see your free time slots and book a call or meeting directly, without endless phone tag.',
        tier: 2,
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'Follow Up',
    title: '3. Follow Up — Reply before the lead goes cold',
    subtitle: 'Reply in 30 seconds and follow up automatically over 7–15 days so no enquiry is lost.',
    icon: Zap,
    accent: 'from-emerald-600 to-teal-600',
    features: [
      {
        title: 'Instant Auto-Reply (30 Seconds)',
        detail:
          'Within 30 seconds of filling the form, the customer automatically gets a WhatsApp or email reply: "Thank you, our team will contact you shortly."',
        tier: 1,
      },
      {
        title: 'Instant Owner Alert',
        detail: 'You get a notification on your phone the exact second an enquiry comes in.',
        tier: 1,
      },
      {
        title: 'Digital Enquiry Diary (Mini CRM)',
        detail:
          'One simple place showing every customer’s status — New, Called, Deal Done, or Not Interested — with reminders.',
        tier: 2,
      },
      {
        title: 'Automatic Follow-up Messages (Drip Sequences)',
        detail:
          'If a customer doesn’t buy today, the system sends 3–4 helpful WhatsApp/email messages over 7–15 days.',
        tier: 2,
      },
      {
        title: 'Halfway-Left Reminder',
        detail:
          'A gentle reminder sent automatically to anyone who leaves a form or payment page unfinished.',
        tier: 2,
      },
    ],
  },
  {
    id: 4,
    shortTitle: 'Build Trust',
    title: '4. Build Trust — Make customers feel safe',
    subtitle: 'Show real proof, starting prices, and safety guarantees so serious buyers pay confidently.',
    icon: ShieldCheck,
    accent: 'from-amber-500 to-orange-600',
    features: [
      {
        title: 'Real Reviews + Easy Google Review System',
        detail:
          'Show genuine reviews from happy customers and make it effortless for new guests to leave 5-star Google reviews.',
        tier: 2,
      },
      {
        title: 'Past Work & Real Photos',
        detail: 'Real photos, client stories, and actual results of the work you have already done.',
        tier: 1,
      },
      {
        title: 'Clear Price / "Starting From"',
        detail:
          'Showing at least the starting price filters out timepass callers and brings only serious buyers.',
        tier: 1,
      },
      {
        title: 'Guarantee & Safety Badges',
        detail:
          'Clearly state your refund policy, warranty, or guarantee so customers feel safe paying you.',
        tier: 1,
      },
    ],
  },
  {
    id: 5,
    shortTitle: 'Close Sales',
    title: '5. Close Sales — Collect money easily',
    subtitle: 'Accept UPI/Cards, auto-send GST bills, and increase bill value with combos & urgency timers.',
    icon: CreditCard,
    accent: 'from-sky-600 to-cyan-600',
    features: [
      {
        title: 'Online Payment + Automatic GST Bill',
        detail:
          'Customers pay directly via UPI, Razorpay, or cards, and automatically receive a proper GST invoice.',
        tier: 2,
      },
      {
        title: 'Combo Offers, Add-ons & Coupons',
        detail:
          'Like a shop counter ("Take this along for a discount"), the website automatically suggests combos and coupons.',
        tier: 3,
      },
      {
        title: 'Offer Ending Timer',
        detail:
          'A running countdown clock ("Offer ends in 2 hours") pushes visitors to decide quickly instead of delaying.',
        tier: 3,
      },
    ],
  },
  {
    id: 6,
    shortTitle: 'Bring Back',
    title: '6. Bring Back — Repeat sales from old customers',
    subtitle: 'Turn one-time buyers into loyal repeat customers with VIP clubs, referrals & festival offers.',
    icon: Gift,
    accent: 'from-pink-600 to-rose-600',
    features: [
      {
        title: 'VIP Loyalty Club',
        detail: 'Points and special discounts for regular customers who buy from you again and again.',
        tier: 3,
      },
      {
        title: 'Refer-a-Friend Program',
        detail: 'A simple "Bring a friend and both get a discount" system.',
        tier: 3,
      },
      {
        title: 'Festival Offers',
        detail: 'Send Diwali, Holi, and seasonal offers only to old customers who gave permission.',
        tier: 3,
      },
      {
        title: 'Customer Account + Upgrade Suggestions',
        detail:
          'Personal login where customers check old orders and see smart suggestions for higher-value products.',
        tier: 3,
      },
    ],
  },
  {
    id: 7,
    shortTitle: 'Work 24x7',
    title: '7. Work 24x7 — Shop open even at 2 AM',
    subtitle: 'Answer customer questions at midnight and let every visitor read in their own language.',
    icon: Moon,
    accent: 'from-indigo-700 to-slate-800',
    features: [
      {
        title: '24x7 Smart Chat Assistant + Handover to You',
        detail:
          'Answers basic questions at night, asks budget and need, and hands over all details to you in the morning.',
        tier: 3,
      },
      {
        title: 'Hindi / Gujarati / English Button',
        detail: 'One button to switch the website language so every type of customer reads comfortably.',
        tier: 3,
      },
    ],
  },
  {
    id: 8,
    shortTitle: 'Track Results',
    title: '8. Track Results — Proper record keeping, no guesswork',
    subtitle: 'Know where every rupee and enquiry came from with one simple monthly report.',
    icon: BarChart3,
    accent: 'from-teal-600 to-emerald-700',
    features: [
      {
        title: 'Exact Count of Calls, WhatsApps & Forms',
        detail: 'A clear monthly count of how many people tapped Call, tapped WhatsApp, or filled the form.',
        tier: 1,
      },
      {
        title: 'Monthly One-Line Report',
        detail:
          '"This month, your website brought X calls, Y WhatsApp messages, and Z enquiries."',
        tier: 1,
      },
      {
        title: 'Source Tracking',
        detail: 'Know exactly whether each customer came from Google search, Instagram, or paid ads.',
        tier: 2,
      },
      {
        title: 'Full Sales Journey View (Funnel Dashboard)',
        detail: 'One clean screen showing how many visited, how many enquired, and how many paid.',
        tier: 2,
      },
      {
        title: 'Click Tracking & Design Testing (Heatmaps + A/B Testing)',
        detail: 'See where visitors click or get stuck, and keep whichever page design brings more sales.',
        tier: 3,
      },
    ],
  },
]

const CHAT_SAMPLES: Record<'en' | 'hi' | 'gu', { greeting: string; reply: string; langLabel: string }> = {
  en: {
    langLabel: 'English',
    greeting: 'Hi! It is 2:00 AM. Looking for a Business Website or Custom Order?',
    reply: 'Yes! Our Business Website starts at ₹4,999. Share your phone number & our team will call you at 10:00 AM.',
  },
  hi: {
    langLabel: 'हिंदी',
    greeting: 'नमस्ते! अभी रात के 2 बजे हैं। क्या आप बिज़नेस वेबसाइट या कस्टम ऑर्डर देख रहे हैं?',
    reply: 'हाँ जी! हमारी बिज़नेस वेबसाइट ₹4,999 से शुरू होती है। अपना नंबर लिखें, सुबह 10 बजे हमारी टीम कॉल करेगी।',
  },
  gu: {
    langLabel: 'ગુજરાતી',
    greeting: 'નમસ્તે! અત્યારે રાતના 2 વાગ્યા છે. શું તમે બિઝનેસ વેબસાઇટ કે કસ્ટમ ઓર્ડર શોધી રહ્યા છો?',
    reply: 'હા જી! અમારી બિઝનેસ વેબસાઇટ ₹4,999 થી શરૂ થાય છે. તમારો નંબર આપો, સવારે 10 વાગ્યે ટીમ કૉલ કરશે.',
  },
}

const formatInr = (n: number) => Math.round(n).toLocaleString('en-IN')

interface SalesMachineInfographicProps {
  onActionClick?: () => void
}

export function SalesMachineInfographic({ onActionClick }: SalesMachineInfographicProps) {
  const [activeId, setActiveId] = useState<number>(1)
  const [selectedPkg, setSelectedPkg] = useState<PackageTier>(0)
  const [autoPlay, setAutoPlay] = useState<boolean>(true)
  const [showExitPopupDemo, setShowExitPopupDemo] = useState<boolean>(false)
  const [chatLang, setChatLang] = useState<'en' | 'hi' | 'gu'>('en')
  const [secondsLeft, setSecondsLeft] = useState<number>(7185)

  // Revenue & Payback Calculator State
  const [visitors, setVisitors] = useState<number>(1000)
  const [convBefore, setConvBefore] = useState<number>(2)
  const [convAfter, setConvAfter] = useState<number>(6)
  const [closeRate, setCloseRate] = useState<number>(20)
  const [saleValue, setSaleValue] = useState<number>(10000)

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      setActiveId((prev) => (prev >= 8 ? 1 : prev + 1))
    }, 6500)
    return () => clearInterval(timer)
  }, [autoPlay])

  useEffect(() => {
    const countdown = setInterval(() => {
      setSecondsLeft((s) => (s <= 60 ? 7185 : s - 1))
    }, 1000)
    return () => clearInterval(countdown)
  }, [])

  const activeStage = SALES_STAGES.find((s) => s.id === activeId) || SALES_STAGES[0]
  const ActiveIcon = activeStage.icon

  const includedCount =
    selectedPkg === 0
      ? activeStage.features.length
      : activeStage.features.filter((f) => f.tier <= selectedPkg).length

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0')
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')

  // Calculator math
  const extraLeads = Math.max(0, (visitors * (convAfter - convBefore)) / 100)
  const extraSales = (extraLeads * closeRate) / 100
  const extraRevenue = extraSales * saleValue
  const activePkgObj =
    PACKAGE_OPTIONS.find((p) => p.tier === (selectedPkg === 0 ? 2 : selectedPkg)) || PACKAGE_OPTIONS[2]
  const paybackDays = extraRevenue > 0 ? activePkgObj.price / (extraRevenue / 30) : 0
  const paybackLabel =
    extraRevenue <= 0 ? '—' : paybackDays < 1 ? 'Less than 1 day' : `${formatInr(paybackDays)} days`

  const handleSelectStage = (id: number) => {
    setAutoPlay(false)
    setActiveId(id)
    setShowExitPopupDemo(false)
  }

  return (
    <section
      id="sales-machine"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#F6FAFF] via-white to-[#F6FAFF] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 inline" />
              8-Stage Sales Machine Blueprint
            </Badge>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3 h-3 text-emerald-600" /> Auto-Tour: ON
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-slate-500" /> Auto-Tour: Paused
                </>
              )}
            </button>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1A4D]">
            Not just a website. A Sales Machine.
          </h2>
          <p className="text-sm sm:text-lg text-[#5B6B99]">
            A visitor comes, becomes a lead, buys, and comes back. Tap any stage below to see which features work there.
          </p>
        </motion.div>

        {/* Animated 8-Node Pipeline Rail with Traveling Cyan Packet */}
        <div className="relative pt-2 pb-1">
          {/* Desktop Continuous Track & Glowing Packet */}
          <div className="hidden lg:block absolute left-[6%] right-[6%] top-9 h-1 rounded-full bg-slate-200 overflow-hidden pointer-events-none">
            <motion.div
              className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-blue-500 blur-[1px]"
              animate={{ x: ['-40%', '340%'] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <motion.div
            className="hidden lg:block absolute top-[31px] w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_0_6px_rgba(0,194,255,0.22),0_0_16px_#00C2FF] pointer-events-none z-10"
            animate={{ left: ['6%', '93%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', times: [0, 0.1, 0.9, 1] }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 relative z-20">
            {SALES_STAGES.map((stage) => {
              const Icon = stage.icon
              const isActive = stage.id === activeId
              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelectStage(stage.id)}
                  className={`relative rounded-2xl p-3 text-left transition cursor-pointer border ${
                    isActive
                      ? 'bg-[#0B1A4D] text-white border-[#0B1A4D] shadow-lg'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="salesMachineRailHalo"
                      className="absolute inset-0 rounded-2xl ring-4 ring-blue-500/25 pointer-events-none"
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    />
                  )}
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                        isActive ? 'bg-white/15 text-cyan-300' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      0{stage.id}
                    </span>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-blue-600'}`} />
                  </div>
                  <div className="text-xs font-extrabold leading-snug">{stage.shortTitle}</div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Package Filter Bar (Lead / Sales / Growth Machine) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 px-4 py-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 mr-1">Package:</span>
            {PACKAGE_OPTIONS.map((pkg) => {
              const active = selectedPkg === pkg.tier
              return (
                <button
                  key={pkg.tier}
                  type="button"
                  onClick={() => setSelectedPkg(pkg.tier)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                    active
                      ? 'bg-[#0B1A4D] text-white border-[#0B1A4D]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {pkg.label}
                </button>
              )
            })}
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {selectedPkg === 0
              ? 'Badge shows the package where each feature starts'
              : `${includedCount} of ${activeStage.features.length} features in this stage are in ${
                  PACKAGE_OPTIONS.find((p) => p.tier === selectedPkg)?.label
                }`}
          </span>
        </div>

        {/* Split Interactive Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Feature Rows with Smooth Grayscale Upsell Dimming */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                <div
                  className={`p-3 rounded-2xl bg-gradient-to-br ${activeStage.accent} text-white shrink-0 shadow-sm`}
                >
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-black text-[#0B1A4D] leading-snug">
                    {activeStage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6B99] mt-1">{activeStage.subtitle}</p>
                </div>
              </div>

              <div className="space-y-3">
                {activeStage.features.map((feat, idx) => {
                  const isExcluded = selectedPkg !== 0 && feat.tier > selectedPkg
                  const tierInfo = TIER_META[feat.tier]
                  return (
                    <motion.div
                      key={feat.title}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{
                        opacity: isExcluded ? 0.36 : 1,
                        x: 0,
                        filter: isExcluded ? 'grayscale(100%)' : 'grayscale(0%)',
                      }}
                      transition={{ duration: 0.28, delay: idx * 0.045 }}
                      className="rounded-2xl bg-slate-50/90 border border-slate-200/70 p-3.5 sm:p-4 flex items-start gap-3"
                    >
                      <span
                        className={`text-[11px] font-black px-2.5 py-1 rounded-full shrink-0 mt-0.5 ${tierInfo.badgeClass}`}
                      >
                        {tierInfo.label}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {feat.title}
                          </h4>
                          {isExcluded && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500">
                              <Lock className="w-3 h-3" /> In {tierInfo.label} Machine
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">{feat.detail}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Live Interactive Stage Simulator */}
            <div className="lg:col-span-5 rounded-3xl bg-[#0B1A4D] text-white p-5 sm:p-7 shadow-xl border border-blue-900/60 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  Live Stage {activeStage.id} Simulator
                </span>
                <span className="text-[11px] text-blue-200/80 font-semibold">Interactive Preview</span>
              </div>

              {/* STAGE 1: GET TRAFFIC */}
              {activeStage.id === 1 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="rounded-xl bg-white text-slate-900 px-3 py-2 flex items-center gap-2 text-xs font-bold">
                    <Search className="w-4 h-4 text-blue-600" />
                    <span>Best Bakery in Vadodara</span>
                  </div>
                  <div className="rounded-xl bg-[#0F1E54] border border-emerald-500/40 p-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-300">
                      <MapPin className="w-3.5 h-3.5" /> #1 Service + City SEO Page &amp; Maps Link
                    </div>
                    <div className="text-[11px] text-blue-200/80">
                      Dedicated Ad Landing Page · Retargeting Pixel Active
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-blue-100">Mobile Opening Speed</span>
                      <span className="text-cyan-300">1.4 Seconds (&lt; 2s)</span>
                    </div>
                    <div className="h-2 rounded-full bg-blue-950 overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '92%' }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 2: CAPTURE LEADS */}
              {activeStage.id === 2 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="text-xs font-bold text-cyan-300">Short 3-Field Enquiry Form</div>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg bg-[#0F1E54] border border-blue-800 px-3 py-2 text-blue-100">
                      1. Name: Rahul Patel
                    </div>
                    <div className="rounded-lg bg-[#0F1E54] border border-blue-800 px-3 py-2 text-blue-100">
                      2. Phone: +91 90333 04707
                    </div>
                    <div className="rounded-lg bg-[#0F1E54] border border-blue-800 px-3 py-2 text-blue-100">
                      3. Requirement: Business Website + WhatsApp
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowExitPopupDemo((v) => !v)}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold cursor-pointer hover:bg-amber-500/30 transition"
                    >
                      {showExitPopupDemo ? 'Hide Exit Popup' : 'Test Before-Leaving Popup'}
                    </button>
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                      Free Price Calculator
                    </span>
                  </div>

                  {showExitPopupDemo && (
                    <motion.div
                      initial={{ scale: 0.92, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="rounded-xl bg-white text-slate-900 p-3.5 shadow-lg border-2 border-amber-400 space-y-1"
                    >
                      <div className="text-xs font-black text-rose-600">Wait! Before you go...</div>
                      <p className="text-[11px] text-slate-700">
                        Get a FREE 15-minute Sales Machine checkup on WhatsApp!
                      </p>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-blue-900/60">
                    <div className="rounded-xl bg-blue-600 text-center py-2 text-xs font-bold">
                      📞 Fixed Call Button
                    </div>
                    <div className="rounded-xl bg-emerald-600 text-center py-2 text-xs font-bold">
                      💬 Fixed WhatsApp
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 3: FOLLOW UP */}
              {activeStage.id === 3 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                    <BellRing className="w-4 h-4 animate-bounce" />
                    0s: Owner Alert — &ldquo;New Enquiry from Alkapuri!&rdquo;
                  </div>
                  <div className="rounded-xl bg-emerald-950/70 border border-emerald-500/40 p-3 text-xs text-emerald-100">
                    <span className="font-bold text-emerald-300 block mb-0.5">
                      30s Auto-Reply on WhatsApp:
                    </span>
                    &ldquo;Thank you! Our team will contact you shortly.&rdquo;
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div className="rounded-xl bg-[#0F1E54] border border-blue-800 p-2">
                      <div className="font-black text-white">Day 1</div>
                      <div className="text-blue-200/80">Mini CRM: Called</div>
                    </div>
                    <div className="rounded-xl bg-[#0F1E54] border border-blue-800 p-2">
                      <div className="font-black text-white">Day 4</div>
                      <div className="text-blue-200/80">Auto Follow-up</div>
                    </div>
                    <div className="rounded-xl bg-[#0F1E54] border border-emerald-500/40 p-2">
                      <div className="font-black text-emerald-300">Day 9</div>
                      <div className="text-blue-200/80">Deal Done ✅</div>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 4: BUILD TRUST */}
              {activeStage.id === 4 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span className="text-xs font-bold text-white ml-1.5">4.9 Google Rating</span>
                    </div>
                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-[10px]">
                      Real Photos
                    </Badge>
                  </div>
                  <div className="rounded-xl bg-[#0F1E54] border border-blue-800 p-3 text-xs text-blue-100">
                    &ldquo;Best bakery cake in Vadodara — delivered on time!&rdquo; — Verified Buyer
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-blue-900/50 border border-blue-500/40 p-3 text-xs">
                    <span className="font-bold text-blue-100">Transparent Starting Price</span>
                    <span className="font-black text-white">Starting ₹999</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                    <ShieldCheck className="w-4 h-4" />
                    100% Clear Policy &amp; Safety Guarantee Badge
                  </div>
                </div>
              )}

              {/* STAGE 5: CLOSE SALES */}
              {activeStage.id === 5 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="rounded-xl bg-rose-950/70 border border-rose-500/40 p-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-rose-400" /> Offer Ends In:
                    </span>
                    <span className="font-mono text-sm font-black text-white">
                      {hrs}:{mins}:{secs}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#0F1E54] border border-blue-800 p-3 flex items-center justify-between text-xs">
                    <span>Combo Add-on + Coupon Applied</span>
                    <span className="font-black text-emerald-400">SAVE ₹500</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold text-center">
                    <div className="rounded-xl bg-blue-600 py-2.5 flex items-center justify-center gap-1">
                      <IndianRupee className="w-3.5 h-3.5" /> Pay via UPI / Card
                    </div>
                    <div className="rounded-xl bg-emerald-600 py-2.5">🧾 Auto GST Invoice</div>
                  </div>
                </div>
              )}

              {/* STAGE 6: BRING BACK */}
              {activeStage.id === 6 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl bg-purple-950/70 border border-purple-500/40 p-3 space-y-1">
                      <div className="font-extrabold text-purple-200">👑 VIP Loyalty Club</div>
                      <div className="text-[11px] text-blue-100/80">Points &amp; regular perks</div>
                    </div>
                    <div className="rounded-xl bg-pink-950/70 border border-pink-500/40 p-3 space-y-1">
                      <div className="font-extrabold text-pink-200">🤝 Refer-a-Friend</div>
                      <div className="text-[11px] text-blue-100/80">Both get instant discount</div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-amber-950/60 border border-amber-500/40 p-3 text-xs text-amber-100">
                    🪔 <strong>Festival Offer:</strong> Diwali special sent to opted-in old buyers!
                  </div>
                  <div className="rounded-xl bg-[#0F1E54] border border-blue-800 p-3 text-xs text-blue-100 flex items-center justify-between">
                    <span>Customer Login + Upgrade Suggestion</span>
                    <RefreshCw className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>
              )}

              {/* STAGE 7: WORK 24x7 */}
              {activeStage.id === 7 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-100 flex items-center gap-1.5">
                      <Languages className="w-4 h-4 text-cyan-400" /> Switch Language:
                    </span>
                    <div className="flex gap-1">
                      {(['en', 'hi', 'gu'] as const).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setChatLang(code)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                            chatLang === code
                              ? 'bg-cyan-400 text-slate-950'
                              : 'bg-[#0F1E54] text-blue-100 hover:bg-blue-900'
                          }`}
                        >
                          {CHAT_SAMPLES[code].langLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#0F1E54] border border-blue-800 p-3 space-y-2 text-xs">
                    <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                      <Bot className="w-4 h-4" /> 2:00 AM Smart Chat Assistant
                    </div>
                    <p className="text-blue-50">{CHAT_SAMPLES[chatLang].greeting}</p>
                    <div className="rounded-lg bg-emerald-950/70 border border-emerald-500/30 p-2.5 text-emerald-100">
                      {CHAT_SAMPLES[chatLang].reply}
                    </div>
                  </div>
                  <div className="text-[11px] text-blue-200/80">
                    ☀️ Morning Handover: Full lead + budget summary sent to you automatically.
                  </div>
                </div>
              )}

              {/* STAGE 8: TRACK RESULTS */}
              {activeStage.id === 8 && (
                <div className="rounded-2xl bg-[#061033] border border-blue-900/60 p-4 space-y-3">
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-blue-100">Website Visitors (Google / Ads / IG)</span>
                        <span className="font-bold text-white">1,200</span>
                      </div>
                      <div className="h-2 rounded-full bg-blue-950">
                        <div className="h-full w-full rounded-full bg-blue-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-blue-100">Calls + WhatsApp + Forms</span>
                        <span className="font-bold text-white">145</span>
                      </div>
                      <div className="h-2 rounded-full bg-blue-950">
                        <div className="h-full w-3/5 rounded-full bg-cyan-400" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-blue-100">Paid Customers</span>
                        <span className="font-bold text-emerald-400">42</span>
                      </div>
                      <div className="h-2 rounded-full bg-blue-950">
                        <div className="h-full w-1/3 rounded-full bg-emerald-500" />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/40 p-3 text-xs text-emerald-100">
                    <span className="font-bold text-emerald-300 block mb-0.5">
                      Monthly One-Line Report:
                    </span>
                    &ldquo;This month, your website brought <strong>48 calls</strong>,{' '}
                    <strong>62 WhatsApp messages</strong>, and <strong>35 enquiries</strong>.&rdquo;
                  </div>
                </div>
              )}

              <Button
                type="button"
                onClick={onActionClick}
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs sm:text-sm py-2.5 rounded-xl cursor-pointer"
              >
                Build My Sales Machine Website <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Live Revenue & Payback Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-[#0B1A4D] text-white p-6 sm:p-8 shadow-xl space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 mb-1">
                <Calculator className="w-4 h-4" /> ROI &amp; Payback Calculator
              </span>
              <h3 className="text-2xl sm:text-3xl font-black">
                How much extra money can it bring?
              </h3>
              <p className="text-xs sm:text-sm text-blue-200/80 mt-0.5">
                Move the sliders and enter your own shop numbers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <label className="block space-y-1.5 text-xs font-bold text-blue-100">
              <span className="flex justify-between">
                <span>Visitors / month</span>
                <span className="text-cyan-300">{formatInr(visitors)}</span>
              </span>
              <input
                type="range"
                min={200}
                max={10000}
                step={100}
                value={visitors}
                onChange={(e) => setVisitors(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-bold text-blue-100">
              <span className="flex justify-between">
                <span>Current conversion</span>
                <span className="text-cyan-300">{convBefore}%</span>
              </span>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.5}
                value={convBefore}
                onChange={(e) => setConvBefore(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-bold text-blue-100">
              <span className="flex justify-between">
                <span>After Sales Machine</span>
                <span className="text-cyan-300">{convAfter}%</span>
              </span>
              <input
                type="range"
                min={2}
                max={15}
                step={0.5}
                value={convAfter}
                onChange={(e) => setConvAfter(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-bold text-blue-100">
              <span className="flex justify-between">
                <span>Leads that buy</span>
                <span className="text-cyan-300">{closeRate}%</span>
              </span>
              <input
                type="range"
                min={5}
                max={60}
                step={5}
                value={closeRate}
                onChange={(e) => setCloseRate(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-bold text-blue-100">
              <span className="flex justify-between">
                <span>Value of 1 sale</span>
                <span className="text-cyan-300">₹{formatInr(saleValue)}</span>
              </span>
              <input
                type="range"
                min={500}
                max={100000}
                step={500}
                value={saleValue}
                onChange={(e) => setSaleValue(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-white/10 p-4">
              <span className="text-xs text-blue-200/80 block">Extra leads per month</span>
              <strong className="text-2xl sm:text-3xl font-black text-cyan-300">
                {formatInr(extraLeads)}
              </strong>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <span className="text-xs text-blue-200/80 block">Extra sales per month</span>
              <strong className="text-2xl sm:text-3xl font-black text-cyan-300">
                {extraSales.toFixed(1)}
              </strong>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <span className="text-xs text-blue-200/80 block">Extra revenue per month</span>
              <strong className="text-2xl sm:text-3xl font-black text-cyan-300">
                ₹{formatInr(extraRevenue)}
              </strong>
            </div>
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/40 p-4">
              <span className="text-xs text-emerald-200 block">
                Payback ({activePkgObj.label}, ₹{formatInr(activePkgObj.price)})
              </span>
              <strong className="text-2xl sm:text-3xl font-black text-emerald-300">
                {paybackLabel}
              </strong>
            </div>
          </div>

          <p className="text-[11px] text-blue-200/70">
            This is only an estimate, not a guarantee. Payback uses the selected package price (Sales Machine if All features is selected).
          </p>
        </motion.div>

        {/* Risk-Reversal Audit CTA */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-xl sm:text-3xl font-black text-[#0B1A4D]">
              Start with a free Sales Machine Audit
            </h3>
            <p className="text-xs sm:text-sm text-[#5B6B99]">
              We show you where your website is losing leads. Lead tracking goes live in 30 days, or we fix it free.
            </p>
          </div>
          <Button
            type="button"
            onClick={onActionClick}
            className="bg-[#0A6CFF] hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shrink-0 cursor-pointer"
          >
            Get Free Sales Machine Audit <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
