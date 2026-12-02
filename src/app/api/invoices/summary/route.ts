import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getAuthenticatedMerchant } from "@/lib/api"

export async function GET(req: NextRequest) {
  const merchant = await getAuthenticatedMerchant()
  if (!merchant) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const fromParam = req.nextUrl.searchParams.get("from")
  const toParam = req.nextUrl.searchParams.get("to")

  const now = new Date()
  const fromDate = fromParam
    ? new Date(`${fromParam}T00:00:00.000Z`)
    : new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1))
  const toDate = toParam
    ? new Date(`${toParam}T23:59:59.999Z`)
    : new Date(Date.UTC(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999))

  const invoices = await db.invoice.findMany({
    where: {
      merchantId: merchant.id,
      createdAt: { gte: fromDate, lte: toDate },
    },
    select: {
      id: true,
      series: true,
      gstRate: true,
      subtotal: true,
      discountAmount: true,
      taxableAmount: true,
      cgst: true,
      sgst: true,
      igst: true,
      roundOff: true,
      grandTotal: true,
    },
  })

  const gstSummary = {
    count: 0,
    subtotal: 0,
    discount: 0,
    taxable: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    roundOff: 0,
    grandTotal: 0,
  }
  const nonGstSummary = {
    count: 0,
    subtotal: 0,
    discount: 0,
    netTotal: 0,
  }

  for (const inv of invoices) {
    const isGst = inv.series === "GST" || inv.gstRate > 0
    if (isGst) {
      gstSummary.count += 1
      gstSummary.subtotal += Number(inv.subtotal || 0)
      gstSummary.discount += Number(inv.discountAmount || 0)
      gstSummary.taxable += Number(inv.taxableAmount || 0)
      gstSummary.cgst += Number(inv.cgst || 0)
      gstSummary.sgst += Number(inv.sgst || 0)
      gstSummary.igst += Number(inv.igst || 0)
      gstSummary.roundOff += Number(inv.roundOff || 0)
      gstSummary.grandTotal += Number(inv.grandTotal || 0)
    } else {
      nonGstSummary.count += 1
      nonGstSummary.subtotal += Number(inv.subtotal || 0)
      nonGstSummary.discount += Number(inv.discountAmount || 0)
      nonGstSummary.netTotal += Number(inv.grandTotal || 0)
    }
  }

  return NextResponse.json({
    success: true,
    from: fromDate.toISOString().slice(0, 10),
    to: toDate.toISOString().slice(0, 10),
    gst: gstSummary,
    nonGst: nonGstSummary,
    combinedTotal: gstSummary.grandTotal + nonGstSummary.netTotal,
  })
}
