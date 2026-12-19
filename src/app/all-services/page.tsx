import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { All12ServicesTable } from "@/components/services/all-12-services-table"

export const metadata: Metadata = {
  title: "All 12 Services — Increase Customers Automatically | CustomerPilot",
  description:
    "Explore all 12 CustomerPilot services in simple Indian English: shop problem, what you get, possible business result, and transparent INR pricing.",
  alternates: {
    canonical: "/all-services",
  },
  openGraph: {
    title: "All 12 CustomerPilot Services — Increase Customers Automatically",
    description:
      "Compare all 12 CustomerPilot growth, Google review, WhatsApp loyalty, POS billing, and website services in one place.",
    url: "https://customerpilot.in/all-services",
    type: "website",
  },
}

export default function AllServicesDirectoryPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <All12ServicesTable />
      </main>
      <SiteFooter />
    </div>
  )
}
