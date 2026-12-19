import { db } from "@/lib/db"
import { calcGstPaise, getIndianFinancialYear } from "@/lib/billing-gst"
import { generateInvoicePdf } from "@/lib/invoice-pdf-generator"
import { sendInvoicePdfViaWhatsApp } from "@/lib/whatsapp-media"
import { storage } from "@/lib/storage"

export function isWhatsAppBillingCommand(text: string): boolean {
  const trimmed = (text || "").trim()
  return /^(bill|gstbill|nongstbill|invoice)\b/i.test(trimmed)
}

interface ParsedWaBillItem {
  name: string
  quantity: number
  unitPrice: number
}

/**
 * Parses merchant WhatsApp billing command:
 * Examples:
 *   BILL 9824092759 Ekta | Black Forest Cake 380, Red Velvet Pastry 90 x2
 *   BILL Rahul 9876543210 Chocolate Truffle Cake 650
 *   GSTBILL 9033304707 Rahul | Chocolate Cake 650
 */
export function parseWhatsAppBillText(rawText: string): {
  isGst: boolean
  customerPhone: string | null
  customerName: string | null
  items: ParsedWaBillItem[]
} {
  const trimmed = rawText.trim()
  const isGst = /^gstbill\b/i.test(trimmed)
  const body = trimmed.replace(/^(gstbill|nongstbill|bill|invoice)\s+/i, "").trim()

  // Extract 10-digit Indian phone number
  const phoneMatch = body.match(/(?:\+?91[\s-]?)?([6-9]\d{9})\b/)
  const customerPhone = phoneMatch ? phoneMatch[1] : null

  let headerPart = body
  let itemsPart = ""

  if (body.includes("|")) {
    const idx = body.indexOf("|")
    headerPart = body.slice(0, idx).trim()
    itemsPart = body.slice(idx + 1).trim()
  } else if (phoneMatch && phoneMatch.index !== undefined) {
    const afterPhone = body.slice(phoneMatch.index + phoneMatch[0].length).trim()
    const beforePhone = body.slice(0, phoneMatch.index).trim()
    headerPart = beforePhone
    itemsPart = afterPhone
  }

  // Extract customer name from headerPart after removing phone
  const cleanHeader = headerPart.replace(/(?:\+?91[\s-]?)?[6-9]\d{9}/g, "").trim()
  const customerName = cleanHeader.length > 0 ? cleanHeader.slice(0, 60) : null

  // Parse comma-separated items
  const rawSegments = itemsPart
    .split(/,|\n/)
    .map((s) => s.trim())
    .filter(Boolean)

  const items: ParsedWaBillItem[] = []
  for (const seg of rawSegments) {
    let working = seg
    let quantity = 1

    // Match trailing or leading qty like "x2", "2x", "qty 2"
    const trailQty = working.match(/\s+[x*](\d+)\s*$/i)
    if (trailQty) {
      quantity = Math.max(1, parseInt(trailQty[1], 10))
      working = working.slice(0, trailQty.index).trim()
    } else {
      const leadQty = working.match(/^(\d+)\s*[x*]\s+/i)
      if (leadQty) {
        quantity = Math.max(1, parseInt(leadQty[1], 10))
        working = working.slice(leadQty[0].length).trim()
      }
    }

    // Match trailing price (e.g. "Chocolate Cake 650" or "Chocolate Cake Rs. 650")
    const priceMatch = working.match(/(?:rs\.?|₹)?\s*(\d+(?:\.\d{1,2})?)\s*$/i)
    let unitPrice = 0
    let name = working
    if (priceMatch && priceMatch.index !== undefined && priceMatch.index > 0) {
      unitPrice = parseFloat(priceMatch[1])
      name = working.slice(0, priceMatch.index).trim()
    }

    if (name.length > 0) {
      items.push({ name, quantity, unitPrice })
    }
  }

  return { isGst, customerPhone, customerName, items }
}

export async function handleWhatsAppBillingCommand(params: {
  merchantId: string
  senderPhone: string
  text: string
}): Promise<{ handled: boolean; replyText: string }> {
  const parsed = parseWhatsAppBillText(params.text)

  if (!parsed.customerPhone) {
    return {
      handled: true,
      replyText:
        "🧾 *WhatsApp Bill Format:*\n" +
        "Bhejein:\n`BILL 9824092759 Ekta | Chocolate Cake 650, Pastry 90 x2`\n\n" +
        "GST bill ke liye `GSTBILL` likhein.",
    }
  }

  if (parsed.items.length === 0) {
    return {
      handled: true,
      replyText:
        "⚠️ Bill me kam se kam 1 item likhein.\nExample:\n`BILL 9824092759 Ekta | Truffle Cake 650`",
    }
  }

  const [merchant, billingSettings, menuItems] = await Promise.all([
    db.merchant.findUnique({ where: { id: params.merchantId } }),
    db.billingSettings.findUnique({ where: { merchantId: params.merchantId } }),
    db.menuItem.findMany({ where: { merchantId: params.merchantId } }),
  ])

  if (!merchant) {
    return { handled: true, replyText: "❌ Merchant account not found." }
  }

  // Resolve missing prices from merchant's MenuItem catalog
  const resolvedItems = parsed.items.map((it) => {
    if (it.unitPrice > 0) return it
    const match = menuItems.find((m) =>
      m.name.toLowerCase().includes(it.name.toLowerCase())
    )
    return {
      name: match ? match.name : it.name,
      quantity: it.quantity,
      unitPrice: match ? Number(match.price) : 0,
    }
  }).filter((it) => it.unitPrice > 0)

  if (resolvedItems.length === 0) {
    return {
      handled: true,
      replyText:
        "⚠️ Item ka price nahi mila. Price saath me likhein:\n`BILL " +
        parsed.customerPhone +
        " " +
        (parsed.customerName || "Customer") +
        " | Cake 650`",
    }
  }

  const series: "GST" | "NON" = parsed.isGst ? "GST" : "NON"
  const gstRate = parsed.isGst ? 5 : 0
  const stateCode = billingSettings?.stateCode || "24"

  const calcResult = calcGstPaise(
    resolvedItems.map((it) => ({
      desc: it.name,
      hsn: parsed.isGst ? billingSettings?.defaultHsn || "2106 90 99" : null,
      qty: it.quantity,
      unit: "PCS",
      ratePaise: Math.round(it.unitPrice * 100),
      gstPct: gstRate,
    })),
    { gst: parsed.isGst, intra: true, inclusive: false }
  )

  const subtotal = resolvedItems.reduce((s, it) => s + it.quantity * it.unitPrice, 0)
  const taxable = Number((calcResult.taxable / 100).toFixed(2))
  const cgst = Number((calcResult.cgst / 100).toFixed(2))
  const sgst = Number((calcResult.sgst / 100).toFixed(2))
  const roundOff = Number((calcResult.roundOff / 100).toFixed(2))
  const grandTotal = Number((calcResult.total / 100).toFixed(2))

  const fallbackPrefix = (merchant.name.replace(/[^A-Za-z]/g, "").substring(0, 2) || "CP").toUpperCase()
  const seriesPrefix = parsed.isGst
    ? billingSettings?.gstSeriesPrefix || `${fallbackPrefix}-G`
    : billingSettings?.nonGstSeriesPrefix || `${fallbackPrefix}-N`
  const fy = getIndianFinancialYear(new Date())

  const customer = await db.customer.findFirst({
    where: { merchantId: merchant.id, phone: { contains: parsed.customerPhone } },
  }).catch(() => null)

  const invoice = await db.$transaction(async (tx) => {
    const ctr = await tx.invoiceCounter.upsert({
      where: { merchantId_series_fy: { merchantId: merchant.id, series, fy } },
      create: { merchantId: merchant.id, series, fy, last: 1 },
      update: { last: { increment: 1 } },
    })
    const invoiceNumber = `${seriesPrefix}/${fy}/${String(ctr.last).padStart(4, "0")}`
    return tx.invoice.create({
      data: {
        merchantId: merchant.id,
        customerId: customer?.id || null,
        series,
        invoiceNumber,
        customerName: parsed.customerName || customer?.name || "Valued Customer",
        customerPhone: parsed.customerPhone,
        buyerStateCode: stateCode,
        placeOfSupply: stateCode,
        paymentMode: "CASH",
        paymentStatus: "PAID",
        subtotal,
        discountAmount: 0,
        taxableAmount: taxable,
        gstRate,
        gstType: "CGST_SGST",
        cgst,
        sgst,
        igst: 0,
        roundOff,
        grandTotal,
        notes: "Created via WhatsApp AI Billing",
        printedAt: new Date(),
        waStatus: "NOT_SENT",
        items: {
          create: calcResult.lines.map((l) => ({
            name: l.desc,
            hsn: l.hsn || null,
            unit: l.unit,
            quantity: l.qty,
            unitPrice: Number((l.ratePaise / 100).toFixed(2)),
            taxRate: l.gstPct,
            taxAmount: Number(((l.cgst + l.sgst) / 100).toFixed(2)),
            totalPrice: Number((l.total / 100).toFixed(2)),
          })),
        },
      },
    })
  })

  const pdfBuffer = generateInvoicePdf({
    documentType: parsed.isGst ? "GST_TAX_INVOICE" : "NON_GST_RECEIPT",
    orderNo: invoice.invoiceNumber,
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    merchantName: billingSettings?.legalName || merchant.name,
    merchantAddress: billingSettings?.address || merchant.address || null,
    merchantPhone: billingSettings?.phone || merchant.whatsappPhone || null,
    gstin: parsed.isGst ? billingSettings?.gstin || null : null,
    upiId: billingSettings?.upiId || null,
    paymentQrUrl: billingSettings?.paymentQrUrl || null,
    customerName: invoice.customerName,
    customerPhone: parsed.customerPhone,
    placeOfSupply: parsed.isGst ? stateCode : null,
    paymentMethod: "CASH",
    items: resolvedItems.map((it) => ({
      name: it.name,
      quantity: it.quantity,
      unitPrice: it.unitPrice,
      totalPrice: it.quantity * it.unitPrice,
    })),
    subtotal,
    discount: 0,
    taxableAmount: taxable,
    gstRate,
    gstType: "CGST_SGST",
    cgst,
    sgst,
    igst: 0,
    roundOff,
    grandTotal,
    amountReceived: grandTotal,
    changeReturned: 0,
    balanceDue: 0,
    bankDetails: parsed.isGst ? billingSettings?.bankDetails || null : null,
    terms: billingSettings?.terms || null,
  })

  try {
    const safeFile = invoice.invoiceNumber.replace(/[^A-Za-z0-9_-]/g, "_")
    const pdfUrl = await storage.upload(`invoice_${safeFile}.pdf`, pdfBuffer, "application/pdf")
    await db.invoice.update({
      where: { id: invoice.id },
      data: { pdfUrl, pdfGeneratedAt: new Date() },
    })
  } catch {}

  const waResult = await sendInvoicePdfViaWhatsApp({
    merchantId: merchant.id,
    toPhone: parsed.customerPhone,
    pdfBuffer,
    invoiceNumber: invoice.invoiceNumber,
    grandTotal,
    merchantName: billingSettings?.legalName || merchant.name,
    invoiceId: invoice.id,
    customerId: customer?.id,
    isNonGst: !parsed.isGst,
  })

  return {
    handled: true,
    replyText:
      `✅ *Bill Generated: ${invoice.invoiceNumber}*\n` +
      `👤 Customer: ${invoice.customerName} (${parsed.customerPhone})\n` +
      `💰 Total: ₹${grandTotal.toFixed(2)} (${parsed.isGst ? "GST" : "Non-GST"})\n` +
      `📲 Customer WhatsApp PDF: ${waResult.success ? "Sent ✅" : "Saved in Dashboard ⚠️"}`,
  }
}
