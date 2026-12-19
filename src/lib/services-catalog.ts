/**
 * Canonical Single Source of Truth for CustomerPilot's 12 Official Services
 * Option A (Low Entry INR Pricing) — Synchronized across /, /services, /all-services, /pricing & DB.
 */

export interface CanonicalService {
  num: string
  name: string
  priceLabel: string
  priceYearlyInr: number | null
  href: string
}

export const CANONICAL_12_SERVICES: CanonicalService[] = [
  { num: "01", name: "Smart Digital Business Card", priceLabel: "₹299 / 1 Year", priceYearlyInr: 299, href: "/smart-digital-business-card" },
  { num: "02", name: "Smart AI Google Review System", priceLabel: "₹999 / 1 Year", priceYearlyInr: 999, href: "/smart-ai-google-review" },
  { num: "03", name: "AutoReply to GoogleReviews", priceLabel: "₹999 / 1 Year", priceYearlyInr: 999, href: "/ai-google-review-autoreply" },
  { num: "04", name: "WhatsApp Digital Loyalty VIP CLUB", priceLabel: "₹1,999 / 1 Year", priceYearlyInr: 1999, href: "/whatsapp-digital-loyalty-card" },
  { num: "05", name: "Dynamic QR Generator", priceLabel: "₹399 / 1 Year (1 QR) · ₹199/mo Unlimited", priceYearlyInr: 399, href: "/dynamic-qr-studio" },
  { num: "06", name: "WhatsApp Group Booster with Customer Database", priceLabel: "₹999 / 1 Year", priceYearlyInr: 999, href: "/whatsapp-group-booster" },
  { num: "07", name: "Smart POS Billing with WA Invoice Pro", priceLabel: "₹1,499 / 1 Year", priceYearlyInr: 1499, href: "/whatsapp-pos-billing" },
  { num: "08", name: "Online Digital Menu (Live Catalogue)", priceLabel: "Included in Plans", priceYearlyInr: null, href: "/digital-qr-menu" },
  { num: "09", name: "24/7 AI WhatsApp ChatBot", priceLabel: "₹3,499 / 1 Year", priceYearlyInr: 3499, href: "/whatsapp-chatbot" },
  { num: "10", name: "GBP Launchpad", priceLabel: "₹999 (One-Time)", priceYearlyInr: 999, href: "/rankpilot" },
  { num: "11", name: "GBP Rank Accelerator", priceLabel: "₹9,999 / 3 Months", priceYearlyInr: 9999, href: "/google-business-profile-ranking" },
  { num: "12", name: "All Types of Website Building Services", priceLabel: "₹999 – ₹34,999", priceYearlyInr: 999, href: "/small-business-website-builder" },
]
