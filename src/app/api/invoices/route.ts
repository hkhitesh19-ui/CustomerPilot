import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { generateInvoicePdf, InvoicePdfData } from "@/lib/invoice-pdf-generator"
import { sendInvoicePdfViaWhatsApp } from "@/lib/whatsapp-media"
import { storage } from "@/lib/storage"
import { getAuthenticatedMerchant } from "@/lib/api"
import { calcGstPaise, getIndianFinancialYear, isValidGstin } from "@/lib/billing-gst"

export async function GET(req: NextRequest) {
  try {
    let merchantId = req.headers.get("x-merchant-id") || req.nextUrl.searchParams.get("merchantId")
    if (!merchantId) {
      const authM = await getAuthenticatedMerchant()
      merchantId = authM?.id || null
    }
    if (!merchantId) {
      return NextResponse.json({ error: "Unauthorized: Merchant ID required" }, { status: 401 })
    }

    const peek = req.nextUrl.searchParams.get("peek")
    if (peek === "GST" || peek === "NON") {
      const [merchant, settings] = await Promise.all([
        db.merchant.findUnique({ where: { id: merchantId }, select: { name: true } }),
        db.billingSettings.findUnique({ where: { merchantId } }),
      ])
      const fallbackPrefix = (merchant?.name?.replace(/[^A-Za-z]/g, "").substring(0, 3) || "CP").toUpperCase()
      const prefix = peek === "GST"
        ? (settings?.gstSeriesPrefix || `${fallbackPrefix}-G`)
        : (settings?.nonGstSeriesPrefix || `${fallbackPrefix}-N`)
      const fy = getIndianFinancialYear(new Date())
      const ctr = await db.invoiceCounter.findUnique({
        where: { merchantId_series_fy: { merchantId, series: peek, fy } },
      })
      const next = `${prefix}/${fy}/${String((ctr?.last ?? 0) + 1).padStart(4, "0")}`
      return NextResponse.json({ success: true, next })
    }

    const invoices = await db.invoice.findMany({
      where: { merchantId },
      include: {
        items: true,
        customer: { select: { id: true, name: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    })

    return NextResponse.json({ success: true, invoices })
  } catch (err: any) {
    console.error("[Invoices GET Error]:", err)
    return NextResponse.json({ error: "Failed to fetch invoices" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    let merchantId = req.headers.get("x-merchant-id")
    if (!merchantId) {
      const authM = await getAuthenticatedMerchant()
      merchantId = authM?.id || null
    }
    if (!merchantId) {
      return NextResponse.json({ error: "Unauthorized: Merchant ID required" }, { status: 401 })
    }

    const [merchant, billingSettings] = await Promise.all([
      db.merchant.findUnique({ where: { id: merchantId } }),
      db.billingSettings.findUnique({ where: { merchantId } }),
    ])
    if (!merchant) {
      return NextResponse.json({ error: "Merchant not found" }, { status: 404 })
    }

    const body = await req.json()
    const {
      customerId,
      customerName,
      customerPhone,
      items,
      paymentMode = "CASH",
      documentType = "GST_TAX_INVOICE",
      discountAmount = 0,
      discountType = "flat",
      gstRate = 0,
      gstType = "CGST_SGST",
      buyerGstin,
      buyerStateCode,
      placeOfSupply,
      reverseCharge = false,
      inclusive = false,
      notes,
    } = body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Invoice must contain at least 1 item." }, { status: 400 })
    }

    const series: "GST" | "NON" = documentType === "GST_TAX_INVOICE" ? "GST" : "NON"
    const isGst = series === "GST"
    const cleanBuyerGstin = isGst && buyerGstin ? String(buyerGstin).trim().toUpperCase() : null

    if (cleanBuyerGstin && !isValidGstin(cleanBuyerGstin)) {
      return NextResponse.json({ error: "Invalid Buyer GSTIN format or checksum." }, { status: 400 })
    }
    if (isGst && billingSettings?.gstin && !isValidGstin(billingSettings.gstin)) {
      return NextResponse.json({ error: "Merchant GSTIN in Billing Settings is invalid." }, { status: 400 })
    }

    const merchantStateCode = billingSettings?.stateCode || "24"
    const pos = isGst
      ? String(placeOfSupply || buyerStateCode || merchantStateCode)
      : merchantStateCode
    const isIntra = isGst ? (gstType === "IGST" ? false : pos === merchantStateCode) : true

    // Calculate raw subtotal for flat/percent discount compatibility
    const rawSubtotal = items.reduce((acc: number, it: any) => {
      const q = Math.max(1, Number(it.quantity) || 1)
      const p = Math.max(0, Number(it.unitPrice) || 0)
      return acc + q * p
    }, 0)
    const discRupees = Math.min(rawSubtotal, Math.max(0, Number(discountAmount) || 0))

    // Integer paise calculation for exact GST & round-off
    const calcResult = calcGstPaise(
      items.map((it: any) => ({
        desc: String(it.name || "Item"),
        hsn: isGst ? (it.hsn ? String(it.hsn) : billingSettings?.defaultHsn || null) : null,
        qty: Math.max(1, Number(it.quantity) || 1),
        unit: it.unit ? String(it.unit) : "PCS",
        ratePaise: Math.round(Math.max(0, Number(it.unitPrice) || 0) * 100),
        discPct: Number(it.discPct) || 0,
        gstPct: isGst ? Number(it.gstRate ?? gstRate ?? 0) : 0,
      })),
      {
        gst: isGst,
        intra: isIntra,
        inclusive: isGst && Boolean(inclusive),
        billDiscountPaise: Math.round(discRupees * 100),
      }
    )

    const taxable = Number((calcResult.taxable / 100).toFixed(2))
    const cgst = Number((calcResult.cgst / 100).toFixed(2))
    const sgst = Number((calcResult.sgst / 100).toFixed(2))
    const igst = Number((calcResult.igst / 100).toFixed(2))
    const roundOff = Number((calcResult.roundOff / 100).toFixed(2))
    const grandTotal = Number((calcResult.total / 100).toFixed(2))
    const effectiveGstType = isIntra ? "CGST_SGST" : "IGST"

    const invoiceItemsData = calcResult.lines.map((line, idx) => ({
      name: line.desc,
      hsn: line.hsn || null,
      unit: line.unit || "PCS",
      category: items[idx]?.category ? String(items[idx].category) : undefined,
      quantity: line.qty,
      unitPrice: Number((line.ratePaise / 100).toFixed(2)),
      discountAmt: 0,
      discPct: line.discPct,
      taxRate: line.gstPct,
      taxAmount: Number(((line.cgst + line.sgst + line.igst) / 100).toFixed(2)),
      totalPrice: Number((line.total / 100).toFixed(2)),
    }))

    // Atomic FY-wise sequence generator: e.g. CC-G/26-27/0001 or CC-N/26-27/0001
    const fallbackPrefix = (merchant.name.replace(/[^A-Za-z]/g, "").substring(0, 2) || "CP").toUpperCase()
    const seriesPrefix = isGst
      ? (billingSettings?.gstSeriesPrefix || `${fallbackPrefix}-G`)
      : (billingSettings?.nonGstSeriesPrefix || `${fallbackPrefix}-N`)
    const fy = getIndianFinancialYear(new Date())

    // 1. Create Invoice & Items atomically in DB transaction
    const invoice = await db.$transaction(async (tx) => {
      const ctr = await tx.invoiceCounter.upsert({
        where: { merchantId_series_fy: { merchantId, series, fy } },
        create: { merchantId, series, fy, last: 1 },
        update: { last: { increment: 1 } },
      })
      const invoiceNumber = `${seriesPrefix}/${fy}/${String(ctr.last).padStart(4, "0")}`

      return tx.invoice.create({
        data: {
          merchantId,
          customerId: customerId || null,
          series,
          invoiceNumber,
          customerName: customerName || null,
          customerPhone: customerPhone || null,
          buyerGstin: cleanBuyerGstin,
          buyerStateCode: String(buyerStateCode || merchantStateCode),
          placeOfSupply: pos,
          reverseCharge: isGst && Boolean(reverseCharge),
          inclusive: isGst && Boolean(inclusive),
          paymentMode: paymentMode.toUpperCase(),
          paymentStatus: "PAID",
          subtotal: rawSubtotal,
          discountAmount: discRupees,
          discountType,
          taxableAmount: taxable,
          gstRate: isGst ? Number(gstRate) || 0 : 0,
          gstType: effectiveGstType,
          cgst,
          sgst,
          igst,
          roundOff,
          grandTotal,
          notes: notes || null,
          printedAt: new Date(),
          waStatus: "NOT_SENT",
          items: {
            create: invoiceItemsData,
          },
        },
        include: {
          items: true,
        },
      })
    })

    // 2. Generate PDF Buffer
    const pdfData: InvoicePdfData = {
      documentType: documentType as any,
      orderNo: invoice.invoiceNumber,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      merchantName: billingSettings?.legalName || merchant.name,
      merchantAddress:
        billingSettings?.address ||
        merchant.address ||
        (merchant.name.includes("Cake Connection")
          ? "Ground Floor, Alkapuri Arcade, Near Railway Station, Alkapuri, Vadodara, Gujarat 390007"
          : null),
      merchantPhone:
        billingSettings?.phone ||
        merchant.whatsappPhone ||
        (merchant.name.includes("Cake Connection") ? "7203824012" : null),
      gstin: billingSettings?.gstin || (merchant as any).gstin || null,
      fssai: (merchant as any).fssai || (merchant.name.includes("Cake Connection") ? "20722026001289" : null),
      upiId: body.upiId || billingSettings?.upiId || null,
      paymentQrUrl: billingSettings?.paymentQrUrl || null,
      customerName: customerName || null,
      customerPhone: customerPhone || "",
      buyerGstin: cleanBuyerGstin,
      placeOfSupply: isGst ? pos : null,
      paymentMethod: paymentMode.toUpperCase(),
      items: invoiceItemsData.map((it) => ({
        name: it.name,
        hsn: it.hsn,
        unit: it.unit,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        totalPrice: it.totalPrice,
      })),
      subtotal: rawSubtotal,
      discount: discRupees,
      discountType: discountType as "flat" | "percent",
      taxableAmount: taxable,
      gstRate: isGst ? Number(gstRate) || 0 : 0,
      gstType: effectiveGstType as "CGST_SGST" | "IGST",
      cgst,
      sgst,
      igst,
      roundOff,
      grandTotal,
      amountReceived: Number(body.amountReceived || grandTotal),
      changeReturned: Number(body.changeReturned || 0),
      balanceDue: Number(body.balanceDue || 0),
      bankDetails: isGst ? billingSettings?.bankDetails || null : null,
      terms: billingSettings?.terms || null,
    }

    const pdfBuffer = generateInvoicePdf(pdfData)

    // 3. Upload/Save PDF via Storage abstraction
    let pdfUrl = ""
    try {
      const safeFileNum = invoice.invoiceNumber.replace(/[^A-Za-z0-9_-]/g, "_")
      pdfUrl = await storage.upload(`invoice_${safeFileNum}.pdf`, pdfBuffer, "application/pdf")
      await db.invoice.update({
        where: { id: invoice.id },
        data: { pdfUrl, pdfGeneratedAt: new Date() },
      })
    } catch (sErr) {
      console.warn("[Invoice Storage Warning]:", sErr)
    }

    // 4. Dual-Action: If Customer Phone is available (and passes optional WA_TEST_ALLOWLIST), dispatch WhatsApp PDF
    let waSent = false
    const cleanPhone10 = String(customerPhone || "").replace(/\D/g, "").slice(-10)
    const allowlist = process.env.WA_TEST_ALLOWLIST
    const allowedToSend = !allowlist || allowlist.split(",").map((x) => x.trim()).includes(cleanPhone10)

    if (cleanPhone10.length === 10 && allowedToSend) {
      const waResult = await sendInvoicePdfViaWhatsApp({
        merchantId,
        toPhone: customerPhone,
        pdfBuffer,
        invoiceNumber: invoice.invoiceNumber,
        grandTotal,
        merchantName: billingSettings?.legalName || merchant.name,
        invoiceId: invoice.id,
        customerId,
        isNonGst: !isGst,
      })
      waSent = waResult.success
    }

    return NextResponse.json({
      success: true,
      invoice: {
        ...invoice,
        pdfUrl,
      },
      whatsappDelivered: waSent,
    })
  } catch (err: any) {
    console.error("[Invoices POST Error]:", err)
    return NextResponse.json({ error: "Failed to create invoice." }, { status: 500 })
  }
}
