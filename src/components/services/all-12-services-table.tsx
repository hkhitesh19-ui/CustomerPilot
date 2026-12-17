"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Compass,
  CreditCard,
  Gift,
  Globe,
  MessageSquare,
  QrCode,
  Receipt,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  Wand2,
  XCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type ServiceGoal = "all" | "new_customers" | "repeat_customers" | "daily_tools"

interface MasterServiceRow {
  num: string
  goal: Exclude<ServiceGoal, "all">
  goalLabel: string
  name: string
  problem: string
  whatYouGet: string[]
  possibleResult: string
  price: string
  priceNote?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const MASTER_SERVICES: MasterServiceRow[] = [
  {
    num: "01",
    goal: "repeat_customers",
    goalLabel: "Repeat Customers",
    name: "Smart Digital Business Card",
    problem:
      "Paper visiting cards end up in the dustbin in 2 days. Every phone or address change wastes ₹2,000–₹3,000 on reprinting.",
    whatYouGet: [
      "Branded mobile card with your logo & photos",
      "1-Tap 'Save Contact' directly into customer's phonebook",
      "Direct Call, WhatsApp, Google Map & menu buttons",
    ],
    possibleResult: "Your shop number stays saved in customer phones forever with zero printing cost.",
    price: "₹299 / 1 Year",
    priceNote: "Less than ₹1/day",
    href: "/smart-digital-business-card",
    icon: CreditCard,
  },
  {
    num: "02",
    goal: "new_customers",
    goalLabel: "New Customers",
    name: "Smart AI Google Review System",
    problem:
      "Happy customers don't write Google reviews because they don't know what to type. One unhappy guest posts a 1-star review and drops your rating.",
    whatYouGet: [
      "Counter QR that writes a ready 5-star review in 5 seconds",
      "1-Tap Copy & Post to Google Maps",
      "Private feedback alert for unhappy (1–3 star) customers",
    ],
    possibleResult: "5x to 10x more 5-star Google reviews while protecting your public shop rating.",
    price: "₹999 / 1 Year",
    href: "/smart-ai-google-review",
    icon: Star,
  },
  {
    num: "03",
    goal: "new_customers",
    goalLabel: "New Customers",
    name: "AutoReply to GoogleReviews",
    problem:
      "No daily time to reply to every Google review. Unreplied reviews reduce buyer trust and pull down your Google Maps ranking.",
    whatYouGet: [
      "AI writes polite, local-SEO replies using your shop name & city",
      "Choice of Full Auto-Reply OR 1-Click Edit & Post",
      "Official Google Business Profile sync",
    ],
    possibleResult: "Save 10–15 hours/month and build instant trust with new Google searchers.",
    price: "₹999 / 1 Year",
    href: "/ai-google-review-autoreply",
    icon: MessageSquare,
  },
  {
    num: "04",
    goal: "repeat_customers",
    goalLabel: "Repeat Customers",
    name: "WhatsApp Digital Loyalty VIP CLUB",
    problem:
      "Walk-in buyers visit once and forget your shop. Paper punch cards get lost, and customers hate downloading new apps.",
    whatYouGet: [
      "Digital stamp card inside WhatsApp (zero app download)",
      "Automatic reward message on stamp milestones",
      "Auto win-back reminders for 30/60/90-day inactive buyers",
    ],
    possibleResult: "30% to 45% higher repeat visits from existing walk-in customers.",
    price: "₹1,999 / 1 Year",
    href: "/whatsapp-digital-loyalty-card",
    icon: Gift,
  },
  {
    num: "05",
    goal: "daily_tools",
    goalLabel: "Daily Shop Tools",
    name: "Dynamic QR Generator",
    problem:
      "Whenever your offer, menu, or WhatsApp group link changes, all printed counter QR standees become useless.",
    whatYouGet: [
      "One permanent counter QR code",
      "Change the destination link anytime in 5 seconds from your phone",
      "Daily & monthly scan count analytics",
    ],
    possibleResult: "Print once, use for lifetime — zero standee reprinting wastage.",
    price: "₹399 / 1 Year (1 QR)",
    priceNote: "Unlimited: ₹199 / month",
    href: "/dynamic-qr-studio",
    icon: QrCode,
  },
  {
    num: "06",
    goal: "repeat_customers",
    goalLabel: "Repeat Customers",
    name: "WhatsApp Group Booster with Customer Database",
    problem:
      "50–100 walk-ins pay and leave daily — you have zero phone numbers to message on slow days or festivals.",
    whatYouGet: [
      "5-second VIP QR form capturing Name + WhatsApp number",
      "Auto-redirects customer to your WhatsApp VIP Group",
      "Verified CRM list with 1-click WhatsApp chat & CSV export",
    ],
    possibleResult:
      "Build your own local customer list and get direct orders with zero Swiggy/Zomato commission.",
    price: "₹999 / 1 Year",
    href: "/whatsapp-group-booster",
    icon: Users,
  },
  {
    num: "07",
    goal: "daily_tools",
    goalLabel: "Daily Shop Tools",
    name: "Smart POS Billing with WA Invoice Pro",
    problem:
      "Old billing software is slow, thermal paper rolls waste thousands monthly, and customer numbers aren't saved at billing.",
    whatYouGet: [
      "Fast 3-tap billing with auto CGST/SGST/IGST",
      "Thermal print (58mm/80mm) + instant PDF bill on WhatsApp",
      "Automatic bill history & customer number capture",
    ],
    possibleResult:
      "Cut paper roll costs, look modern, and save every paying customer's number automatically.",
    price: "₹1,499 / 1 Year",
    href: "/whatsapp-pos-billing",
    icon: Receipt,
  },
  {
    num: "08",
    goal: "daily_tools",
    goalLabel: "Daily Shop Tools",
    name: "Online Digital Menu (Live Catalogue)",
    problem:
      "Printed menus tear or get outdated fast; rate changes require reprinting and customers wait long to place orders.",
    whatYouGet: [
      "Photo-rich mobile menu via QR scan",
      "Veg / Eggless / Bestseller tags & live price/stock toggle",
      "1-Tap WhatsApp order cart straight to your number",
    ],
    possibleResult: "Zero menu print cost and faster, mistake-free direct WhatsApp orders.",
    price: "Included in Plans",
    priceNote: "Bundled with Card, Loyalty & POS",
    href: "/digital-qr-menu",
    icon: Store,
  },
  {
    num: "09",
    goal: "repeat_customers",
    goalLabel: "Repeat Customers",
    name: "24/7 AI WhatsApp ChatBot",
    problem:
      "Late WhatsApp replies at night or rush hours ('Shop open?', 'Price?') push customers to buy from competitors.",
    whatYouGet: [
      "24/7 instant replies in English, Hindi & Hinglish",
      "Answers timings, address, menu & delivery rules accurately",
      "Immediate staff handover alert for bulk orders or complaints",
    ],
    possibleResult:
      "Zero missed enquiries day or night, with much less phone-reply burden on staff.",
    price: "₹3,499 / 1 Year",
    priceNote: "or ₹399/mo + ₹999 setup",
    href: "/whatsapp-chatbot",
    icon: Bot,
  },
  {
    num: "10",
    goal: "new_customers",
    goalLabel: "New Customers",
    name: "GBP Launchpad",
    problem:
      "New Google Maps listings get stuck in verification, have wrong categories, or get suspended due to setup errors.",
    whatYouGet: [
      "Complete Google Business Profile setup & verification help",
      "Right categories, services & local directory (NAP) alignment",
      "Safe review-speed protection for new listings",
    ],
    possibleResult: "A verified, suspension-safe Google Maps foundation ready to attract local searches.",
    price: "₹999 (One-Time)",
    href: "/rankpilot",
    icon: Compass,
  },
  {
    num: "11",
    goal: "new_customers",
    goalLabel: "New Customers",
    name: "GBP Rank Accelerator",
    problem:
      "For 'near me' searches, only the Top 3 shops on Google Maps get 70% of calls and walk-ins.",
    whatYouGet: [
      "Complete profile upgrade (categories, 20 products, 15 Q&As)",
      "Regular keyword-rich photo reviews + AI AutoReply included",
      "Geo-grid rank tracking & competitor cleanup",
    ],
    possibleResult:
      "Higher chance of locking Google Maps Top 3, driving 2x–4x more free calls & walk-ins.",
    price: "₹9,999 / 3 Months",
    href: "/google-business-profile-ranking",
    icon: TrendingUp,
  },
  {
    num: "12",
    goal: "daily_tools",
    goalLabel: "Daily Shop Tools",
    name: "All Types of Website Building Services",
    problem:
      "No website lowers online trust — and traditional agencies charge ₹40,000+ for static sites that don't bring WhatsApp orders.",
    whatYouGet: [
      "Mini business site, product catalogue, or full e-commerce store",
      "Mobile-fast layout with 1-tap WhatsApp order & Call triggers",
      "Custom domain + direct sync with CustomerPilot CRM",
    ],
    possibleResult:
      "A 24/7 online shop that turns Google & Instagram visitors into direct WhatsApp sales.",
    price: "₹999 – ₹29,999",
    priceNote: "Based on pages & features",
    href: "/small-business-website-builder",
    icon: Globe,
  },
]

const GOAL_TABS: { id: ServiceGoal; label: string }[] = [
  { id: "all", label: "All 12 Services" },
  { id: "new_customers", label: "Get New Customers (4)" },
  { id: "repeat_customers", label: "Repeat Customers (4)" },
  { id: "daily_tools", label: "Daily Shop Tools (4)" },
]

export function All12ServicesTable() {
  const [activeGoal, setActiveGoal] = useState<ServiceGoal>("all")

  const rows =
    activeGoal === "all"
      ? MASTER_SERVICES
      : MASTER_SERVICES.filter((s) => s.goal === activeGoal)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge
          variant="outline"
          className="text-xs font-bold border-emerald-200 bg-emerald-50 text-emerald-700 px-3.5 py-1"
        >
          <Sparkles className="w-3.5 h-3.5 mr-1.5 inline" />
          CustomerPilot — Increase Customers Automatically
        </Badge>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
          All 12 Services: Problem, Solution &amp; Result
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Simple, practical tools for Indian shops, bakeries, cafes, salons &amp; local businesses.
          See what problem each service solves, what you get, and the business result you can expect.
        </p>
      </div>

      {/* Bonus Free Tool Strip (00) */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-white border border-emerald-200 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                00 · Free Tool
              </span>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Free AI Google Review Generator
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Let walk-in customers generate a ready 5-star Google review in 5 seconds — 100% free, no signup needed.
            </p>
          </div>
        </div>
        <Link href="/free-ai-google-review-generator" className="shrink-0">
          <Button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl cursor-pointer">
            Try Free Tool (₹0) <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>
      </div>

      {/* Goal Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {GOAL_TABS.map((tab) => {
          const isActive = activeGoal === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveGoal(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer border ${
                isActive
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Desktop High-Impact Master Table */}
      <div className="hidden md:block rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                <th className="py-4 px-4 font-bold w-12">#</th>
                <th className="py-4 px-4 font-bold w-52">Service Name</th>
                <th className="py-4 px-4 font-bold w-64">Problem</th>
                <th className="py-4 px-4 font-bold w-72">What You Get</th>
                <th className="py-4 px-4 font-bold w-60">Possible Result</th>
                <th className="py-4 px-4 font-bold w-36">Price</th>
                <th className="py-4 px-4 font-bold w-32 text-right">Page Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {rows.map((svc) => {
                const Icon = svc.icon
                return (
                  <tr key={svc.num} className="hover:bg-slate-50/70 transition align-top">
                    <td className="py-5 px-4 font-black text-slate-400">{svc.num}</td>
                    <td className="py-5 px-4">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-extrabold text-slate-900 leading-snug">
                            {svc.name}
                          </div>
                          <span className="inline-block mt-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            {svc.goalLabel}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-4">
                      <div className="rounded-xl bg-rose-50/70 border border-rose-100 p-3 text-xs text-rose-950 leading-relaxed flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{svc.problem}</span>
                      </div>
                    </td>
                    <td className="py-5 px-4">
                      <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed list-none p-0 m-0">
                        {svc.whatYouGet.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-5 px-4">
                      <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/80 p-3 text-xs font-semibold text-emerald-950 leading-relaxed">
                        {svc.possibleResult}
                      </div>
                    </td>
                    <td className="py-5 px-4">
                      <div className="font-black text-slate-900 text-sm whitespace-nowrap">
                        {svc.price}
                      </div>
                      {svc.priceNote && (
                        <div className="text-[11px] text-slate-500 mt-1">{svc.priceNote}</div>
                      )}
                    </td>
                    <td className="py-5 px-4 text-right">
                      <Link href={svc.href}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-slate-300 hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs rounded-xl cursor-pointer whitespace-nowrap"
                        >
                          View Details <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Stacked Cards (100% Readable on WhatsApp & Phone Browsers) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {rows.map((svc) => {
          const Icon = svc.icon
          return (
            <div
              key={svc.num}
              className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3.5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-black text-slate-400">
                      SERVICE #{svc.num} · {svc.goalLabel}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {svc.name}
                    </h3>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-black text-slate-900">{svc.price}</div>
                  {svc.priceNote && (
                    <div className="text-[10px] text-slate-500">{svc.priceNote}</div>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-rose-50/70 border border-rose-100 p-3 text-xs text-rose-950 leading-relaxed">
                <span className="font-bold text-rose-700 block mb-1">Problem:</span>
                {svc.problem}
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-1.5">
                <span className="font-bold text-slate-800 text-xs block">What You Get:</span>
                <ul className="space-y-1 text-xs text-slate-700 list-none p-0 m-0">
                  {svc.whatYouGet.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3 text-xs text-emerald-950 leading-relaxed">
                <span className="font-bold text-emerald-800 block mb-0.5">Possible Result:</span>
                <span className="font-semibold">{svc.possibleResult}</span>
              </div>

              <Link href={svc.href} className="block">
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl py-2.5 cursor-pointer">
                  Open {svc.name} <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
              </Link>
            </div>
          )
        })}
      </div>

      {/* Bottom Conversion Strip */}
      <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h3 className="text-xl sm:text-2xl font-black">
            Not sure which service fits your shop best?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Start with a 3-Day Free Trial or message our team on WhatsApp for a quick 2-minute recommendation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link href="/signup">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl cursor-pointer">
              Start 3-Day Free Trial <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
          <a
            href="https://wa.me/919033304707?text=Hi%2C%20I%20saw%20the%2012%20CustomerPilot%20services%20and%20want%20help%20choosing%20the%20right%20plan%20for%20my%20shop."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              className="border-slate-600 bg-transparent hover:bg-slate-800 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Chat on WhatsApp (+91 90333 04707)
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
