import { redirect } from "next/navigation"
import { getAuthenticatedMerchant } from "@/lib/api"
import { GscDailySerpDashboard } from "@/components/super-admin/gsc-daily-serp-dashboard"

export const dynamic = "force-dynamic"

export default async function DashboardWebsiteSeoPage() {
  const merchant = await getAuthenticatedMerchant()
  if (!merchant) {
    redirect("/login")
  }

  if (merchant.email.toLowerCase() !== "customerpilot1@gmail.com") {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-200 space-y-2">
          <h1 className="text-lg font-bold text-white">Website SEO — 12-Service SEO SERP</h1>
          <p className="text-sm text-slate-400">
            This internal CustomerPilot SEO tracker is restricted to the CustomerPilot HQ merchant account.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 bg-slate-950 min-h-screen text-slate-100">
      <GscDailySerpDashboard />
    </div>
  )
}
