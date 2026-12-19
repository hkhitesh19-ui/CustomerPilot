"use client"

import Link from "next/link"

import { usePathname } from "next/navigation"

import { useState, useEffect } from "react"

import { LayoutDashboard, Users, Settings, LogOut, Gift, Clock, Crown, ChevronRight, TrendingUp, BarChart3, FileText, Image, Share2, UserPlus, ChevronDown, BookOpen, Star, Smartphone, MapPin, ShoppingBag, UtensilsCrossed, Video, QrCode, CreditCard, MessageSquare, Zap, Bot, Sparkles } from "lucide-react"

import { BrandLogo } from "@/components/brand-logo"

import { useDashboardState } from "@/hooks/use-dashboard-state"

import { hasModule, isGbpActive, type Module } from "@/lib/feature-gate"



import {

  Sidebar,

  SidebarContent,

  SidebarFooter,

  SidebarHeader,

  SidebarMenu,

  SidebarMenuButton,

  SidebarMenuItem,

  useSidebar,

} from "@/components/ui/sidebar"



interface MainNavItem {

  name: string

  href: string

  icon: any

  module?: Module

  modules?: Module[]

  gbpOnly?: boolean

  badge?: string

}



const mainNav: MainNavItem[] = [

  { name: "Complete Setup", href: "/dashboard/settings", icon: Settings },

  { name: "Home (Analytics)", href: "/dashboard?view=analytics", icon: LayoutDashboard },

  { name: "Digital Business Card", href: "/dashboard/digital-card", icon: Smartphone },

  { name: "Smart AI Google Reviews", href: "/dashboard/reviews", icon: Star, modules: ["REVIEWS", "AUTOREPLY"] },

  { name: "GMB Optimization", href: "/dashboard/gbp-status", icon: MapPin, gbpOnly: true, badge: "PRO" },

  { name: "Live Queue", href: "/dashboard/queue", icon: Clock, module: "LOYALTY" as Module },

  { name: "Live Orders", href: "/dashboard/orders", icon: ShoppingBag },

  { name: "Online Menu", href: "/dashboard/menu", icon: UtensilsCrossed },

  { name: "Rewards", href: "/dashboard/rewards", icon: Gift, module: "LOYALTY" as Module },
  { name: "Dynamic QR Studio", href: "/dashboard/DynamicQRStudio", icon: QrCode },
  { name: "WA Group Booster (Fast)", href: "/dashboard/WAGroupBooster", icon: Zap, badge: "₹100/mo" },
  { name: "WA Booster + VIP Leads", href: "/dashboard/WAGroupBoosterPro", icon: MessageSquare, badge: "₹299/mo" },
  { name: "Smart POS Billing", href: "/dashboard/billing", icon: CreditCard, badge: "₹599/mo" },
  { name: "WhatsApp ChatBot", href: "/dashboard/chatbot", icon: Bot, badge: "AI BOT" },
  { name: "AI Order Assistant", href: "/dashboard/ai-assistant", icon: Sparkles, badge: "NEW" },

  { name: "Customers CRM", href: "/dashboard/customers", icon: Users },

]



const growthNav = [

  { name: "Growth Overview", href: "/dashboard/growth", icon: TrendingUp },

  { name: "Growth Report", href: "/dashboard/growth/report", icon: BarChart3 },

  { name: "Case Study", href: "/dashboard/growth/case-study", icon: FileText },

]



const marketingNav = [

  { name: "AI Video Studio", href: "/dashboard/marketing/video-studio", icon: Video },

  { name: "Review Cards", href: "/dashboard/marketing/review-cards", icon: Image },

  { name: "Success Story", href: "/dashboard/marketing/success-story", icon: FileText },

]



const referralNav = [

  { name: "Refer a Business", href: "/dashboard/referrals", icon: Share2 },

  { name: "Customer Referrals", href: "/dashboard/referrals/customer-referrals", icon: UserPlus },

]

const websiteSeoNav = [
  { name: "12-Service SEO SERP", href: "/dashboard/website-seo", icon: TrendingUp },
]



const bottomNav = [

  { name: "5-Min Setup Guide", href: "/guide/5-minute-setup-guide", icon: BookOpen },

  { name: "Operations Manual", href: "/guide/operations", icon: BookOpen },

  { name: "Subscription", href: "/dashboard/subscription", icon: Crown },

]



function NavGroup({ label, items, pathname, onItemClick }: { label: string; items: typeof growthNav; pathname: string; onItemClick?: () => void }) {

  const isAnyActive = items.some(item => pathname.startsWith(item.href))

  const [open, setOpen] = useState(isAnyActive)



  return (

    <div className="mt-1">

      <button

        onClick={() => setOpen(!open)}

        className={`w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-colors ${

          isAnyActive ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"

        }`}

      >

        <span>{label}</span>

        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-0" : "-rotate-90"}`} />

      </button>

      {open && (

        <SidebarMenu>

          {items.map((item) => (

            <SidebarMenuItem key={item.name}>

              <SidebarMenuButton asChild isActive={pathname === item.href}>

                <Link href={item.href} onClick={onItemClick}>

                  <item.icon className="h-4 w-4" />

                  <span className="text-[13px]">{item.name}</span>

                </Link>

              </SidebarMenuButton>

            </SidebarMenuItem>

          ))}

        </SidebarMenu>

      )}

    </div>

  )

}



export function AppSidebar() {

  const pathname = usePathname()

  const { isMobile, setOpenMobile } = useSidebar()

  const { data } = useDashboardState()



  // Auto-close mobile drawer when navigating to a new route

  useEffect(() => {

    if (isMobile) {

      setOpenMobile(false)

    }

  }, [pathname, isMobile, setOpenMobile])



  const handleNavClick = () => {

    if (isMobile) {

      setOpenMobile(false)

    }

  }



  const merchant = data?.merchant

  const trialEndsAt = merchant?.trialEndsAt ? new Date(merchant.trialEndsAt) : null

  const now = new Date()



  let daysRemaining = 0

  let isExpired = false

  if (trialEndsAt) {

    const diffTime = trialEndsAt.getTime() - now.getTime()

    daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (daysRemaining <= 0) {

      daysRemaining = 0

      isExpired = true

    }

  }



  const getPlanDisplay = () => {

    if (isExpired) return { label: "Plan Expired", icon: "⚠️", color: "rose" }

    const plan = merchant?.plan || "trial"

    if (plan === "trial") return { label: "3-Day Free Trial", icon: "🎁", color: "amber" }

    if (plan.startsWith("loyalty_")) return { label: "Whatsapp Digital Loyalty Stamps & VIP Club", icon: "🎁", color: "amber" }

    if (plan.startsWith("reviews_")) return { label: "AI Reviews Flow", icon: "⭐", color: "emerald" }

    if (plan.startsWith("autoreply_")) return { label: "1-Click AI AutoReply", icon: "💬", color: "indigo" }

    if (plan === "starter" || plan === "starter_30") return { label: "Complete (30 Days)", icon: "⚡", color: "indigo" }

    if (plan === "growth" || plan === "growth_180") return { label: "Complete (6 Months)", icon: "🚀", color: "purple" }

    if (plan === "enterprise" || plan === "enterprise_365" || plan === "enterprise_unlimited_365") return { label: "CustomerPilot Complete", icon: "👑", color: "emerald" }

    return { label: "Active Plan", icon: "✨", color: "emerald" }

  }



  const planInfo = getPlanDisplay()

  const isSubPage = pathname === "/dashboard/subscription"



  return (

    <Sidebar>

      <SidebarHeader className="h-20 flex flex-col justify-center px-4 border-b">

        <div className="flex items-center justify-between w-full">

          <Link href="/dashboard" onClick={handleNavClick} className="no-underline">

            <BrandLogo variant="dark" size="sm" />

          </Link>

          <div className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 flex-shrink-0">

            <span>👑</span>

            <span>FOUNDER #04</span>

          </div>

        </div>

      </SidebarHeader>



      <SidebarContent className="py-4 overflow-y-auto">

        {/* Main Navigation */}

        <SidebarMenu>

          {mainNav

            .filter((item) => {

              if (item.gbpOnly) {

                return isGbpActive(merchant)

              }

              if (item.modules) {

                return item.modules.some((m) => hasModule(merchant, m))

              }

              return !item.module || hasModule(merchant, item.module)

            })

            .map((item) => (

              <SidebarMenuItem key={item.name}>

                <SidebarMenuButton asChild isActive={pathname === item.href}>

                  <Link href={item.href} onClick={handleNavClick} className="flex items-center justify-between w-full">

                    <div className="flex items-center gap-2">

                      <item.icon className="h-5 w-5" />

                      <span>{item.name}</span>

                    </div>

                    {item.badge && (

                      <span className="text-[9px] font-black tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">

                        {item.badge}

                      </span>

                    )}

                  </Link>

                </SidebarMenuButton>

              </SidebarMenuItem>

            ))}

        </SidebarMenu>



        {/* Growth Section */}

        <NavGroup label="Growth" items={growthNav} pathname={pathname} onItemClick={handleNavClick} />



        {/* Marketing Section */}

        <NavGroup label="Marketing" items={marketingNav} pathname={pathname} onItemClick={handleNavClick} />



        {/* Referrals Section */}

        <NavGroup label="Referrals" items={referralNav} pathname={pathname} onItemClick={handleNavClick} />

        {/* Website SEO Section (CustomerPilot HQ Merchant Only) */}
        {merchant?.email?.toLowerCase() === "customerpilot1@gmail.com" && (
          <NavGroup label="Website SEO" items={websiteSeoNav} pathname={pathname} onItemClick={handleNavClick} />
        )}



        {/* Bottom items */}

        <div className="mt-2 pt-2 border-t border-slate-800/50">

          <SidebarMenu>

            {bottomNav.map((item) => (

              <SidebarMenuItem key={item.name}>

                <SidebarMenuButton asChild isActive={pathname === item.href}>

                  <Link href={item.href} onClick={handleNavClick}>

                    <item.icon className="h-5 w-5" />

                    <span>{item.name}</span>

                  </Link>

                </SidebarMenuButton>

              </SidebarMenuItem>

            ))}

          </SidebarMenu>

        </div>

      </SidebarContent>



      <SidebarFooter className="p-3 border-t border-slate-800/80 space-y-2">

        {/* Prominent Colored Subscription Widget navigating to /dashboard/subscription */}

        <Link

          href="/dashboard/subscription"

          onClick={handleNavClick}

          className={`group relative block overflow-hidden rounded-xl p-3 no-underline border transition-all duration-200 shadow-md ${

            isSubPage

              ? "bg-gradient-to-br from-indigo-900/90 via-slate-900 to-slate-900 border-indigo-400 ring-2 ring-indigo-500/30 shadow-indigo-500/20"

              : isExpired

              ? "bg-gradient-to-br from-rose-950/70 to-slate-900 border-rose-500/40 hover:border-rose-400"

              : daysRemaining <= 1

              ? "bg-gradient-to-br from-amber-950/70 via-slate-900 to-slate-900 border-amber-500/40 hover:border-amber-400"

              : "bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-900 border-indigo-500/40 hover:border-indigo-400"

          }`}

        >

          {/* Subtle glow effect */}

          <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />



          <div className="flex items-center justify-between mb-1.5">

            <div className="flex items-center gap-1.5">

              <span className="text-xs">{planInfo.icon}</span>

              <span className="text-xs font-black tracking-tight text-white group-hover:text-indigo-300 transition-colors">

                {planInfo.label}

              </span>

            </div>

            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />

          </div>



          {/* Days Left and Expiry Details */}

          <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-800/60">

            <div className="flex items-center gap-1.5">

              <span className={`w-2 h-2 rounded-full animate-pulse ${

                isExpired

                  ? "bg-rose-500"

                  : daysRemaining <= 1

                  ? "bg-amber-400"

                  : "bg-emerald-400"

              }`} />

              <span className={`text-[11px] font-bold ${

                isExpired

                  ? "text-rose-400"

                  : daysRemaining <= 1

                  ? "text-amber-300"

                  : "text-emerald-300"

              }`}>

                {isExpired ? "Subscription Expired" : `${daysRemaining} Days Remaining`}

              </span>

            </div>

            <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded group-hover:bg-indigo-500 group-hover:text-white transition-all">

              {isExpired ? "Renew" : "Upgrade"}

            </span>

          </div>



          {trialEndsAt && (

            <p className="text-[9px] text-slate-500 mt-1 font-mono">

              Valid till: {trialEndsAt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}

            </p>

          )}

        </Link>



        <SidebarMenu>

          <SidebarMenuItem>

            <SidebarMenuButton 

              variant="outline" 

              onClick={async () => {

                handleNavClick();

                await fetch('/api/auth/logout', { method: 'POST' });

                const { signOut } = await import("next-auth/react");

                await signOut({ redirect: false });

                window.location.href = '/login';

              }}

              className="group w-full justify-start cursor-pointer border border-red-300 dark:border-red-900/60 bg-red-50/80 dark:bg-red-950/40 text-[#b91c1c] dark:text-[#ef4444] font-extrabold hover:bg-[#dc2626] hover:text-white dark:hover:bg-[#dc2626] dark:hover:text-white hover:border-[#dc2626] transition-all duration-200 py-2.5 px-3 rounded-xl shadow-xs"

            >

              <LogOut className="h-4 w-4 text-[#b91c1c] dark:text-[#ef4444] group-hover:text-white transition-colors stroke-[2.5]" />

              <span className="text-xs font-black tracking-wide text-[#b91c1c] dark:text-[#ef4444] group-hover:text-white transition-colors">Sign Out</span>

            </SidebarMenuButton>

          </SidebarMenuItem>

        </SidebarMenu>

      </SidebarFooter>

    </Sidebar>

  )

}

