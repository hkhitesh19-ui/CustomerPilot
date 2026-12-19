'use client'

import React, { useState } from 'react'
import { CheckCircle2, XCircle, PlusCircle, Shield, Server, FileText, ChevronDown } from 'lucide-react'

type ComparisonTab = 'all' | 'design' | 'management' | 'seo' | 'ecommerce' | '3d'

interface MatrixRow {
  feature: string
  mini: string
  starter: string
  business: string
  pro: string
  ecommerce: string
  d3: string
}

const DESIGN_ROWS: MatrixRow[] = [
  { feature: 'Christmas Price (Excl. 18% GST)', mini: '₹999', starter: '₹2,999', business: '₹4,999', pro: '₹7,999', ecommerce: '₹14,999', d3: '₹34,999' },
  { feature: 'Website Pages', mini: '1', starter: '3–5', business: '7–9', pro: '8–12', ecommerce: 'Up to 15 + Products', d3: '3–5 Sections' },
  { feature: 'Design Level', mini: 'Basic', starter: 'Basic / Static-style', business: 'Dynamic / Professional', pro: 'Advanced', ecommerce: 'Advanced', d3: 'Custom 3D' },
  { feature: 'Professional Design', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Mobile Responsive', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Tablet Responsive', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Desktop Responsive', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Landing Page', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Fast Loading Structure', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: 'Optimized' },
]

const MANAGEMENT_ROWS: MatrixRow[] = [
  { feature: 'Contact Form', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Click-to-Call Integration', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'WhatsApp Integration', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Social Media Links', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Google Maps Integration', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Image Gallery', mini: '❌', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'CMS Admin Panel', mini: '❌', starter: '❌', business: '✅', pro: '✅', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Content Management', mini: '❌', starter: 'Developer Assist', business: '✅', pro: '✅', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Image Management', mini: '❌', starter: 'Developer Assist', business: '✅', pro: '✅', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Enquiry Management', mini: '❌', starter: 'Contact Form', business: '✅', pro: '✅', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'CMS Gallery Management', mini: '❌', starter: '❌', business: '✅', pro: '✅', ecommerce: '✅', d3: '❌' },
  { feature: 'Blog Management', mini: '❌', starter: '❌', business: 'Add-on', pro: '✅', ecommerce: '✅', d3: 'Add-on' },
]

const SEO_ROWS: MatrixRow[] = [
  { feature: 'Basic SEO Setup', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'SEO-Friendly URLs', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'SSL Certificate', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Security Setup', mini: 'Basic', starter: 'Basic', business: 'Standard', pro: 'Advanced', ecommerce: 'Advanced', d3: 'Advanced' },
  { feature: 'Website Backup', mini: 'Add-on', starter: 'Add-on', business: 'Add-on', pro: 'Monthly', ecommerce: 'Weekly', d3: 'Add-on' },
]

const ECOMMERCE_ROWS: MatrixRow[] = [
  { feature: 'Product Catalog', mini: '❌', starter: '❌', business: '❌', pro: 'Up to 50', ecommerce: 'Up to 500*', d3: 'Add-on' },
  { feature: 'Product Categories', mini: '❌', starter: '❌', business: '❌', pro: '✅', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Product Search & Filters', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Shopping Cart', mini: '❌', starter: '❌', business: '❌', pro: 'Add-on', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Checkout System', mini: '❌', starter: '❌', business: '❌', pro: 'Add-on', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Payment Gateway', mini: '❌', starter: '❌', business: '❌', pro: 'Add-on', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Customer Registration/Login', mini: '❌', starter: '❌', business: '❌', pro: 'Add-on', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Customer Management', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Order Management', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Inventory Management', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Discount & Coupons', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Order Tracking', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Wishlist', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Reviews & Ratings', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Invoice Generation', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
  { feature: 'Shipping Integration', mini: '❌', starter: '❌', business: '❌', pro: '❌', ecommerce: '✅', d3: 'Add-on' },
]

const SPECIAL_3D_FEATURES = [
  { feature: 'Custom 3D Website Design', status: '✅' },
  { feature: 'Interactive 3D Elements', status: '✅' },
  { feature: '3D Product Visualization (Up to 3 Models)', status: '✅' },
  { feature: '3D Animation & Effects', status: '✅' },
  { feature: 'Interactive Scrolling Effects', status: '✅' },
  { feature: '3D Object Rotation', status: '✅' },
  { feature: 'WebGL / Three.js Development', status: '✅' },
  { feature: '360° Product View', status: 'Add-on' },
  { feature: 'Mobile Responsive 3D Design', status: '✅' },
  { feature: 'Performance Optimization', status: '✅' },
  { feature: 'Contact & WhatsApp Integration', status: '✅' },
  { feature: 'Basic SEO Setup', status: '✅' },
]

const HOSTING_SUPPORT_ROWS: MatrixRow[] = [
  { feature: 'Free Domain (.com/.in)', mini: 'Not Included', starter: 'Not Included', business: 'Not Included', pro: '1 Year', ecommerce: '1 Year', d3: 'Not Included' },
  { feature: 'Free Hosting', mini: '3 Months', starter: '3 Months', business: '6 Months', pro: '12 Months', ecommerce: '12 Months', d3: '6 Months' },
  { feature: 'SSL Certificate', mini: '✅', starter: '✅', business: '✅', pro: '✅', ecommerce: '✅', d3: '✅' },
  { feature: 'Bug-Fix Support', mini: '7 Days', starter: '15 Days', business: '30 Days', pro: '3 Months', ecommerce: '6 Months', d3: '3 Months' },
  { feature: 'Website Backup', mini: 'Add-on', starter: 'Add-on', business: 'Add-on', pro: 'Monthly', ecommerce: 'Weekly', d3: 'Add-on' },
  { feature: 'Delivery Timeline', mini: '3–5 Working Days', starter: '5–7 Working Days', business: '7–10 Working Days', pro: '12–15 Working Days', ecommerce: '3–4 Weeks', d3: '4–6 Weeks' },
]

const ADDON_GROUPS = [
  {
    title: 'A. Website & Content Add-ons',
    items: [
      { name: 'Extra Static Page', price: '₹500 / Page' },
      { name: 'Blog Module (Business / 3D)', price: '₹1,500' },
      { name: 'CMS Admin Panel (3D)', price: '₹4,000' },
      { name: 'Multi-language Support', price: '₹3,000 / Language' },
      { name: 'Content Writing', price: '₹500 / Page' },
      { name: 'Logo Design', price: '₹1,500' },
      { name: 'Website Backup Setup', price: '₹1,000 / Year' },
      { name: 'Advanced SEO (On-page, 10 Keywords)', price: '₹3,000' },
    ],
  },
  {
    title: 'B. E-commerce Add-ons',
    items: [
      { name: 'Cart & Checkout (Professional)', price: '₹6,000' },
      { name: 'Payment Gateway (Razorpay / PayU / Cashfree)', price: '₹2,500' },
      { name: 'Customer Login & Accounts', price: '₹2,000' },
      { name: 'Shipping Aggregator (Shiprocket etc.)', price: '₹3,500' },
      { name: 'Wishlist', price: '₹1,500' },
      { name: 'Reviews & Ratings', price: '₹2,000' },
      { name: 'Invoice Generation', price: '₹2,000' },
      { name: 'Bulk Product Upload', price: '₹1,000 / 100 Products' },
    ],
  },
  {
    title: 'C. 3D Website Add-ons',
    items: [
      { name: 'Additional 3D Model Integration', price: '₹3,000 / Model' },
      { name: '3D Model Creation (By Us)', price: 'From ₹5,000 / Model' },
      { name: '360° Product View', price: 'From ₹5,000 / Product' },
      { name: 'Product Configurator', price: 'Quoted Separately' },
      { name: 'Additional Custom 3D Animations', price: 'Quoted Separately' },
      { name: '3D E-commerce Functionality', price: 'Quoted Separately' },
    ],
  },
]

const TERMS_CLAUSES = [
  {
    title: '1. Offer & Pricing',
    points: [
      'Christmas offer prices are valid for orders confirmed with advance payment between 15 December and 31 December 2026.',
      'All prices are in Indian Rupees (INR) and exclusive of 18% GST.',
      'Offers cannot be combined with other discounts or coupons.',
      'The selected package includes only the features specifically listed in its description.',
    ],
  },
  {
    title: '2. Scope of Work',
    points: [
      'Website development is limited to the features included in the selected package.',
      'Any feature marked as an Add-on or not listed in the package will be charged separately.',
      'Additional pages, functionalities, and design changes will be treated as Change Requests (₹500/hr) and quoted/approved before implementation.',
    ],
  },
  {
    title: '3. Payment Terms',
    points: [
      'Mini, Starter & Business: 100% Advance.',
      'Professional: 50% Advance + 50% Before Go-Live.',
      'E-commerce & 3D Interactive: 40% Advance + 30% at Design Approval + 30% Before Go-Live.',
      'Website goes live or source files are released only after full payment. Development starts after advance payment and client content receipt.',
    ],
  },
  {
    title: '4. Delivery Timeline',
    points: [
      'Timelines begin after advance payment and receipt of all required content (logos, text, images, product data).',
      'Delays in receiving content, feedback, or approvals from the client may extend the delivery timeline.',
    ],
  },
  {
    title: '5. Client Responsibilities',
    points: [
      'Client must provide text, images, logos, product data, and suitable 3D models/references (unless 3D model creation is purchased).',
      'Client confirms all supplied materials are owned or properly licensed. If required content is not received within 30 days, the project may be paused.',
    ],
  },
  {
    title: '6. Revisions',
    points: [
      'Included Revision Rounds — Mini: 1 Round | Starter: 1 Round | Business: 2 Rounds | Professional: 2 Rounds | E-commerce: 3 Rounds | 3D Interactive: 3 Rounds.',
      'One revision round means one consolidated set of changes to approved design/content. Complete redesign after approval is treated as a new project.',
    ],
  },
  {
    title: '7. Domain, Hosting & Renewals',
    points: [
      'Included domain/hosting are valid only for the duration specified in the selected package under fair-use shared hosting limits.',
      'Renewals are client responsibility: Domain at Actual Cost + ₹200 Handling; Shared Hosting at ₹3,000/Year; Backup Setup at ₹1,000/Year.',
      'Failure to renew domain or hosting may result in service suspension.',
    ],
  },
  {
    title: '8. Support & Maintenance',
    points: [
      'Included bug-fix support covers errors/bugs in delivered work only.',
      'New features, content updates, design changes, and third-party API/plugin changes are outside free bug-fix scope (covered under AMC or ₹500/hr).',
    ],
  },
  {
    title: '9. Third-Party Costs',
    points: [
      'Not included unless explicitly stated: Payment gateway transaction fees, SMS/email charges, courier/shipping charges, premium plugins/themes, stock images/fonts, SaaS subscriptions, and 3D asset licenses.',
      'Payment gateway and courier accounts (including KYC) must be opened by the client.',
    ],
  },
  {
    title: '10. Ownership & Handover',
    points: [
      'After full payment, the client owns the website design and original content created specifically for the project; source code and admin credentials are handed over.',
      'Third-party libraries/frameworks remain under their respective licenses. We may showcase completed work in our portfolio unless requested otherwise in writing.',
    ],
  },
  {
    title: '11. Refunds & Cancellation',
    points: [
      'Advance payments are non-refundable once development work has started.',
      'Purchased add-ons and renewal services are non-refundable.',
    ],
  },
  {
    title: '12. Limitation of Liability & 13. Jurisdiction',
    points: [
      'We do not guarantee specific search rankings, traffic, sales, or leads. Liability is limited to the amount paid for the project.',
      'Governed by the laws of India. Disputes are subject to the jurisdiction of competent courts in Vadodara, Gujarat, India.',
    ],
  },
]

function StatusBadge({ value }: { value: string }) {
  if (value === '✅') {
    return (
      <span className="inline-flex items-center justify-center text-emerald-600" title="Included">
        <CheckCircle2 className="w-4 h-4" />
      </span>
    )
  }
  if (value === '❌') {
    return (
      <span className="inline-flex items-center justify-center text-slate-300" title="Not Included">
        <XCircle className="w-4 h-4" />
      </span>
    )
  }
  if (value === 'Add-on') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">
        <PlusCircle className="w-3 h-3" />
        Add-on
      </span>
    )
  }
  return <span className="text-[11px] font-bold text-slate-800">{value}</span>
}

function ComparisonTableBlock({ title, rows }: { title: string; rows: MatrixRow[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="bg-slate-900 text-white px-5 py-3.5 text-sm font-extrabold">{title}</div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              <th className="py-3 px-4 w-[24%]">Features</th>
              <th className="py-3 px-2.5 text-center">Mini</th>
              <th className="py-3 px-2.5 text-center">Starter</th>
              <th className="py-3 px-2.5 text-center">Business</th>
              <th className="py-3 px-2.5 text-center">Pro</th>
              <th className="py-3 px-2.5 text-center">E-commerce</th>
              <th className="py-3 px-2.5 text-center">3D Interactive</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {rows.map((r) => (
              <tr key={r.feature} className="hover:bg-slate-50/80 transition">
                <td className="py-2.5 px-4 font-semibold text-slate-800">{r.feature}</td>
                <td className="py-2.5 px-2.5 text-center"><StatusBadge value={r.mini} /></td>
                <td className="py-2.5 px-2.5 text-center"><StatusBadge value={r.starter} /></td>
                <td className="py-2.5 px-2.5 text-center"><StatusBadge value={r.business} /></td>
                <td className="py-2.5 px-2.5 text-center"><StatusBadge value={r.pro} /></td>
                <td className="py-2.5 px-2.5 text-center"><StatusBadge value={r.ecommerce} /></td>
                <td className="py-2.5 px-2.5 text-center"><StatusBadge value={r.d3} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function ChristmasComparisonAndTerms() {
  const [activeTab, setActiveTab] = useState<ComparisonTab>('all')
  const [showAllTerms, setShowAllTerms] = useState(false)

  return (
    <>
      {/* Section 2: Starter vs Business Real-Life Examples + Complete Feature Comparison Table */}
      <section id="comparison" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Starter vs Business Real-Life Difference Callout */}
          <div className="rounded-3xl border border-indigo-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="max-w-3xl mb-6">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                Starter (₹2,999) vs Business (₹4,999)
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                Which One Fits Your Business? Pages + CMS Self-Management Explained
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-extrabold text-slate-900">Example 1: Salon / Beauty Parlour</h4>
                  <span className="text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg">
                    Starter · ₹2,999
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Pages:</strong> Home, About Us, Services, Gallery, Contact Us (3–5 static-style pages). Visitors browse photos, services, Google Maps location, and book on WhatsApp.
                </p>
                <p className="text-xs text-slate-700 font-medium">
                  Best if you rarely change services/photos — future edits use developer assistance.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-indigo-600 bg-indigo-50/40 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-extrabold text-slate-900">Example 2: Restaurant / Hotel</h4>
                  <span className="text-xs font-black text-white bg-indigo-600 px-2.5 py-1 rounded-lg">
                    Business · ₹4,999
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Pages:</strong> Home, About, Menu, Food Gallery, Special Offers, Services, Testimonials, Contact (7–9 dynamic pages) + Google Maps &amp; Image Gallery.
                </p>
                <p className="text-xs text-indigo-950 font-semibold">
                  Includes CMS Admin Panel so you can update menu items, food photos, offers &amp; customer enquiries yourself anytime.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
                Complete Feature Comparison
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
                Every Feature &amp; Deliverable Side-by-Side
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Legend: <strong className="text-emerald-700">✅ Included</strong> |{' '}
                <strong className="text-slate-500">❌ Not Included</strong> |{' '}
                <strong className="text-amber-700">Add-on = Available at Extra Charge</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Sections' },
                { id: 'design', label: 'A. Design & Pages' },
                { id: 'management', label: 'B. Management' },
                { id: 'seo', label: 'C. SEO & Security' },
                { id: 'ecommerce', label: 'D. E-commerce' },
                { id: '3d', label: 'E. 3D Special' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as ComparisonTab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {(activeTab === 'all' || activeTab === 'design') && (
              <ComparisonTableBlock title="A. Website Design & Pages" rows={DESIGN_ROWS} />
            )}
            {(activeTab === 'all' || activeTab === 'management') && (
              <ComparisonTableBlock title="B. Business & Website Management" rows={MANAGEMENT_ROWS} />
            )}
            {(activeTab === 'all' || activeTab === 'seo') && (
              <ComparisonTableBlock title="C. SEO & Security" rows={SEO_ROWS} />
            )}
            {(activeTab === 'all' || activeTab === 'ecommerce') && (
              <div className="space-y-3">
                <ComparisonTableBlock title="D. E-commerce Features" rows={ECOMMERCE_ROWS} />
                <div className="rounded-xl bg-white border border-slate-200 p-4 text-[11px] text-slate-600 space-y-1">
                  <p>* More than 500 products: fair-use policy applies; additional charges will be quoted separately.</p>
                  <p>* Professional package product catalog is enquiry-based and limited to 50 products. Cart, checkout and payment gateway are optional add-ons.</p>
                </div>
              </div>
            )}
            {(activeTab === 'all' || activeTab === '3d') && (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 text-white overflow-hidden shadow-lg">
                <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                  <span className="text-sm font-extrabold">E. 3D Interactive Website – Special Features (₹34,999)</span>
                  <span className="text-[11px] font-bold text-emerald-400">WebGL / Three.js</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-5">
                  {SPECIAL_3D_FEATURES.map((item) => (
                    <div
                      key={item.feature}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-semibold text-zinc-100">{item.feature}</span>
                      <span className="shrink-0 font-bold text-emerald-400">{item.status}</span>
                    </div>
                  ))}
                </div>
                <div className="px-5 pb-4 text-[11px] text-zinc-400">
                  * Up to 3 product models are included when suitable client-supplied 3D models are provided. 3D model creation, additional models, 3D e-commerce and product configurators are charged separately.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Domain, Hosting & Support Policy + Section 6: Add-on Rate Card */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                <Server className="w-3.5 h-3.5" />
                Domain, Hosting &amp; Support Policy
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Included Hosting, Domain &amp; Renewal Transparency
              </h2>
            </div>

            <ComparisonTableBlock title="A. Domain, Hosting & Technical Support" rows={HOSTING_SUPPORT_ROWS} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 3B Hosting & Renewal Policy */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">B. Hosting &amp; Renewal Policy</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Domain Renewal (.com/.in)</span>
                    <strong className="text-slate-900">Actual Cost + ₹200 Handling</strong>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Shared Hosting Renewal</span>
                    <strong className="text-slate-900">₹3,000 / Year</strong>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Website Backup Setup</span>
                    <strong className="text-slate-900">₹1,000 / Year</strong>
                  </div>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-600 list-disc pl-4">
                  <li>Included domain and hosting are valid only for the duration mentioned in the selected package.</li>
                  <li>Hosting is provided on a shared hosting plan with fair-use limits; high-traffic sites may require a higher plan.</li>
                  <li>Domain and hosting renewals are chargeable separately; hosting may be suspended if renewals are unpaid.</li>
                </ul>
              </div>

              {/* 3C Technical Support & Maintenance */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">C. Technical Support &amp; Maintenance</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Annual Maintenance – Business</span>
                    <strong className="text-slate-900">₹999 / Month</strong>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Annual Maintenance – Pro</span>
                    <strong className="text-slate-900">₹1,999 / Month</strong>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Annual Maintenance – E-commerce</span>
                    <strong className="text-slate-900">₹2,999 / Month</strong>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="font-semibold text-slate-700">Change Requests / Content Updates</span>
                    <strong className="text-slate-900">₹500 / Hour</strong>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600">
                  * Technical support during the included bug-fix period covers errors in delivered work. New features, content updates, and design changes are chargeable.
                </p>
              </div>
            </div>
          </div>

          {/* Section 6: Add-on Rate Card */}
          <div id="addons" className="space-y-6 scroll-mt-20">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                <Shield className="w-3.5 h-3.5" />
                Add-on Rate Card
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Modular Upgrades Anytime (Excl. 18% GST)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {ADDON_GROUPS.map((group) => (
                <div key={group.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-extrabold text-slate-900 pb-3 border-b border-slate-100">
                    {group.title}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-xs">
                    {group.items.map((item) => (
                      <div key={item.name} className="flex items-start justify-between gap-3">
                        <span className="text-slate-700 font-medium">{item.name}</span>
                        <strong className="text-slate-900 shrink-0">{item.price}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500">
              * All add-on prices are indicative and exclusive of 18% GST. Third-party licenses, premium plugins and external service charges are billed separately.
            </p>
          </div>

          {/* Section 7: Terms & Conditions */}
          <div id="terms" className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-6 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  <FileText className="w-3.5 h-3.5" />
                  Terms &amp; Conditions
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                  Transparent Scope, Payment &amp; Ownership Policy
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAllTerms((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-100 transition self-start"
              >
                <span>{showAllTerms ? 'Show Compact Summary' : 'Read All 13 Clauses'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showAllTerms ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(showAllTerms ? TERMS_CLAUSES : TERMS_CLAUSES.slice(0, 6)).map((clause) => (
                <div key={clause.title} className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2">
                  <h3 className="text-xs font-extrabold text-slate-900">{clause.title}</h3>
                  <ul className="space-y-1 text-[11px] text-slate-600 leading-relaxed list-disc pl-4">
                    {clause.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
