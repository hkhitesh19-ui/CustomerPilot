import type { Metadata } from "next"
import { VsPage, VsPageConfig } from "@/components/vs-page"

export const metadata: Metadata = {
  title: "SmartReviewer AI Alternative India",
  description:
    "Compare CustomerPilot vs SmartReviewer AI. Get Google Review QR, 1-Click AutoReply, WhatsApp Loyalty & POS Billing from ₹549/6mo.",
  keywords: [
    "smartreviewer ai alternative",
    "customerpilot vs smartreviewer",
    "google review qr code generator india",
    "best alternative to smartreviewer ai",
    "ai google review software india"
  ],
  alternates: { canonical: "/vs/smartreviewer" },
  openGraph: {
    title: "CustomerPilot vs SmartReviewer AI — All-in-One Review + Loyalty Stack",
    description:
      "Why Indian bakeries, cafes, salons & retail shops choose CustomerPilot over standalone review tools like SmartReviewer AI.",
    url: "https://customerpilot.in/vs/smartreviewer",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }]
  }
}

const config: VsPageConfig = {
  competitor: "SmartReviewer AI",
  competitorShort: "SmartReviewer",
  headlineKeyword: "SmartReviewer AI Alternative",
  metaTitle: "SmartReviewer AI Alternative",
  metaDescription: "",
  canonicalSlug: "/vs/smartreviewer",
  heroHeadline: "Looking for a SmartReviewer AI Alternative? Get Google Review QR + WhatsApp Loyalty + AutoReply in One Stack.",
  heroSubtext:
    "SmartReviewer AI focuses mainly on review links. CustomerPilot gives Indian shops a complete growth engine: Free AI Review Generator, Counter QR Standees, 1-Click AI AutoReply, WhatsApp Digital Stamp Cards, and POS PDF Billing — starting at ₹549 / 6 months.",
  coreProblem:
    "Standalone Google review tools help you collect reviews, but they stop there — you still lose repeat walk-ins if you have no WhatsApp loyalty card, and you still spend hours replying to reviews manually. CustomerPilot combines Google Review QR automation, Gemini-powered 1-Click AutoReply, WhatsApp Digital Loyalty VIP Clubs, and Digital QR Menus in a single Indian SaaS.",
  pricingComparison: {
    competitorLabel: "Separate Review + Loyalty Tools",
    competitorCost: "₹6,000+",
    competitorPer: "₹16.5",
    cpCost: "₹799",
    cpPer: "₹2.2",
    savings: "₹5,201"
  },
  comparisonRows: [
    { feature: "Free AI Google Review Generator", competitor: "Limited / paid tiers", cp: "✅ 100% Free & Unlimited (/free-ai-google-review-generator)", winner: "cp" },
    { feature: "Counter Review QR Standee", competitor: "✅ Yes", cp: "✅ Dynamic QR Studio + Printable Standee", winner: "cp" },
    { feature: "1-Click AI Review AutoReply", competitor: "Basic / separate", cp: "✅ Included via Official Google OAuth", winner: "cp" },
    { feature: "WhatsApp Digital Stamp Card", competitor: null, cp: "✅ 100% App-Free WhatsApp Loyalty Included", winner: "cp" },
    { feature: "Bonus Stamps on 5-Star Review", competitor: null, cp: "✅ Auto-credit +2 Loyalty Stamps on Review", winner: "cp" },
    { feature: "Negative Review Protection", competitor: "Basic rating filter", cp: "✅ Smart Sentiment Router → Private Escalation", winner: "cp" },
    { feature: "WhatsApp AI ChatBot & Digital Menu", competitor: null, cp: "✅ Built-in Modules from ₹549 / 6mo", winner: "cp" },
    { feature: "POS WhatsApp PDF Billing", competitor: null, cp: "✅ GST-Ready PDF Invoices on WhatsApp", winner: "cp" },
    { feature: "Local Cities Supported", competitor: "Pan-India", cp: "✅ Vadodara, Surat, Ahmedabad, Mumbai, Pune, Delhi+", winner: "tie" },
  ],
  bestForCompetitor:
    "You only want a basic standalone review link tool and already pay separately for loyalty, POS billing, and WhatsApp automation.",
  bestForCP:
    "You run a bakery, cafe, restaurant, salon, or retail shop in India and want 5-star Google reviews, 1-click AI replies, and repeat walk-ins via WhatsApp loyalty in one affordable platform."
}

export default function SmartReviewerVsPage() {
  return <VsPage config={config} />
}
