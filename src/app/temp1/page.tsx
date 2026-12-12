'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  Gift,
  Globe,
  Layers,
  Lock,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Play,
  QrCode,
  Receipt,
  Repeat,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

type CategoryKey = 'bakery' | 'salon' | 'cafe' | 'retail'
type HubTabKey = 'loyalty' | 'reviews' | 'autoreply' | 'pos'
type LangKey = 'hinglish' | 'english'
type BillingCycle = 'monthly' | 'quarterly' | 'annual'
type CaseStudyKey = 'cake' | 'svas' | 'shreenath'

const CATEGORY_CARDS: Record<
  CategoryKey,
  {
    label: string
    storeName: string
    location: string
    offer: string
    stamps: number
    totalStamps: number
    accent: string
    badge: string
  }
> = {
  bakery: {
    label: 'Bakery',
    storeName: 'Cake Connection',
    location: 'Alkapuri, Vadodara',
    offer: 'FREE 500gm Truffle Cake on 10th Visit',
    stamps: 7,
    totalStamps: 10,
    accent: 'from-amber-600 to-orange-500',
    badge: 'VIP Bakery Club',
  },
  salon: {
    label: 'Salon & Spa',
    storeName: 'Urban Cut Studio',
    location: 'Bandra West, Mumbai',
    offer: 'FREE Hair Spa on 6th Grooming Visit',
    stamps: 4,
    totalStamps: 6,
    accent: 'from-emerald-700 to-teal-600',
    badge: 'Gold Member Pass',
  },
  cafe: {
    label: 'Cafe & QSR',
    storeName: 'Roast & Crumb Cafe',
    location: 'Indiranagar, Bengaluru',
    offer: 'FREE Artisan Cold Brew on 5th Order',
    stamps: 3,
    totalStamps: 5,
    accent: 'from-stone-800 to-amber-700',
    badge: 'Coffee Lovers Card',
  },
  retail: {
    label: 'Retail Store',
    storeName: 'SVAS Sports Nutrition',
    location: 'Vadodara, Gujarat',
    offer: '₹500 OFF Supplement Refill on 4th Visit',
    stamps: 3,
    totalStamps: 4,
    accent: 'from-slate-900 to-emerald-800',
    badge: 'Athlete Rewards',
  },
}

const WHATSAPP_CHATS: Record<
  'cake' | 'salon' | 'restaurant',
  {
    title: string
    subtitle: string
    messages: { sender: 'bot' | 'user'; text: string; time: string }[]
  }
> = {
  cake: {
    title: 'Cake Connection (Bakery)',
    subtitle: 'Automated Loyalty + Review Bot',
    messages: [
      { sender: 'user', text: 'STAMP-CC-1042', time: '6:14 PM' },
      {
        sender: 'bot',
        text: '🎉 Welcome back to Cake Connection! +1 Stamp added (7/10). Sirf 3 visits aur aur aapko milega FREE 500gm Cake! 🎂',
        time: '6:14 PM',
      },
      {
        sender: 'bot',
        text: '⭐ Aaj ka visit kaisa raha? 10 sec me Google Review share karein aur +2 Bonus Stamps turant paayein!',
        time: '6:15 PM',
      },
    ],
  },
  salon: {
    title: 'Urban Cut Salon',
    subtitle: 'Winback + Appointment Follow-up',
    messages: [
      {
        sender: 'bot',
        text: 'Hi Aarav! ✂️ Aapki last haircut ko 28 days ho gaye hain. Is weekend visit par 15% VIP Loyalty Discount active hai!',
        time: '11:00 AM',
      },
      { sender: 'user', text: 'Saturday 5 PM slot book kar do', time: '11:04 AM' },
      {
        sender: 'bot',
        text: '✅ Confirmed for Saturday 5:00 PM! Counter par bas apna WhatsApp number batayein — stamp automatically add ho jayega.',
        time: '11:04 AM',
      },
    ],
  },
  restaurant: {
    title: 'Spice Route Kitchen',
    subtitle: 'Smart POS GST Bill + Review Loop',
    messages: [
      {
        sender: 'bot',
        text: '🧾 Thank you for dining at Spice Route! Aapka GST Bill ₹1,480.00 attached hai. +150 Loyalty Points credit ho gaye hain.',
        time: '9:22 PM',
      },
      {
        sender: 'bot',
        text: 'Khana pasand aaya? Apna 1-tap review share karein — aapke naam ka personalized thank-you bhi milega!',
        time: '9:23 PM',
      },
    ],
  },
}

const CASE_STUDIES: Record<
  CaseStudyKey,
  {
    name: string
    city: string
    category: string
    headline: string
    quote: string
    metrics: { label: string; value: string }[]
  }
> = {
  cake: {
    name: 'Cake Connection',
    city: 'Alkapuri, Vadodara',
    category: 'Bakery & Cake Shop',
    headline: 'Paper punch cards band karke WhatsApp Stamp Club se repeat orders double kiye',
    quote:
      'Pehle log paper card bhool jaate the. Ab counter QR scan karte hi WhatsApp par stamp aur GST bill dono jaata hai — aur Google reviews roz badh rahe hain.',
    metrics: [
      { label: 'Repeat Visit Rate', value: '+42%' },
      { label: '5-Star Google Reviews', value: '3.4x' },
      { label: 'Counter Check-in Time', value: '5 sec' },
    ],
  },
  svas: {
    name: 'SVAS Sports Nutrition',
    city: 'Vadodara, Gujarat',
    category: 'Vitamin & Supplements Store',
    headline: 'Category-locked AI Google Reviews & Smart GST Billing se customer trust boost',
    quote:
      'Supplement buyers genuine reviews padhkar aate hain. CustomerPilot ke AI drafts exact brand names aur store experience ke saath authentic reviews laate hain.',
    metrics: [
      { label: 'Monthly Refill Retention', value: '+38%' },
      { label: 'WhatsApp Invoice Open Rate', value: '94%' },
      { label: 'Owner Reply Time', value: '60 sec' },
    ],
  },
  shreenath: {
    name: 'Shreenath Rajwadi Silk Palace',
    city: 'Manjalpur, Vadodara',
    category: 'Bridal & Ethnic Wear',
    headline: 'Smart Digital Business Card + VIP WhatsApp Group se wedding season leads capture',
    quote:
      'Har walk-in family ko hum apna Digital Card aur VIP Bridal Group link share karte hain. New collection aate hi direct store walk-ins aate hain.',
    metrics: [
      { label: 'VIP Group Joins', value: '680+' },
      { label: 'Direct Map Visits', value: '+55%' },
      { label: 'App Downloads Needed', value: '0' },
    ],
  },
}

const EMOJI_RATINGS = [
  { label: 'Bad', emoji: '😞', score: 1 },
  { label: 'Okay', emoji: '😐', score: 2 },
  { label: 'Good', emoji: '🙂', score: 3 },
  { label: 'Great', emoji: '😄', score: 4 },
  { label: 'Loved it', emoji: '🤩', score: 5 },
]

const REVIEW_CHIPS = [
  'Friendly staff',
  'Fresh quality',
  'Quick service',
  'Clean ambience',
  'Value for money',
]

export default function Temp1ShowcasePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('bakery')
  const [activeHubTab, setActiveHubTab] = useState<HubTabKey>('loyalty')
  const [lang, setLang] = useState<LangKey>('hinglish')
  const [activeChat, setActiveChat] = useState<'cake' | 'salon' | 'restaurant'>('cake')
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual')
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyKey>('cake')
  const [demoModalOpen, setDemoModalOpen] = useState(false)
  const [auditStoreInput, setAuditStoreInput] = useState('')
  const [auditPreviewScore, setAuditPreviewScore] = useState<number | null>(null)

  // Live Review Simulator State
  const [simRating, setSimRating] = useState(5)
  const [simTags, setSimTags] = useState<string[]>(['Friendly staff', 'Fresh quality'])

  // ROI Calculator State
  const [dailyWalkins, setDailyWalkins] = useState(40)
  const [avgBill, setAvgBill] = useState(450)

  const toggleSimTag = (tag: string) => {
    setSimTags((prev) =>
      prev.includes(tag) ? (prev.length > 1 ? prev.filter((t) => t !== tag) : prev) : [...prev, tag]
    )
  }

  const generatedReviewDraft =
    lang === 'hinglish'
      ? simRating >= 4
        ? `Yahan ka experience bahut accha raha! ${simTags.join(' aur ')} sabse best laga. Staff ka behaviour polite hai aur service bhi fast thi. Definitely dobara visit karunga!`
        : `Visit theek tha, ${simTags[0] || 'service'} thik lagi par thoda improvement ho sakta hai.`
      : simRating >= 4
        ? `Had a wonderful experience here! Really appreciated the ${simTags.join(' and ').toLowerCase()}. Polite team and super smooth service — will definitely visit again.`
        : `Decent visit overall. ${simTags[0] || 'Service'} was okay, though there is room for improvement.`

  // ROI Math
  const monthlyWalkins = dailyWalkins * 30
  const recoverableCustomers = Math.round(monthlyWalkins * 0.18)
  const monthlyRecoverableRevenue = recoverableCustomers * avgBill

  // Pricing Multiplier
  const discountFactor = billingCycle === 'monthly' ? 1 : billingCycle === 'quarterly' ? 0.67 : 0.56
  const starterPrice = Math.round(799 * discountFactor)
  const growthPrice = Math.round(1499 * discountFactor)
  const completePrice = Math.round(2499 * discountFactor)

  const activeCard = CATEGORY_CARDS[selectedCategory]
  const currentCase = CASE_STUDIES[activeCaseStudy]

  return (
    <div
      className="min-h-screen bg-[#F4F0E7] text-[#19332C] selection:bg-emerald-800 selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif" }}
    >
      {/* Load Display, Editorial Serif & Monospace Fonts for Temp1 */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Lora:ital,wght@0,500;0,600;1,500;1,600&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        .font-display {
          font-family: 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif;
        }
        .font-editorial {
          font-family: 'Lora', Georgia, serif;
        }
        .font-mono-num {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
        }
      `}</style>

      {/* Feature #5: High-Trust Direct Support & Announcement Bar */}
      <div className="bg-[#19332C] text-[#F4F0E7] text-xs py-2 px-4 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-400 text-[#19332C] font-bold text-[10px] uppercase tracking-wider">
              Free Gift
            </span>
            <span>Free Acrylic Counter QR Standee included with Annual Plans</span>
          </div>
          <div className="flex items-center gap-4 font-mono-num">
            <a href="tel:+919033304707" className="inline-flex items-center gap-1.5 hover:text-amber-300 transition">
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span>+91 90333 04707</span>
            </a>
            <span className="hidden sm:inline text-emerald-300/60">|</span>
            <span className="hidden sm:inline text-emerald-200">2-Minute Counter Setup</span>
          </div>
        </div>
      </div>

      {/* Feature #30: Clean 3-Dropdown Navbar */}
      <header className="sticky top-0 z-40 bg-[#F4F0E7]/90 backdrop-blur-md border-b border-[#19332C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/temp1" className="flex items-center gap-2">
              <BrandLogo />
            </Link>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-[#19332C]/10 text-[#19332C] text-[10px] font-bold uppercase tracking-wider">
              Temp1 Preview
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#19332C]/85">
            <a href="#engines" className="inline-flex items-center gap-1 hover:text-[#19332C] transition">
              Products <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#industries" className="inline-flex items-center gap-1 hover:text-[#19332C] transition">
              Solutions <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#pricing" className="hover:text-[#19332C] transition">
              Pricing
            </a>
            <a href="#seo-maps" className="inline-flex items-center gap-1 hover:text-[#19332C] transition">
              Resources <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold text-[#19332C] hover:bg-[#19332C]/5 rounded-xl transition"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 text-sm font-bold bg-[#19332C] text-[#F4F0E7] rounded-xl hover:bg-[#11241F] transition shadow-sm inline-flex items-center gap-1.5"
            >
              Start 3-Day Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-[#19332C]/15 text-[#19332C]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F4F0E7] border-t border-[#19332C]/10 px-4 py-4 space-y-3">
            <a href="#engines" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">
              Products (3 Engines)
            </a>
            <a href="#hub" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">
              Interactive Product Hub
            </a>
            <a href="#industries" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">
              Solutions by Industry
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold">
              Pricing Plans
            </a>
            <div className="pt-2 flex gap-2">
              <Link href="/login" className="flex-1 py-2.5 text-center rounded-xl border border-[#19332C]/20 font-bold text-sm">
                Log in
              </Link>
              <Link href="/signup" className="flex-1 py-2.5 text-center rounded-xl bg-[#19332C] text-white font-bold text-sm">
                Start Free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section: Warm Palette + Editorial Typography + Diagnostic Hook + Dual Split + Category Card Switcher */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 border-b border-[#19332C]/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Feature #10: "Not a Tool You Learn. A Growth Pilot You Hire" */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#19332C]/15 text-xs font-bold text-[#19332C] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Not a tool you learn. A 24/7 Growth Pilot you hire for your store.</span>
            </div>

            {/* Feature #2 & #7: Editorial Typography Trio */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.06] tracking-tight text-[#19332C]">
              Turn Every Walk-In Into a{' '}
              <span className="font-editorial italic font-semibold text-emerald-800 underline decoration-amber-400 decoration-4 underline-offset-4">
                Lifetime
              </span>{' '}
              Regular.
            </h1>

            <p className="text-base sm:text-lg text-[#19332C]/80 max-w-2xl leading-relaxed">
              WhatsApp Loyalty Stamp Cards, AI-crafted 5-Star Google Reviews, Automated Owner Replies, aur Smart GST
              Billing — sab kuch bina kisi customer app download ke.
            </p>

            {/* Feature #14: Hero Instant Diagnostic Hook */}
            <div className="bg-white rounded-2xl p-2 border border-[#19332C]/15 shadow-sm max-w-xl">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={auditStoreInput}
                  onChange={(e) => setAuditStoreInput(e.target.value)}
                  placeholder="Enter your store name (e.g. Cake Connection, Vadodara)"
                  className="flex-1 px-4 py-2.5 text-sm bg-transparent outline-none text-[#19332C] placeholder:text-[#19332C]/45"
                />
                <button
                  type="button"
                  onClick={() => setAuditPreviewScore(auditStoreInput.trim() ? 78 : 72)}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#19332C] font-bold text-sm transition whitespace-nowrap cursor-pointer"
                >
                  Check Google Score Free
                </button>
              </div>
              {auditPreviewScore !== null && (
                <div className="mt-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-950">
                    Sample RankPilot Preview for <strong>{auditStoreInput || 'Your Store'}</strong>:{' '}
                    <span className="font-mono-num font-bold text-emerald-700">{auditPreviewScore}/100</span>
                  </span>
                  <Link href="/rankpilot" className="font-bold text-emerald-800 underline">
                    Run Full GBP Audit →
                  </Link>
                </div>
              )}
            </div>

            {/* Feature #3 & #21: Dual-Audience Hero Split + Watch 30s Demo */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/signup"
                className="px-6 py-3.5 rounded-xl bg-[#19332C] hover:bg-[#11241F] text-[#F4F0E7] font-bold text-sm sm:text-base shadow-md inline-flex items-center gap-2 transition"
              >
                <span>I&apos;m a Business Owner — Start Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#hub"
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-stone-50 border border-[#19332C]/20 text-[#19332C] font-bold text-sm inline-flex items-center gap-2 transition"
              >
                <span>See Customer Experience</span>
              </a>
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="px-4 py-3.5 rounded-xl text-[#19332C] hover:bg-[#19332C]/5 font-bold text-sm inline-flex items-center gap-2 transition cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-amber-400 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-[#19332C] text-[#19332C] ml-0.5" />
                </span>
                <span>Watch 30s Demo</span>
              </button>
            </div>
          </div>

          {/* Feature #23: Interactive Category Card / Theme Switcher */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#19332C]/15 shadow-xl">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#19332C]/60">
                  Live Loyalty Card Preview
                </span>
                <div className="flex flex-wrap gap-1">
                  {(Object.keys(CATEGORY_CARDS) as CategoryKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedCategory(key)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                        selectedCategory === key
                          ? 'bg-[#19332C] text-white'
                          : 'bg-[#F4F0E7] text-[#19332C]/75 hover:bg-[#19332C]/10'
                      }`}
                    >
                      {CATEGORY_CARDS[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`rounded-2xl p-5 text-white bg-gradient-to-br ${activeCard.accent} shadow-lg`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-bold mb-2">
                      {activeCard.badge}
                    </span>
                    <h3 className="font-display text-xl font-bold">{activeCard.storeName}</h3>
                    <p className="text-xs text-white/80 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {activeCard.location}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
                    <QrCode className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="mt-5 bg-black/20 rounded-xl p-3.5">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-white/90">Digital Stamp Progress</span>
                    <span className="font-mono-num font-bold">
                      {activeCard.stamps}/{activeCard.totalStamps} Stamps
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {Array.from({ length: activeCard.totalStamps }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                          idx < activeCard.stamps
                            ? 'bg-amber-400 text-[#19332C]'
                            : 'bg-white/15 text-white/50 border border-dashed border-white/30'
                        }`}
                      >
                        {idx < activeCard.stamps ? '★' : idx + 1}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs pt-3 border-t border-white/15">
                  <span className="font-semibold text-amber-200">🎁 {activeCard.offer}</span>
                  <span className="font-mono-num text-white/80">No App Needed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature #28: Trust & Compliance Strip + Feature #20: 3-Step Visual Action Strip */}
      <section className="bg-white border-b border-[#19332C]/10 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-bold text-[#19332C]/80">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" /> Zero App Download
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Official Google OAuth
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-600" /> AES-256 Encrypted Tokens
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-600" /> 2-Minute Counter Setup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-emerald-600" /> Made for India GST
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4 pt-2">
            {[
              {
                step: '01',
                title: '1. Scan',
                desc: 'Customer scans your Acrylic Counter QR standee after billing — zero app install.',
                icon: QrCode,
              },
              {
                step: '02',
                title: '2. Tap',
                desc: '1-tap WhatsApp check-in credits their digital stamp & opens 10-sec AI review assistant.',
                icon: MessageSquare,
              },
              {
                step: '03',
                title: '3. Repeat & Review',
                desc: 'Customer returns to unlock rewards while Google Maps rankings & 5-star reviews compound.',
                icon: Repeat,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F4F0E7]/70 border border-[#19332C]/12 p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#19332C] text-amber-300 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono-num text-[11px] font-bold text-emerald-800">STEP {item.step}</div>
                  <h3 className="font-display text-lg font-bold text-[#19332C]">{item.title}</h3>
                  <p className="text-sm text-[#19332C]/75 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature #4: Outcome-Driven Pain-Point Cards + Feature #13: 3 Clear Engines + Feature #25: Crisp 1px Grid */}
      <section id="engines" className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-emerald-800">
            Built Around Real Store Outcomes
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-2 text-[#19332C]">
            One Platform. <span className="font-editorial italic font-semibold">Three Growth Engines.</span>
          </h2>
          <p className="text-[#19332C]/75 mt-3 text-base">
            Alag-alag 8 tools kharidne ki zaroorat nahi — har engine seedhe aapke daily footfall aur repeat revenue ko
            badhata hai.
          </p>
        </div>

        {/* Outcome Cards (#4) */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {[
            {
              title: 'Fill Quieter Weekdays',
              desc: 'Tuesday–Thursday slow hours me automated WhatsApp VIP offers bhejkar regulars ko wapas bulayein.',
              metric: '+34% Weekday Footfall',
            },
            {
              title: 'Turn Walk-ins into Regulars',
              desc: 'Paper punch cards jo kho jaate hain unhe hata kar WhatsApp Digital Stamp Card chalayein.',
              metric: '3.2x Repeat Visits',
            },
            {
              title: 'Rank #1 on Google Maps',
              desc: 'Keyword-rich authentic customer reviews aur 60-sec AI owner replies se local 3-pack jeetein.',
              metric: '100% Reply Rate',
            },
          ].map((card) => (
            <div key={card.title} className="bg-white rounded-2xl p-6 border border-[#19332C]/15 shadow-2xs">
              <span className="inline-block font-mono-num text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-900 mb-3">
                {card.metric}
              </span>
              <h3 className="font-display text-xl font-bold text-[#19332C]">{card.title}</h3>
              <p className="text-sm text-[#19332C]/75 mt-2 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* 3 Engines Grouping (#13) */}
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              num: 'ENGINE 01',
              title: 'Retention & Smart POS',
              icon: Gift,
              color: 'bg-amber-100 text-amber-900',
              services: [
                'WhatsApp Digital Loyalty & Stamps',
                'Smart POS & WhatsApp GST Invoices',
                'VIP WhatsApp Group Booster',
              ],
            },
            {
              num: 'ENGINE 02',
              title: 'Reputation & Maps SEO',
              icon: Star,
              color: 'bg-emerald-100 text-emerald-900',
              services: [
                'Smart AI Google Review Funnel',
                '1-Click AI Owner AutoReply',
                'RankPilot AI™ GBP Optimization',
              ],
            },
            {
              num: 'ENGINE 03',
              title: 'Smart Identity & QR',
              icon: QrCode,
              color: 'bg-cyan-100 text-cyan-900',
              services: [
                'Smart Digital Business Card',
                'Dynamic QR Studio & Acrylic Standees',
                'Live Counter Waitlist Queue',
              ],
            },
          ].map((engine) => (
            <div
              key={engine.num}
              className="bg-white rounded-3xl p-6 border border-[#19332C]/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-num text-xs font-bold text-[#19332C]/60">{engine.num}</span>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${engine.color}`}>
                    <engine.icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#19332C] mb-4">{engine.title}</h3>
                <ul className="space-y-2.5">
                  {engine.services.map((srv) => (
                    <li key={srv} className="flex items-center gap-2.5 text-sm font-medium text-[#19332C]/85">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/signup"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-950"
              >
                Explore {engine.title} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Feature #15: 4-Tab Interactive Hub + #6 Real Screens + #16 English/Hinglish Toggle + #22 Live Review Simulator */}
      <section id="hub" className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-y border-[#19332C]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-emerald-800">
                The Real Screens You&apos;ll Use
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#19332C] mt-1">
                Explore Your Growth Hub
              </h2>
            </div>

            {/* Feature #16: Live English / Hinglish Toggle */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4F0E7] border border-[#19332C]/15 self-start">
              <button
                type="button"
                onClick={() => setLang('hinglish')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  lang === 'hinglish' ? 'bg-[#19332C] text-white' : 'text-[#19332C]/75'
                }`}
              >
                Hinglish
              </button>
              <button
                type="button"
                onClick={() => setLang('english')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  lang === 'english' ? 'bg-[#19332C] text-white' : 'text-[#19332C]/75'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* 4 Interactive Tabs (#15) */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'loyalty', label: '1. Loyalty & Stamps', icon: Gift },
              { id: 'reviews', label: '2. Live Review Simulator', icon: Star },
              { id: 'autoreply', label: '3. 1-Click AI AutoReply', icon: Bot },
              { id: 'pos', label: '4. Smart POS & GST Bill', icon: CreditCard },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveHubTab(tab.id as HubTabKey)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer ${
                  activeHubTab === tab.id
                    ? 'bg-[#19332C] text-white shadow-sm'
                    : 'bg-[#F4F0E7] text-[#19332C]/80 hover:bg-[#19332C]/10'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Area */}
          <div className="rounded-3xl bg-[#F4F0E7]/65 border border-[#19332C]/15 p-6 sm:p-8">
            {activeHubTab === 'loyalty' && (
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-bold">WhatsApp Loyalty Queue — Live Counter View</h3>
                  <p className="text-sm text-[#19332C]/80 leading-relaxed">
                    {lang === 'hinglish'
                      ? 'Customer jaise hi counter QR scan karke WhatsApp par message bhejta hai, aapke dashboard ki Live Queue me turant dikh jaata hai. Staff 1 click me Stamp approve kar sakta hai.'
                      : 'As soon as a customer scans your counter QR and sends the pre-filled WhatsApp message, they appear in your Live Queue for instant 1-click stamp approval.'}
                  </p>
                  <div className="grid grid-cols-2 gap-3 font-mono-num">
                    <div className="bg-white p-3.5 rounded-xl border border-[#19332C]/10">
                      <div className="text-xs text-[#19332C]/60">Active VIP Members</div>
                      <div className="text-2xl font-bold text-[#19332C] mt-1">1,284</div>
                    </div>
                    <div className="bg-white p-3.5 rounded-xl border border-[#19332C]/10">
                      <div className="text-xs text-[#19332C]/60">Rewards Redeemed</div>
                      <div className="text-2xl font-bold text-emerald-700 mt-1">319</div>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#19332C]/15 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-bold text-sm">Live Counter Queue (3 Waiting)</span>
                    <span className="text-[11px] font-mono-num px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      Baileys Connected
                    </span>
                  </div>
                  {[
                    { name: 'Priya Sharma', phone: '+91 98250 •••12', stamps: '8/10 Stamps' },
                    { name: 'Rohan Patel', phone: '+91 97123 •••45', stamps: '3/10 Stamps' },
                    { name: 'Neha Desai', phone: '+91 99091 •••88', stamps: '10/10 🎉 Reward Ready' },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F4F0E7]/60 text-xs sm:text-sm"
                    >
                      <div>
                        <div className="font-bold text-[#19332C]">{row.name}</div>
                        <div className="text-xs text-[#19332C]/60 font-mono-num">
                          {row.phone} · {row.stamps}
                        </div>
                      </div>
                      <span className="px-3 py-1.5 rounded-lg bg-[#19332C] text-white font-bold text-xs">
                        +1 Stamp
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeHubTab === 'reviews' && (
              /* Feature #22: Live Embedded Hinglish Review Simulator */
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-bold">
                    Interactive AI Review Simulator ({lang === 'hinglish' ? 'Hinglish' : 'English'})
                  </h3>
                  <p className="text-sm text-[#19332C]/80">
                    Click karke khud try karein — customer ko sirf emoji aur tags tap karne hote hain, AI authentic
                    review draft tayyar kar deta hai:
                  </p>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#19332C]/60 mb-2">
                      1. Aaj ka visit kaisa laga?
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {EMOJI_RATINGS.map((item) => (
                        <button
                          key={item.score}
                          type="button"
                          onClick={() => setSimRating(item.score)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            simRating === item.score
                              ? 'bg-[#19332C] text-white border-[#19332C]'
                              : 'bg-white text-[#19332C] border-[#19332C]/15'
                          }`}
                        >
                          {item.emoji} {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#19332C]/60 mb-2">
                      2. Kya sabse accha laga?
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {REVIEW_CHIPS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => toggleSimTag(chip)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                            simTags.includes(chip)
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-white text-[#19332C]/80 border-[#19332C]/15'
                          }`}
                        >
                          {simTags.includes(chip) ? '✓ ' : '+ '}
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-[#19332C]/15 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800 inline-flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> AI Generated Review Draft
                    </span>
                    <span className="font-mono-num text-xs font-bold text-amber-600">{'★'.repeat(simRating)}</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#19332C] leading-relaxed bg-[#F4F0E7]/60 p-4 rounded-xl border border-[#19332C]/10">
                    &ldquo;{generatedReviewDraft}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#19332C]/65">
                    <span>Zero robotic templates · Category-grounded</span>
                    <span className="font-bold text-[#19332C]">Copy & Post to Google →</span>
                  </div>
                </div>
              </div>
            )}

            {activeHubTab === 'autoreply' && (
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold">1-Click AI Owner AutoReply (60s Safe Queue)</h3>
                  <p className="text-sm text-[#19332C]/80 leading-relaxed">
                    Google Maps par aane wale har naye review par CustomerPilot customer ka naam, rating, aur feedback
                    padhkar personalized reply draft karta hai aur 60-second safe delay ke baad publish karta hai.
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="px-3 py-1.5 rounded-lg bg-white border border-[#19332C]/15">
                      ✓ Zero generic &ldquo;Thanks for feedback&rdquo;
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-white border border-[#19332C]/15">
                      ✓ Star-only empty comment guard
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#19332C]/15 space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#F4F0E7]/70 border border-[#19332C]/10">
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span>Mayurvan Gosai · ★★★★★</span>
                      <span className="text-emerald-700">Replied in 60s</span>
                    </div>
                    <p className="text-xs text-[#19332C]/80">
                      &ldquo;Ordered chocolate truffle cake for anniversary — super fresh and eggless!&rdquo;
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="text-[11px] font-bold text-emerald-900 mb-1">Owner AI Reply (Published):</div>
                    <p className="text-xs text-emerald-950">
                      {lang === 'hinglish'
                        ? '"Thank you so much Mayurvan ji! Anniversary ke liye hamara 100% eggless chocolate truffle cake pasand aaya yeh jaankar bahut khushi hui. Phir zaroor padhariye!"'
                        : '"Thank you so much Mayurvan! We are thrilled you loved our fresh 100% eggless chocolate truffle cake for your anniversary. Looking forward to serving you again!"'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeHubTab === 'pos' && (
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold">Smart POS + WhatsApp GST Invoices</h3>
                  <p className="text-sm text-[#19332C]/80 leading-relaxed">
                    Thermal printer aur PDF GST Invoice dono ek click me — aur bill bante hi customer ke WhatsApp par
                    invoice PDF + Loyalty Points automatically deliver ho jaate hain.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-[#19332C]/15 font-mono-num text-xs space-y-2 shadow-sm">
                  <div className="text-center border-b border-dashed border-slate-300 pb-2">
                    <div className="font-bold text-sm">CAKE CONNECTION</div>
                    <div className="text-slate-500">Alkapuri, Vadodara · GSTIN Verified</div>
                  </div>
                  <div className="flex justify-between">
                    <span>1x Dutch Truffle 500gm</span>
                    <span>₹550.00</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>CGST (2.5%) + SGST (2.5%)</span>
                    <span>₹27.50</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm border-t border-dashed border-slate-300 pt-2">
                    <span>TOTAL PAID (UPI)</span>
                    <span>₹577.50</span>
                  </div>
                  <div className="text-center text-emerald-700 font-bold pt-1">
                    ✓ Sent to Customer WhatsApp + +1 Stamp Added
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature #8: "24 Hours with CustomerPilot" + Feature #9: Interactive WhatsApp Chat Switcher */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="font-mono-num text-xs font-bold uppercase tracking-widest text-emerald-800">
                Autopilot Daily Loop
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#19332C] mt-1">
                24 Hours With CustomerPilot
              </h2>
            </div>

            <div className="space-y-4 border-l-2 border-[#19332C]/20 pl-5">
              {[
                { time: '10:15 AM', title: 'First Walk-In Scans Counter QR', desc: 'Zero app download — WhatsApp opens in 2 seconds.' },
                { time: '10:16 AM', title: 'Digital Stamp + VIP Pass Issued', desc: 'Customer sees live stamp card (e.g. 1/10) on WhatsApp.' },
                { time: '02:30 PM', title: '10-Sec AI Google Review Posted', desc: 'Happy buyer posts keyword-rich 5-star review on Google Maps.' },
                { time: '02:31 PM', title: '60-Second Personalized Owner Reply', desc: 'AI publishes context-aware thank-you reply automatically.' },
                { time: '09:30 PM', title: 'Nightly Owner Summary', desc: 'New regulars, stamps issued, and reviews synced in one view.' },
              ].map((step) => (
                <div key={step.time} className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-emerald-700 ring-4 ring-[#F4F0E7]" />
                  <div className="font-mono-num text-xs font-bold text-emerald-800">{step.time}</div>
                  <div className="font-display font-bold text-base text-[#19332C]">{step.title}</div>
                  <div className="text-sm text-[#19332C]/75">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature #9: Interactive WhatsApp Chat Switcher */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-5 sm:p-6 border border-[#19332C]/15 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#19332C]/60">
                Real WhatsApp Flow Switcher
              </span>
              <div className="flex gap-1.5">
                {(
                  [
                    { id: 'cake', label: '🍰 Bakery' },
                    { id: 'salon', label: '💇 Salon' },
                    { id: 'restaurant', label: '🍽️ Kitchen' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveChat(c.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      activeChat === c.id ? 'bg-[#19332C] text-white' : 'bg-[#F4F0E7] text-[#19332C]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#19332C]/15">
              <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm">{WHATSAPP_CHATS[activeChat].title}</div>
                  <div className="text-[11px] text-emerald-100">{WHATSAPP_CHATS[activeChat].subtitle}</div>
                </div>
                <span className="text-[10px] font-mono-num bg-white/20 px-2 py-0.5 rounded">WhatsApp</span>
              </div>
              <div className="bg-[#ECE5DD] p-4 space-y-3 min-h-[240px]">
                {WHATSAPP_CHATS[activeChat].messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm shadow-2xs ${
                      m.sender === 'user'
                        ? 'ml-auto bg-[#DCF8C6] text-slate-900'
                        : 'mr-auto bg-white text-slate-900'
                    }`}
                  >
                    <p>{m.text}</p>
                    <div className="text-[10px] text-slate-500 text-right mt-1 font-mono-num">{m.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature #17: Normal QR vs Smart AI QR + Feature #12: ROI Loss Calculator + Feature #11: Cost Comparison */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#19332C] text-[#F4F0E7]">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Before vs After (#17) */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/5 border border-white/15 p-6">
              <span className="font-mono-num text-xs text-rose-300 font-bold uppercase">Old Way</span>
              <h3 className="font-display text-2xl font-bold mt-1 mb-4">Normal Static Google QR / Paper Card</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>✗ Customer opens blank Google box &ldquo;kya likhun?&rdquo; aur close kar deta hai</li>
                <li>✗ Paper punch cards wallet me kho jaate hain</li>
                <li>✗ Zero customer phone number ya WhatsApp database banta hai</li>
                <li>✗ Negative feedback seedha public Google Maps par chala jaata hai</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-emerald-900/50 border border-amber-400/50 p-6">
              <span className="font-mono-num text-xs text-amber-300 font-bold uppercase">CustomerPilot Way</span>
              <h3 className="font-display text-2xl font-bold mt-1 mb-4">Smart AI Review + WhatsApp Loyalty QR</h3>
              <ul className="space-y-2.5 text-sm text-white/95">
                <li>✓ 10-second AI draft assistant — customer bas tap karke post karta hai</li>
                <li>✓ Lifetime WhatsApp Stamp Card — zero paper, zero app download</li>
                <li>✓ Har walk-in ka verified WhatsApp number & visit history save</li>
                <li>✓ 60-second automated owner reply + GST Bill on WhatsApp</li>
              </ul>
            </div>
          </div>

          {/* Interactive Customer & Revenue Loss Calculator (#12) */}
          <div className="rounded-3xl bg-white text-[#19332C] p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono-num text-xs font-bold uppercase text-emerald-800">
                Revenue Recovery Calculator
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                How Much Repeat Revenue Is Your Counter Missing?
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-1">
                    <span>Daily Walk-in Customers</span>
                    <span className="font-mono-num text-emerald-800">{dailyWalkins} / day</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={200}
                    step={5}
                    value={dailyWalkins}
                    onChange={(e) => setDailyWalkins(Number(e.target.value))}
                    className="w-full accent-[#19332C]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm font-bold mb-1">
                    <span>Average Bill Value (₹)</span>
                    <span className="font-mono-num text-emerald-800">₹{avgBill}</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={3000}
                    step={50}
                    value={avgBill}
                    onChange={(e) => setAvgBill(Number(e.target.value))}
                    className="w-full accent-[#19332C]"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 rounded-2xl bg-[#F4F0E7] p-6 border border-[#19332C]/15 text-center space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#19332C]/65">
                Estimated Extra Monthly Revenue
              </div>
              <div className="font-mono-num text-4xl sm:text-5xl font-extrabold text-emerald-800">
                ₹{monthlyRecoverableRevenue.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-[#19332C]/75">
                From ~<span className="font-mono-num font-bold">{recoverableCustomers}</span> repeat visits/month
                recovered via WhatsApp stamps & reminders.
              </p>
              <Link
                href="/signup"
                className="mt-3 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#19332C] text-white text-xs font-bold"
              >
                Stop Losing Repeat Customers <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Cost Comparison Table (#11) */}
          <div className="overflow-x-auto rounded-2xl border border-white/15 bg-white/5 p-5">
            <h3 className="font-display text-xl font-bold mb-4">CustomerPilot vs Manual Staff vs Separate Tools</h3>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/15 text-amber-300 font-mono-num text-xs">
                <tr>
                  <th className="py-2.5 pr-4">Capability</th>
                  <th className="py-2.5 px-4">Manual / Paper</th>
                  <th className="py-2.5 px-4">3–4 Separate Tools</th>
                  <th className="py-2.5 pl-4">CustomerPilot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                <tr>
                  <td className="py-3 pr-4 font-semibold">Monthly Cost</td>
                  <td className="py-3 px-4 text-white/70">₹12,000+ (Staff time)</td>
                  <td className="py-3 px-4 text-white/70">₹6,500+/mo combined</td>
                  <td className="py-3 pl-4 font-bold text-emerald-300">Starts ₹447/mo (Annual)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">WhatsApp Stamp + GST Bill</td>
                  <td className="py-3 px-4 text-white/70">Paper only</td>
                  <td className="py-3 px-4 text-white/70">Disconnected apps</td>
                  <td className="py-3 pl-4 font-bold text-emerald-300">100% Unified</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">AI Google Review & 60s Reply</td>
                  <td className="py-3 px-4 text-white/70">Rarely done</td>
                  <td className="py-3 px-4 text-white/70">Extra ₹2,500/mo</td>
                  <td className="py-3 pl-4 font-bold text-emerald-300">Built-in Autopilot</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Feature #26: Industry Solutions Cards + Feature #29: Interactive Case-Study Switcher */}
      <section id="industries" className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-14">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#19332C] text-center mb-8">
            Tailored for Every Local Business
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: 'Bakeries & Dessert', href: '/bakery-loyalty', tag: 'Cake & Pastry' },
              { name: 'Cafes & QSRs', href: '/cafe-loyalty', tag: 'Coffee & Snacks' },
              { name: 'Restaurants', href: '/restaurant-loyalty', tag: 'Dine-In & Takeaway' },
              { name: 'Salons & Spas', href: '/salon-loyalty', tag: 'Grooming & Beauty' },
              { name: 'Retail & Nutrition', href: '/signup', tag: 'Supplements & Shops' },
            ].map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="bg-white rounded-2xl p-5 border border-[#19332C]/15 hover:border-emerald-700 transition group"
              >
                <div className="text-[11px] font-mono-num font-bold text-emerald-800">{ind.tag}</div>
                <div className="font-display text-lg font-bold text-[#19332C] mt-1 group-hover:text-emerald-800">
                  {ind.name}
                </div>
                <div className="text-xs font-bold text-[#19332C]/60 mt-3">Explore Solution →</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive Case-Study Switcher (#29) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#19332C]/15 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-num text-xs font-bold uppercase text-emerald-800">Real Merchant Results</span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#19332C]">
                Verified Local Store Stories
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(CASE_STUDIES) as CaseStudyKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveCaseStudy(key)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeCaseStudy === key
                      ? 'bg-[#19332C] text-white'
                      : 'bg-[#F4F0E7] text-[#19332C] hover:bg-[#19332C]/10'
                  }`}
                >
                  {CASE_STUDIES[key].name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-mono-num font-bold text-emerald-800">
                {currentCase.category} · {currentCase.city}
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#19332C]">{currentCase.headline}</h4>
              <p className="font-editorial italic text-base text-[#19332C]/80">&ldquo;{currentCase.quote}&rdquo;</p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              {currentCase.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl bg-[#F4F0E7] p-4 border border-[#19332C]/10 text-center">
                  <div className="font-mono-num text-xl sm:text-2xl font-extrabold text-emerald-800">{m.value}</div>
                  <div className="text-[11px] font-semibold text-[#19332C]/75 mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature #18: Multi-Duration Discount Pricing Toggle + Feature #27: Feature Comparison Matrix */}
      <section id="pricing" className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-y border-[#19332C]/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#19332C]">
              Simple, Transparent Pricing
            </h2>
            <p className="text-sm text-[#19332C]/75 mt-2">Start with a 3-Day Free Trial. Cancel anytime.</p>

            <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-[#F4F0E7] border border-[#19332C]/15 mt-5">
              {(
                [
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'quarterly', label: 'Quarterly (-33%)' },
                  { id: 'annual', label: 'Annual (Save 44%)' },
                ] as const
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBillingCycle(b.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    billingCycle === b.id ? 'bg-[#19332C] text-white' : 'text-[#19332C]/75'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                name: 'Starter',
                price: starterPrice,
                desc: 'Digital Loyalty Stamps + Counter QR Standee',
                features: ['WhatsApp Digital Stamp Card', 'Live Counter Queue', 'Dynamic QR Studio'],
                popular: false,
              },
              {
                name: 'Growth',
                price: growthPrice,
                desc: 'Loyalty + AI Google Reviews + 1-Click AutoReply',
                features: ['Everything in Starter', 'Smart AI Review Funnel', '60s AI Owner AutoReply'],
                popular: false,
              },
              {
                name: 'CustomerPilot Complete',
                price: completePrice,
                desc: 'All 8 Engines + Free Digital Business Card + Smart POS',
                features: [
                  'All Loyalty, AI Review & AutoReply',
                  'Smart POS + WhatsApp GST Bills',
                  'RankPilot AI™ + VIP Group Booster',
                ],
                popular: true,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-6 border flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-[#19332C] text-[#F4F0E7] border-[#19332C] shadow-xl'
                    : 'bg-[#F4F0E7]/60 text-[#19332C] border-[#19332C]/15'
                }`}
              >
                <div>
                  {plan.popular && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-[#19332C] text-[10px] font-extrabold uppercase mb-3">
                      Most Popular · All-in-One
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                  <div className="font-mono-num text-3xl font-extrabold mt-2">
                    ₹{plan.price}
                    <span className="text-xs font-normal opacity-75"> / month</span>
                  </div>
                  <p className="text-xs opacity-80 mt-2">{plan.desc}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className={`w-4 h-4 ${plan.popular ? 'text-amber-300' : 'text-emerald-700'}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/signup"
                  className={`mt-6 py-3 rounded-xl text-center font-bold text-sm transition ${
                    plan.popular
                      ? 'bg-amber-400 text-[#19332C] hover:bg-amber-300'
                      : 'bg-[#19332C] text-white hover:bg-[#11241F]'
                  }`}
                >
                  Start 3-Day Free Trial
                </Link>
              </div>
            ))}
          </div>

          {/* Feature Comparison Matrix (#27) */}
          <div className="overflow-x-auto rounded-2xl border border-[#19332C]/15 bg-[#F4F0E7]/40 p-5">
            <h3 className="font-display text-lg font-bold mb-3">Full Plan Feature Matrix</h3>
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#19332C]/15 font-mono-num text-xs text-[#19332C]/70">
                <tr>
                  <th className="py-2 pr-4">Feature</th>
                  <th className="py-2 px-3">Starter</th>
                  <th className="py-2 px-3">Growth</th>
                  <th className="py-2 px-3">Complete</th>
                  <th className="py-2 pl-3">Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#19332C]/10">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">WhatsApp Stamp Cards & Queue</td>
                  <td className="py-2.5 px-3">✓</td>
                  <td className="py-2.5 px-3">✓</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-800">✓</td>
                  <td className="py-2.5 pl-3">Multi-Store</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Smart AI Google Reviews + AutoReply</td>
                  <td className="py-2.5 px-3">—</td>
                  <td className="py-2.5 px-3">✓</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-800">✓</td>
                  <td className="py-2.5 pl-3">Unlimited</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold">Smart POS + WhatsApp GST Billing</td>
                  <td className="py-2.5 px-3">—</td>
                  <td className="py-2.5 px-3">Add-on</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-800">Included</td>
                  <td className="py-2.5 pl-3">Included</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Feature #24: Bottom Google Maps #1 Ranking SEO Block */}
      <section id="seo-maps" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-white border border-[#19332C]/15 p-6 sm:p-10 space-y-6">
          <div>
            <span className="font-mono-num text-xs font-bold uppercase text-emerald-800">Local SEO Authority</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#19332C] mt-1">
              How CustomerPilot Powers Your Google Maps #1 Ranking
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-[#19332C]/80 leading-relaxed">
            <div>
              <h3 className="font-bold text-[#19332C] mb-1.5">Google Maps 3-Pack Prominence</h3>
              <p>
                Consistent weekly 5-star reviews with real product and neighborhood keywords signal high prominence to
                Google&apos;s local search algorithm.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#19332C] mb-1.5">Keyword-Rich vs 1-Word Reviews</h3>
              <p>
                Generic &ldquo;Good&rdquo; reviews don&apos;t help ranking. CustomerPilot&apos;s category-grounded AI
                helps customers describe real items they bought in natural English or Hinglish.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#19332C] mb-1.5">100% Authentic & Penalty-Safe</h3>
              <p>
                Zero fake bots or review gating. Real walk-in customers post directly from their own Google account,
                backed by 60-second delayed owner responses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#19332C] text-[#F4F0E7]/80 py-10 px-4 sm:px-6 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-semibold">
            CustomerPilot — Temp1 Hybrid Design Showcase (All 30 Features from Options 1–5)
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-white underline">
              Back to Original Homepage
            </Link>
            <Link href="/pricing" className="hover:text-white">
              Pricing
            </Link>
            <Link href="/signup" className="hover:text-white">
              Start Free Trial
            </Link>
          </div>
        </div>
      </footer>

      {/* Feature #21: 30s Counter Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F4F0E7] text-[#19332C] rounded-3xl max-w-lg w-full p-6 border border-[#19332C]/20 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">30-Second Counter Workflow Demo</h3>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#19332C]/10 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="bg-white p-3.5 rounded-xl border border-[#19332C]/10">
                <strong>0:00 – 0:05s:</strong> Customer scans Acrylic Counter QR standee after paying at counter.
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-[#19332C]/10">
                <strong>0:05 – 0:15s:</strong> WhatsApp opens with pre-filled check-in code → Digital Stamp credited.
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-[#19332C]/10">
                <strong>0:15 – 0:30s:</strong> Customer taps 2 review chips → AI drafts 5-star review → posted to Google Maps!
              </div>
            </div>
            <Link
              href="/signup"
              className="block w-full py-3 rounded-xl bg-[#19332C] text-white font-bold text-center text-sm"
            >
              Try It Live Free for 3 Days →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
