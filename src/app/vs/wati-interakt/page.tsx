import type { Metadata } from "next"
import { VsPage, VsPageConfig } from "@/components/vs-page"

export const metadata: Metadata = {
  title: "Wati & Interakt Alternative India",
  description:
    "Compare CustomerPilot vs Wati & Interakt. Official WhatsApp AI ChatBot, Loyalty Stamps & Google Reviews from ₹549/6mo vs ₹999–₹2,999/mo.",
  keywords: [
    "cheap alternative to wati interakt india",
    "wati alternative for small business india",
    "interakt alternative india",
    "whatsapp chatbot price in india",
    "whatsapp business automation for local shop"
  ],
  alternates: { canonical: "/vs/wati-interakt" },
  openGraph: {
    title: "CustomerPilot vs Wati & Interakt — Built for Indian Retail Shops",
    description:
      "Save 90%+ vs Wati and Interakt while getting WhatsApp AI ChatBot, Digital Loyalty Cards, and Google Review Automation in one place.",
    url: "https://customerpilot.in/vs/wati-interakt",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }]
  }
}

const config: VsPageConfig = {
  competitor: "Wati & Interakt",
  competitorShort: "Wati/Interakt",
  headlineKeyword: "Wati & Interakt Alternative",
  metaTitle: "Wati & Interakt Alternative",
  metaDescription: "",
  canonicalSlug: "/vs/wati-interakt",
  heroHeadline: "Cheaper, Smarter Wati & Interakt Alternative for Indian Shops — WhatsApp AI ChatBot + Loyalty + Reviews.",
  heroSubtext:
    "Wati (₹2,999/mo) and Interakt (₹999/mo) are built for D2C e-commerce teams with complex flow builders. CustomerPilot is built for Indian shopkeepers — 10-minute setup, Gemini AI replies in Hinglish, plus Loyalty & Google Reviews from ₹549 / 6 months.",
  coreProblem:
    "Local bakeries, cafes, salons, and restaurants don't have developers to wire webhook flows in Wati or Interakt — and paying ₹12,000 to ₹36,000/year just for WhatsApp templates still leaves you without a loyalty stamp card, digital menu, or Google Review booster. CustomerPilot gives you ready-to-use WhatsApp AI ChatBot + Retention in 10 minutes.",
  pricingComparison: {
    competitorLabel: "Wati / Interakt Annual Plan",
    competitorCost: "₹11,988+",
    competitorPer: "₹33",
    cpCost: "₹799",
    cpPer: "₹2.2",
    savings: "₹11,189"
  },
  comparisonRows: [
    { feature: "Starting Price", competitor: "₹999/mo (Interakt) to ₹2,999/mo (Wati)", cp: "✅ ₹549 / 6 months (₹799 / 1 year)", winner: "cp" },
    { feature: "AI Replies in Hinglish", competitor: "Static keyword/button flows", cp: "✅ Gemini AI understands Hindi, English & Hinglish", winner: "cp" },
    { feature: "Setup Time (No Coding)", competitor: "2–4 hours template & webhook setup", cp: "✅ 10-minute self-setup for shop owners", winner: "cp" },
    { feature: "Official Meta WhatsApp API", competitor: "✅ Yes", cp: "✅ Yes (100% compliant, zero ban risk)", winner: "tie" },
    { feature: "Digital QR Menu + 1-Tap Order", competitor: null, cp: "✅ Built-in Contactless QR Menu", winner: "cp" },
    { feature: "WhatsApp Digital Loyalty Card", competitor: null, cp: "✅ Built-in Stamp Card + VIP Club", winner: "cp" },
    { feature: "Google Review Booster & AutoReply", competitor: null, cp: "✅ Built-in Google Maps Top 3 Stack", winner: "cp" },
    { feature: "POS WhatsApp PDF Billing", competitor: null, cp: "✅ Built-in GST PDF Invoice Sender", winner: "cp" },
  ],
  bestForCompetitor:
    "You run a large D2C online brand with a dedicated tech/CRM team needing Shopify/HubSpot enterprise broadcast pipelines.",
  bestForCP:
    "You run a local retail shop, bakery, restaurant, cafe, or salon in India and want a 24/7 WhatsApp AI ChatBot plus Loyalty and Google Reviews at 1/10th the cost."
}

export default function WatiInteraktVsPage() {
  return <VsPage config={config} />
}
