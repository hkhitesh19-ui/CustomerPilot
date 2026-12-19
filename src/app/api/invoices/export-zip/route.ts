import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getAuthenticatedMerchant } from "@/lib/api"
import { generateInvoicePdf } from "@/lib/invoice-pdf-generator"
import { buildZipBuffer, type ZipEntryInput } from "@/lib/simple-zip"

export async function GET(req: NextRequest) {
  const merchant = await getAuthenticatedMerchant()
  if (!merchant) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const fromParam = req.nextUrl.searchParams.get("from")
  const toParam = req.nextUrl.searchParams.get("to")
  const seriesParam = (req.nextUrl.searchParams.get("series") || "ALL").toUpperCase() // GST | NON | ALL

  const now = new Date()
  const fromDate = fromParam
    ? new Date(`${fromParam}T00:00:00.000Z`)
    : new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1))
  const toDate = toParam
    ? new Date(`${toParam}T23:59:59.999Z`)
    : new Date(Date.UTC(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999))

  const [billingSettings, allInvoices] = await Promise.all([
    db.billingSettings.findUnique({ where: { merchantId: merchant.id } }),
    db.invoice.findMany({
      where: {
        merchantId: merchant.id,
        createdAt: { gte: fromDate, lte: toDate },
      },
      include: { items: true },
      orderBy: { createdAt: "asc" },
    }),
  ])

  const filtered = allInvoices.filter((inv) => {
    const isGst = inv.series === "GST" || inv.gstRate > 0
    if (seriesParam === "GST") return isGst
    if (seriesParam === "NON") return !isGst
    return true
  })

  if (filtered.length === 0) {
    return NextResponse.json(
      { error: `No ${seriesParam === "ALL" ? "" : seriesParam + " "}bills found for selected date range.` },
      { status: 404 }
    )
  }

  const csvRows: string[] = [
    "Date,Invoice No,Series,Customer Name,Customer Phone,Buyer GSTIN,Place of Supply,Subtotal,Discount,Taxable Value,CGST,SGST,IGST,Round Off,Grand Total,Payment Mode",
  ]
  const entries: ZipEntryInput[] = []

  for (const inv of filtered) {
    const isGst = inv.series === "GST" || inv.gstRate > 0
    const dateStr = new Date(inv.createdAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })

    const pdfBuffer = generateInvoicePdf({
      documentType: isGst ? "GST_TAX_INVOICE" : "NON_GST_RECEIPT",
      orderNo: inv.invoiceNumber,
      date: dateStr,
      merchantName: billingSettings?.legalName || merchant.name,
      merchantAddress: billingSettings?.address || merchant.address || null,
      merchantPhone: billingSettings?.phone || merchant.whatsappPhone || null,
      gstin: isGst ? billingSettings?.gstin || null : null,
      upiId: billingSettings?.upiId || null,
      paymentQrUrl: billingSettings?.paymentQrUrl || null,
      customerName: inv.customerName || "Walk-in Customer",
      customerPhone: inv.customerPhone || "",
      buyerGstin: inv.buyerGstin || null,
      placeOfSupply: isGst ? inv.placeOfSupply : null,
      paymentMethod: inv.paymentMode || "CASH",
      items: inv.items.map((it) => ({
        name: it.name,
        hsn: it.hsn,
        unit: it.unit,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        totalPrice: it.totalPrice,
      })),
      subtotal: inv.subtotal,
      discount: inv.discountAmount,
      taxableAmount: inv.taxableAmount,
      gstRate: inv.gstRate,
      gstType: (inv.gstType as "CGST_SGST" | "IGST") || "CGST_SGST",
      cgst: inv.cgst,
      sgst: inv.sgst,
      igst: inv.igst,
      roundOff: inv.roundOff,
      grandTotal: inv.grandTotal,
      amountReceived: inv.grandTotal,
      changeReturned: 0,
      balanceDue: 0,
      bankDetails: isGst ? billingSettings?.bankDetails || null : null,
      terms: billingSettings?.terms || null,
    })

    const safeNum = inv.invoiceNumber.replace(/[^A-Za-z0-9_-]/g, "_")
    const folder = isGst ? "GST_Bills" : "NonGST_Bills"
    entries.push({ name: `${folder}/${safeNum}.pdf`, data: pdfBuffer })

    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`
    csvRows.push(
      [
        esc(dateStr),
        esc(inv.invoiceNumber),
        esc(isGst ? "GST" : "NON-GST"),
        esc(inv.customerName || "Walk-in"),
        esc(inv.customerPhone || ""),
        esc(inv.buyerGstin || ""),
        esc(inv.placeOfSupply || ""),
        inv.subtotal.toFixed(2),
        inv.discountAmount.toFixed(2),
        inv.taxableAmount.toFixed(2),
        inv.cgst.toFixed(2),
        inv.sgst.toFixed(2),
        inv.igst.toFixed(2),
        inv.roundOff.toFixed(2),
        inv.grandTotal.toFixed(2),
        esc(inv.paymentMode || "CASH"),
      ].join(",")
    )
  }

  const fromLabel = fromDate.toISOString().slice(0, 10)
  const toLabel = toDate.toISOString().slice(0, 10)
  entries.push({
    name: `Sales_Register_${seriesParam}_${fromLabel}_to_${toLabel}.csv`,
    data: Buffer.from(csvRows.join("\n"), "utf8"),
  })

  const zipBuf = buildZipBuffer(entries)
  const fileName = `CustomerPilot_${seriesParam}_Bills_${fromLabel}_to_${toLabel}.zip`

  return new NextResponse(new Uint8Array(zipBuf), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Content-Length": String(zipBuf.length),
    },
  })
}
