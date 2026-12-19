import type { Metadata } from "next"
import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"
import {
  QrCode,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Printer,
  RefreshCw,
  BarChart3,
  Globe,
  Ban,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Dynamic QR Code Generator India – Free | DynamicQRStudio",
  description:
    "Create dynamic QR codes free. Edit the link after printing, unlimited scans, no ads ever. Ready-to-print 600 DPI standees, GST invoice & WhatsApp support.",
  alternates: {
    canonical: "https://customerpilot.in/dynamic-qr-studio",
  },
  openGraph: {
    title: "Dynamic QR Code Generator India – Free | DynamicQRStudio",
    description:
      "Print once. Change forever. Never pay per scan, never see an ad. Start free with 5 dynamic QR codes.",
    url: "https://customerpilot.in/dynamic-qr-studio",
    type: "website",
  },
}

const PRICING_TIERS = [
  {
    tier: "Free",
    annual: "₹0",
    monthly: "₹0",
    qrs: "5",
    scans: "Unlimited (fair use)",
    analytics: "3 months",
    features: "No ads ever, logo, colours, edit anytime, codes never expire",
    cta: "Start Free",
    href: "/signup",
  },
  {
    tier: "Starter",
    annual: "₹999 (Launch ₹699)",
    monthly: "₹149",
    qrs: "25",
    scans: "Unlimited",
    analytics: "12 months",
    features: "Bulk CSV (100), CSV export, GST invoice, WhatsApp support",
    cta: "Choose Starter",
    href: "/signup?plan=qr_lite_yearly",
    highlight: true,
  },
  {
    tier: "Pro",
    annual: "₹2,999",
    monthly: "₹349",
    qrs: "100",
    scans: "Unlimited",
    analytics: "Unlimited",
    features: "1 custom domain, GA4/Meta pixels, API (5,000 req/mo), webhooks, 3 users",
    cta: "Choose Pro",
    href: "/pricing",
  },
  {
    tier: "Business",
    annual: "₹7,999",
    monthly: "₹899",
    qrs: "1,000",
    scans: "Unlimited",
    analytics: "Unlimited",
    features: "5 custom domains, white-label, API (25,000 req/mo), 10 users, priority support",
    cta: "Choose Business",
    href: "/pricing",
  },
  {
    tier: "Enterprise",
    annual: "Custom",
    monthly: "Custom",
    qrs: "Custom",
    scans: "Unlimited",
    analytics: "Unlimited",
    features: "SSO, SLA, invoice billing, dedicated onboarding",
    cta: "Contact Sales",
    href: "/pricing",
  },
]

const FAQS = [
  {
    q: "What is a dynamic QR code?",
    a: "A dynamic QR code points to a short redirect link, so you can change where it goes after printing without reprinting the standee, menu, or packaging.",
  },
  {
    q: "How much does DynamicQRStudio cost?",
    a: "It is free for 5 dynamic QR codes. Paid plans start at ₹999 per year (launch offer ₹699) for 25 codes, with GST invoice and UPI support.",
  },
  {
    q: "Are scans limited?",
    a: "No. Every plan, including Free, includes unlimited scans under fair use.",
  },
  {
    q: "What happens if I cancel or downgrade?",
    a: "Your printed codes keep working with no ads and no interstitials. Codes above the free limit become read-only (no edits) but never stop scanning.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes, custom redirect domains are supported starting from the Pro plan.",
  },
]

export default function DynamicQrStudioPublicPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "DynamicQRStudio by CustomerPilot",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://customerpilot.in/dynamic-qr-studio",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <BrandLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <Link href="#pricing" className="hover:text-slate-900">Pricing</Link>
            <Link href="#faq" className="hover:text-slate-900">FAQ</Link>
            <Link href="/pricing" className="hover:text-slate-900">All Plans</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-xs font-bold text-slate-700 hover:text-slate-900 px-3 py-2">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm flex items-center gap-1.5"
            >
              <span>Start Free (5 QRs)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero + AEO Direct Answer */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>India-First Dynamic QR Studio · GST Invoice &amp; UPI</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
          Free Dynamic QR Code Generator for Indian Businesses
        </h1>

        <p className="text-lg sm:text-xl font-semibold text-teal-700 max-w-2xl mx-auto">
          Print once. Change forever. Never pay per scan, never see an ad.
        </p>

        {/* AEO 40-60 word direct answer */}
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed bg-slate-50 border border-slate-200 rounded-2xl p-5">
          DynamicQRStudio lets restaurants, salons, bakeries, clinics, and retail shops create editable dynamic QR codes for menus, Google reviews, WhatsApp chats, and visiting cards. Update any destination link anytime after printing, download 600 DPI counter standees with custom logos or icons, and get unlimited scans with zero ads on every plan.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/signup"
            className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-md shadow-teal-600/20 inline-flex items-center gap-2"
          >
            <QrCode className="w-4 h-4" />
            <span>Create 5 Free Dynamic QRs</span>
          </Link>
          <Link
            href="/dashboard/DynamicQRStudio"
            className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm inline-flex items-center gap-2"
          >
            <span>Open Merchant Studio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Core Differentiators */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-2">
          <Ban className="w-6 h-6 text-teal-600" />
          <h2 className="font-bold text-base">Zero Ads. Never Expire.</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Even if you downgrade or cancel, your printed QR codes keep redirecting with zero ads and zero interstitials.
          </p>
        </div>
        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-2">
          <Printer className="w-6 h-6 text-teal-600" />
          <h2 className="font-bold text-base">600 DPI Standees &amp; Custom Icons</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Put any brand logo on top of the standee, embed any custom icon inside the QR, or print clean Only-QR stickers with or without logo.
          </p>
        </div>
        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-2">
          <RefreshCw className="w-6 h-6 text-teal-600" />
          <h2 className="font-bold text-base">Edit Link Anytime + Scan Analytics</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Switch from WhatsApp chat to PDF menu or Google Review link in 2 seconds without reprinting standees, plus real-time scan tracking.
          </p>
        </div>
      </section>

      {/* Plain HTML Pricing Table (Section 3 Source of Truth) */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Simple INR Pricing (No Hidden Per-Scan Fees)</h2>
          <p className="text-sm text-slate-600">
            GST invoice on all paid plans · UPI &amp; Cards accepted · Unlimited scans on every tier
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3.5 font-bold">Tier</th>
                <th className="p-3.5 font-bold">Annual</th>
                <th className="p-3.5 font-bold">Monthly</th>
                <th className="p-3.5 font-bold">Dynamic QRs</th>
                <th className="p-3.5 font-bold">Scans</th>
                <th className="p-3.5 font-bold">Analytics</th>
                <th className="p-3.5 font-bold">Key Features</th>
                <th className="p-3.5 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {PRICING_TIERS.map((row) => (
                <tr key={row.tier} className={row.highlight ? "bg-teal-50/50" : "hover:bg-slate-50"}>
                  <td className="p-3.5 font-extrabold text-slate-900">{row.tier}</td>
                  <td className="p-3.5 font-bold text-teal-700">{row.annual}</td>
                  <td className="p-3.5 text-slate-700">{row.monthly}</td>
                  <td className="p-3.5 font-bold text-slate-900">{row.qrs}</td>
                  <td className="p-3.5 text-slate-700">{row.scans}</td>
                  <td className="p-3.5 text-slate-700">{row.analytics}</td>
                  <td className="p-3.5 text-slate-600">{row.features}</td>
                  <td className="p-3.5 text-right">
                    <Link
                      href={row.href}
                      className="inline-block px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs whitespace-nowrap"
                    >
                      {row.cta}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-950">
          <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <strong>Downgrade &amp; Cancellation Promise:</strong> On downgrade or cancellation, every existing QR code keeps redirecting with no ads and no interstitials. Codes above your new tier limit become read-only (no edits) but never stop scanning.
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-5">
        <h2 className="text-2xl font-black text-slate-900 text-center">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((item) => (
            <div key={item.q} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-1.5">
              <h3 className="font-bold text-sm text-slate-900">{item.q}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 px-4 text-center text-xs text-slate-500 space-y-2">
        <p>© {new Date().getFullYear()} CustomerPilot · DynamicQRStudio</p>
        <p>QR Code is a registered trademark of DENSO WAVE INCORPORATED.</p>
      </footer>
    </div>
  )
}
