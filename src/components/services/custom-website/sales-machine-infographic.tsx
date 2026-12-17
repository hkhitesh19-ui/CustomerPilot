'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  CheckCircle2,
  Clock,
  CreditCard,
  Gift,
  Globe,
  IndianRupee,
  Languages,
  MapPin,
  MessageSquare,
  Moon,
  Pause,
  PhoneCall,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface FeaturePoint {
  title: string
  detail: string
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

const SALES_STAGES: SalesStage[] = [
  {
    id: 1,
    shortTitle: 'Catch Enquiries',
    title: '1. Catching Enquiries (Getting Customer Numbers)',
    subtitle: 'Every visitor who opens your website gets an easy way to call, message, or leave their number.',
    icon: PhoneCall,
    accent: 'from-blue-600 to-indigo-600',
    features: [
      {
        title: 'Always-Visible Call & WhatsApp Button',
        detail:
          'No matter how much the customer scrolls down on their phone, the Call and WhatsApp buttons stay fixed on the screen. They never have to search for your number.',
      },
      {
        title: 'Clear Offer + Short 3-Field Form',
        detail:
          'Customers immediately see what they will get, and fill only 3 quick details (Name, Phone Number, Requirement). Expensive services split into 2–3 easy steps.',
      },
      {
        title: 'Freebie to Collect Numbers (Lead Magnet)',
        detail:
          'Give something useful for free — like a free checkup, checklist, or price calculator — in exchange for the customer’s contact number.',
      },
      {
        title: 'Before-Leaving Offer (Exit-Intent Popup)',
        detail:
          'The moment a visitor tries to close your website, a small offer box pops up (e.g., "Wait! Get a free consultation before you go").',
      },
      {
        title: 'Direct Appointment Booking',
        detail:
          'Customers see your free time slots and book a call or meeting directly, without endless back-and-forth phone calls.',
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'Fast Reply',
    title: '2. Fast Reply & Follow-up (Never Letting a Customer Go Cold)',
    subtitle: 'Reply in 30 seconds and follow up automatically so no enquiry is ever forgotten.',
    icon: Zap,
    accent: 'from-emerald-600 to-teal-600',
    features: [
      {
        title: 'Instant Auto-Reply (30 Seconds)',
        detail:
          'Within 30 seconds of filling the form, the customer automatically gets a WhatsApp or email reply: "Thank you, our team will contact you shortly."',
      },
      {
        title: 'Instant Owner Alert',
        detail:
          'The second a new enquiry comes in, you immediately get a notification on your phone.',
      },
      {
        title: 'Digital Enquiry Diary (Mini CRM)',
        detail:
          'One simple place showing every customer’s status — New, Called, Deal Done, or Not Interested — along with follow-up reminders.',
      },
      {
        title: 'Automatic Follow-up Messages (Drip Sequences)',
        detail:
          'If a customer does not buy today, the system automatically sends 3–4 helpful WhatsApp or email messages over 7–15 days so they remember you.',
      },
      {
        title: 'Halfway-Left Reminder',
        detail:
          'If someone starts filling a form or stops at the payment page and leaves, they automatically get a gentle reminder to complete it.',
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'Build Trust',
    title: '3. Building Trust (Making Customers Feel Safe)',
    subtitle: 'Show proof, transparent starting prices, and guarantees so serious buyers trust you fast.',
    icon: ShieldCheck,
    accent: 'from-amber-500 to-orange-600',
    features: [
      {
        title: 'Real Reviews + Easy Google Review System',
        detail:
          'Show genuine reviews from happy customers on your website, and make it super easy for new customers to give you 5-star Google reviews.',
      },
      {
        title: 'Past Work & Real Photos',
        detail:
          'Show real photos, client stories, and actual results of the work you have already done.',
      },
      {
        title: 'Clear Price / "Starting From"',
        detail:
          'No hiding rates. Showing at least the starting price filters out timepass callers and brings only serious buyers.',
      },
      {
        title: 'Guarantee & Safety Badges',
        detail:
          'Clearly state your refund policy, warranty, or guarantee so customers feel safe paying you.',
      },
    ],
  },
  {
    id: 4,
    shortTitle: 'Bring Traffic',
    title: '4. Bringing Customers (Website Traffic)',
    subtitle: 'Rank on Google local searches, open in under 2 seconds, and bring visitors back with pixels.',
    icon: Search,
    accent: 'from-violet-600 to-purple-600',
    features: [
      {
        title: 'Separate Pages for Each Service & Area (Local SEO)',
        detail:
          'Individual pages for every service and city/area you serve — so when someone searches "Best [service] in Vadodara", your business shows up on top.',
      },
      {
        title: 'Google Maps Link',
        detail: 'Connect your website directly with your Google Business Profile.',
      },
      {
        title: 'Special Pages for Ads',
        detail:
          'When you run a Facebook or Google ad for one specific offer, clicking takes the customer straight to that exact offer — not a confusing homepage.',
      },
      {
        title: 'Fast Mobile Opening & Google-Friendly Setup',
        detail:
          'Opens in under 2 seconds on mobile phones (slow websites lose visitors) and is structured cleanly so Google understands what you sell.',
      },
      {
        title: 'Follow-Around Ads Tracker (Retargeting Pixels)',
        detail:
          'An invisible tracker remembers visitors who left without buying, so your ads keep showing up on their Instagram and Facebook later.',
      },
    ],
  },
  {
    id: 5,
    shortTitle: 'Close Sale',
    title: '5. Closing the Sale (Collecting Money Easily)',
    subtitle: 'Accept UPI/Cards, auto-send GST bills, and boost order size with combos & urgency timers.',
    icon: CreditCard,
    accent: 'from-sky-600 to-cyan-600',
    features: [
      {
        title: 'Online Payment + Automatic GST Bill',
        detail:
          'Customers pay directly via UPI, Razorpay, or cards, and automatically receive a proper GST invoice.',
      },
      {
        title: 'Combo Offers, Add-ons & Coupons',
        detail:
          'Just like suggesting "Take this along with your item for a discount" at a shop counter, the website automatically shows combos and coupon codes.',
      },
      {
        title: 'Offer Ending Timer',
        detail:
          'A running countdown clock on the screen ("Offer ends in 2 hours") pushes customers to decide quickly instead of delaying.',
      },
    ],
  },
  {
    id: 6,
    shortTitle: 'Repeat Sales',
    title: '6. Bringing Old Customers Back (Repeat Sales)',
    subtitle: 'Turn one-time buyers into loyal fans with VIP clubs, referrals, and festival broadcasts.',
    icon: Gift,
    accent: 'from-pink-600 to-rose-600',
    features: [
      {
        title: 'VIP Loyalty Club',
        detail: 'Give special discounts, points, or perks to regular customers who buy from you again and again.',
      },
      {
        title: 'Refer-a-Friend Program',
        detail: 'A simple "Bring a friend and both of you get a discount" system.',
      },
      {
        title: 'Festival Offers',
        detail: 'Send Diwali, Holi, or seasonal offers only to old customers who have given permission to receive messages.',
      },
      {
        title: 'Customer Account + Upgrade Suggestions',
        detail:
          'A personal login where customers check old orders and see smart suggestions for your newer or higher-value products.',
      },
    ],
  },
  {
    id: 7,
    shortTitle: 'Work 24x7',
    title: '7. Working 24x7 (Shop Open Even at 2 AM)',
    subtitle: 'Answer customer questions at midnight and let every visitor read in their preferred language.',
    icon: Moon,
    accent: 'from-indigo-700 to-slate-800',
    features: [
      {
        title: '24x7 Smart Chat Assistant + Handover to You',
        detail:
          'An automatic chat helper answers basic questions at night, asks budget and need, and hands over all details to you in the morning.',
      },
      {
        title: 'Hindi / Gujarati / English Button',
        detail:
          'A single button to switch the website language so every type of customer can read comfortably.',
      },
    ],
  },
  {
    id: 8,
    shortTitle: 'Track & Improve',
    title: '8. Tracking & Improving (Proper Record Keeping)',
    subtitle: 'Know where every rupee and enquiry came from with one simple monthly report.',
    icon: BarChart3,
    accent: 'from-teal-600 to-emerald-700',
    features: [
      {
        title: 'Source Tracking',
        detail: 'Know exactly where each customer came from — Google search, Instagram, or paid ads.',
      },
      {
        title: 'Exact Count of Calls, WhatsApps & Forms',
        detail: 'A clear monthly count of how many people tapped Call, tapped WhatsApp, or filled out the enquiry form.',
      },
      {
        title: 'Full Sales Journey View (Funnel Dashboard)',
        detail: 'One clean screen showing how many people visited, how many enquired, and how many actually paid.',
      },
      {
        title: 'Click Tracking & Design Testing (Heatmaps + A/B Testing)',
        detail: 'See where visitors click most or get stuck, and test two designs side-by-side to keep the winner.',
      },
      {
        title: 'Monthly One-Line Report',
        detail:
          'One straightforward report every month: "This month, your website brought X calls, Y WhatsApp messages, and Z enquiries."',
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

interface SalesMachineInfographicProps {
  onActionClick?: () => void
}

export function SalesMachineInfographic({ onActionClick }: SalesMachineInfographicProps) {
  const [activeId, setActiveId] = useState<number>(1)
  const [autoPlay, setAutoPlay] = useState<boolean>(true)
  const [showExitPopupDemo, setShowExitPopupDemo] = useState<boolean>(false)
  const [chatLang, setChatLang] = useState<'en' | 'hi' | 'gu'>('en')
  const [secondsLeft, setSecondsLeft] = useState<number>(7185) // 01:59:45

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

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0')
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')

  const handleSelectStage = (id: number) => {
    setAutoPlay(false)
    setActiveId(id)
    setShowExitPopupDemo(false)
  }

  return (
    <section
      id="sales-machine"
      className="py-14 sm:py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 text-xs font-bold">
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

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
            How Your Website Works as an Automatic Sales Machine
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Click any of the 8 stages below to see the exact features in simple Indian English and test the live preview.
          </p>
        </motion.div>

        {/* Interactive Pipeline Stepper (Stages 1 -> 8) */}
        <div className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {SALES_STAGES.map((stage) => {
              const Icon = stage.icon
              const isActive = stage.id === activeId
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(stage.id)}
                  className={`relative rounded-2xl p-3 text-left transition cursor-pointer border ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="salesMachineActiveGlow"
                      className="absolute inset-0 rounded-2xl ring-2 ring-indigo-500/40 pointer-events-none"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                        isActive ? 'bg-white/15 text-emerald-300' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      0{stage.id}
                    </span>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-indigo-600'}`} />
                  </div>
                  <div className="text-xs font-extrabold leading-snug">{stage.shortTitle}</div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Split Interactive Canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Feature List in Simple Indian English */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                <div
                  className={`p-3 rounded-2xl bg-gradient-to-br ${activeStage.accent} text-white shrink-0 shadow-sm`}
                >
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                    {activeStage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeStage.subtitle}</p>
                </div>
              </div>

              <div className="space-y-3">
                {activeStage.features.map((feat, idx) => (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-2xl bg-slate-50/90 border border-slate-200/70 p-3.5 sm:p-4 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">{feat.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{feat.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: Live Interactive Mini-Simulator */}
            <div className="lg:col-span-5 rounded-3xl bg-slate-900 text-white p-5 sm:p-7 shadow-xl border border-slate-800 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Live Stage {activeStage.id} Simulator
                </span>
                <span className="text-[11px] text-slate-400 font-semibold">Interactive Preview</span>
              </div>

              {/* STAGE 1 SIMULATOR */}
              {activeStage.id === 1 && (
                <div className="space-y-3.5">
                  <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3 relative overflow-hidden">
                    <div className="text-xs font-bold text-indigo-300">Short 3-Field Enquiry Form</div>
                    <div className="space-y-2 text-xs">
                      <div className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-slate-300">
                        1. Name: Rahul Patel
                      </div>
                      <div className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-slate-300">
                        2. Phone: +91 90333 04707
                      </div>
                      <div className="rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-slate-300">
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
                        Free Price Calculator Included
                      </span>
                    </div>

                    {showExitPopupDemo && (
                      <motion.div
                        initial={{ scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="rounded-xl bg-white text-slate-900 p-3.5 shadow-lg border-2 border-amber-400 space-y-1.5"
                      >
                        <div className="text-xs font-black text-rose-600">
                          Wait! Before you go...
                        </div>
                        <p className="text-[11px] text-slate-700">
                          Get a FREE 15-minute website &amp; Google Maps checkup on WhatsApp!
                        </p>
                      </motion.div>
                    )}

                    {/* Fixed Bottom Call & WhatsApp Bar */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                      <div className="rounded-xl bg-blue-600 text-center py-2 text-xs font-bold">
                        📞 Fixed Call Button
                      </div>
                      <div className="rounded-xl bg-emerald-600 text-center py-2 text-xs font-bold">
                        💬 Fixed WhatsApp
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 2 SIMULATOR */}
              {activeStage.id === 2 && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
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
                      <div className="rounded-xl bg-slate-900 border border-slate-700 p-2">
                        <div className="font-black text-white">Day 1</div>
                        <div className="text-slate-400">Mini CRM: Called</div>
                      </div>
                      <div className="rounded-xl bg-slate-900 border border-slate-700 p-2">
                        <div className="font-black text-white">Day 4</div>
                        <div className="text-slate-400">Auto Follow-up</div>
                      </div>
                      <div className="rounded-xl bg-slate-900 border border-slate-700 p-2">
                        <div className="font-black text-emerald-400">Day 9</div>
                        <div className="text-slate-400">Deal Done ✅</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 3 SIMULATOR */}
              {activeStage.id === 3 && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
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
                      Verified Photos
                    </Badge>
                  </div>
                  <div className="rounded-xl bg-slate-900 border border-slate-700 p-3 text-xs text-slate-200">
                    &ldquo;Best bakery cake in Vadodara — delivered on time!&rdquo; — Real Customer Review
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-indigo-950/70 border border-indigo-500/40 p-3 text-xs">
                    <span className="font-bold text-indigo-200">Transparent Starting Price</span>
                    <span className="font-black text-white">Starting ₹999</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                    <ShieldCheck className="w-4 h-4" />
                    100% Clear Policy &amp; Safety Guarantee Badge
                  </div>
                </div>
              )}

              {/* STAGE 4 SIMULATOR */}
              {activeStage.id === 4 && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                  <div className="rounded-xl bg-white text-slate-900 px-3 py-2 flex items-center gap-2 text-xs font-bold">
                    <Search className="w-4 h-4 text-blue-600" />
                    <span>Best Bakery in Vadodara</span>
                  </div>
                  <div className="rounded-xl bg-slate-900 border border-emerald-500/40 p-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-300">
                      <MapPin className="w-3.5 h-3.5" /> #1 Local SEO Page + Google Maps Link
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Dedicated Ad Landing Page · Retargeting Pixel Active
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-slate-300">Mobile Opening Speed</span>
                      <span className="text-emerald-400">1.4 Seconds (&lt; 2s)</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '92%' }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 5 SIMULATOR */}
              {activeStage.id === 5 && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                  <div className="rounded-xl bg-rose-950/70 border border-rose-500/40 p-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-rose-400" /> Offer Ends In:
                    </span>
                    <span className="font-mono text-sm font-black text-white">
                      {hrs}:{mins}:{secs}
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-900 border border-slate-700 p-3 flex items-center justify-between text-xs">
                    <span>Combo Add-on + Coupon Applied</span>
                    <span className="font-black text-emerald-400">SAVE ₹500</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold text-center">
                    <div className="rounded-xl bg-indigo-600 py-2.5 flex items-center justify-center gap-1">
                      <IndianRupee className="w-3.5 h-3.5" /> Pay via UPI / Card
                    </div>
                    <div className="rounded-xl bg-emerald-600 py-2.5">🧾 Auto GST Invoice</div>
                  </div>
                </div>
              )}

              {/* STAGE 6 SIMULATOR */}
              {activeStage.id === 6 && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl bg-purple-950/70 border border-purple-500/40 p-3 space-y-1">
                      <div className="font-extrabold text-purple-200">👑 VIP Loyalty Club</div>
                      <div className="text-[11px] text-slate-300">Regular buyer points &amp; perks</div>
                    </div>
                    <div className="rounded-xl bg-pink-950/70 border border-pink-500/40 p-3 space-y-1">
                      <div className="font-extrabold text-pink-200">🤝 Refer-a-Friend</div>
                      <div className="text-[11px] text-slate-300">Both get instant discount</div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-amber-950/60 border border-amber-500/40 p-3 text-xs text-amber-100">
                    🪔 <strong>Festival Offer:</strong> Diwali special sent to opted-in old customers!
                  </div>
                  <div className="rounded-xl bg-slate-900 border border-slate-700 p-3 text-xs text-slate-200 flex items-center justify-between">
                    <span>Customer Login + Upgrade Suggestion</span>
                    <RefreshCw className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>
              )}

              {/* STAGE 7 SIMULATOR */}
              {activeStage.id === 7 && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <Languages className="w-4 h-4 text-indigo-400" /> Switch Language:
                    </span>
                    <div className="flex gap-1">
                      {(['en', 'hi', 'gu'] as const).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setChatLang(code)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                            chatLang === code
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {CHAT_SAMPLES[code].langLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-900 border border-slate-700 p-3 space-y-2 text-xs">
                    <div className="flex items-center gap-1.5 text-indigo-300 font-bold">
                      <Bot className="w-4 h-4" /> 2:00 AM Smart Chat Assistant
                    </div>
                    <p className="text-slate-200">{CHAT_SAMPLES[chatLang].greeting}</p>
                    <div className="rounded-lg bg-emerald-950/70 border border-emerald-500/30 p-2.5 text-emerald-100">
                      {CHAT_SAMPLES[chatLang].reply}
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    ☀️ Morning Handover: Full lead + budget summary sent to you automatically.
                  </div>
                </div>
              )}

              {/* STAGE 8 SIMULATOR */}
              {activeStage.id === 8 && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Website Visitors (Google / Ads / IG)</span>
                        <span className="font-bold text-white">1,200</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className="h-full w-full rounded-full bg-blue-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Calls + WhatsApp + Forms</span>
                        <span className="font-bold text-white">145</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className="h-full w-3/5 rounded-full bg-indigo-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Paid Customers</span>
                        <span className="font-bold text-emerald-400">42</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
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
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs sm:text-sm py-2.5 rounded-xl cursor-pointer"
              >
                Build My Sales Machine Website <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
