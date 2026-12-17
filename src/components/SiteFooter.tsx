import Link from 'next/link'
import { MessageSquare, Shield } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      <span id="terms" className="block h-0" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="no-underline inline-block bg-white/95 hover:bg-white px-3 py-1.5 rounded-xl shadow-xs transition">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Turn every walk-in into a lifetime customer — with custom high-converting websites, WhatsApp loyalty rewards, Google reviews, and replies on autopilot.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
              <span className="text-amber-400">★</span> 4.9 Rating · 1,200+ Indian Store Owners
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/919033304707?text=Hi%20CustomerPilot%20Team%2C%20I%20need%20assistance%20with%20CustomerPilot."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 px-4 py-2.5 rounded-xl border border-emerald-500/30 transition shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>24/7 WhatsApp: +91 90333 04707</span>
              </a>
            </div>

            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
              <Shield className="w-3.5 h-3.5 text-emerald-500/70" />
              <span>100% Encrypted &amp; WhatsApp Business Approved</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Product Services</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0 m-0">
              <li><Link href="/all-services" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">📋 All 12 Services (Master Table)</Link></li>
              <li><Link href="/services/custom-website-development" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">🌐 Custom Website Development</Link></li>
              <li><Link href="/packages" className="hover:text-emerald-400 transition-colors">🎄 Website Packages (INR)</Link></li>
              <li><Link href="/growth-os" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">🚀 CustomerPilot Growth OS</Link></li>
              <li><Link href="/dashboard/DynamicQRStudio" className="hover:text-emerald-400 transition-colors">🔲 Dynamic QR Studio</Link></li>
              <li><Link href="/whatsapp-group-booster" className="hover:text-emerald-400 transition-colors">👥 WhatsApp Group Booster</Link></li>
              <li><Link href="/dashboard/billing" className="hover:text-emerald-400 transition-colors">🧾 Smart POS Billing &amp; WA Invoices</Link></li>
              <li><Link href="/smart-digital-business-card" className="hover:text-emerald-400 transition-colors">🪪 Smart Digital Business Card</Link></li>
              <li><Link href="/whatsapp-digital-loyalty-card" className="hover:text-emerald-400 transition-colors">🎁 Digital Loyalty &amp; Stamps</Link></li>
              <li><Link href="/ai-google-review-qr-generator" className="hover:text-emerald-400 transition-colors">⭐ Smart AI Google Reviews</Link></li>
              <li><Link href="/ai-google-review-autoreply" className="hover:text-emerald-400 transition-colors">⚡ 1-Click AI AutoReply</Link></li>
              <li><Link href="/pricing" className="hover:text-emerald-400 transition-colors">Pricing &amp; Plans</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Compare</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0 m-0">
              <li><Link href="/vs/stamp-me" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">vs Stamp Me (New)</Link></li>
              <li><Link href="/vs/reelo" className="hover:text-emerald-400 transition-colors">vs Reelo</Link></li>
              <li><Link href="/vs/bingage" className="hover:text-emerald-400 transition-colors">vs Bingage</Link></li>
              <li><Link href="/compare/vs-traditional-pos" className="hover:text-emerald-400 transition-colors">vs Traditional POS</Link></li>
              <li><Link href="/pricing" className="hover:text-emerald-400 transition-colors">Compare All Plans</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Industries</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0 m-0">
              <li><Link href="/bakery-loyalty" className="hover:text-emerald-400 transition-colors">Bakery &amp; Cake Shops</Link></li>
              <li><Link href="/cafe-loyalty" className="hover:text-emerald-400 transition-colors">Cafes &amp; Coffee Bars</Link></li>
              <li><Link href="/restaurant-loyalty" className="hover:text-emerald-400 transition-colors">Restaurants &amp; Dining</Link></li>
              <li><Link href="/salon-loyalty" className="hover:text-emerald-400 transition-colors">Salons &amp; Spas</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Legal &amp; Trust</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 list-none p-0 m-0">
              <li><Link href="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-emerald-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/security" className="hover:text-emerald-400 transition-colors">Security &amp; Architecture</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact Support</Link></li>
              <li><Link href="/help" className="hover:text-emerald-400 transition-colors">Help &amp; Documentation</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} CustomerPilot · Manjalpur / Kalali Road, Vadodara, Gujarat 390011 · support@customerpilot.in
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
