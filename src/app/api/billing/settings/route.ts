import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getAuthenticatedMerchant } from "@/lib/api"
import { isValidGstin, INDIAN_STATES } from "@/lib/billing-gst"

export async function GET() {
  const merchant = await getAuthenticatedMerchant()
  if (!merchant) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const settings = await db.billingSettings.findUnique({
    where: { merchantId: merchant.id },
  })

  if (settings) {
    return NextResponse.json({ success: true, settings })
  }

  const defaultPrefix = (merchant.name.replace(/[^A-Za-z]/g, "").substring(0, 3) || "CP").toUpperCase()
  return NextResponse.json({
    success: true,
    settings: {
      merchantId: merchant.id,
      legalName: merchant.name,
      address: merchant.address || "",
      phone: merchant.whatsappPhone || "",
      email: merchant.email || "",
      gstin: null,
      stateCode: "24",
      gstSeriesPrefix: `${defaultPrefix}-G`,
      nonGstSeriesPrefix: `${defaultPrefix}-N`,
      defaultHsn: "2106 90 99",
      upiId: "",
      paymentQrUrl: "",
      bankDetails: "",
      terms: "Thank you for your business!",
    },
  })
}

export async function PUT(req: Request) {
  const merchant = await getAuthenticatedMerchant()
  if (!merchant) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json()
  const gstin = String(body.gstin || "").trim().toUpperCase() || null
  if (gstin && !isValidGstin(gstin)) {
    return NextResponse.json({ error: "Invalid GSTIN format or checksum." }, { status: 400 })
  }

  const gstSeriesPrefix = String(body.gstSeriesPrefix || "CP-G").trim().toUpperCase()
  const nonGstSeriesPrefix = String(body.nonGstSeriesPrefix || "CP-N").trim().toUpperCase()
  for (const p of [gstSeriesPrefix, nonGstSeriesPrefix]) {
    if (!/^[A-Za-z0-9-]{1,6}$/.test(p)) {
      return NextResponse.json(
        { error: "Series prefix must be 1-6 characters (A-Z, 0-9, or -)." },
        { status: 400 }
      )
    }
  }

  const rawState = String(body.stateCode || "24").trim()
  const stateCode = gstin ? gstin.slice(0, 2) : INDIAN_STATES[rawState] ? rawState : "24"
  const legalName = String(body.legalName || merchant.name).trim()
  const address = String(body.address || merchant.address || "Store Address").trim()

  if (!legalName || !address) {
    return NextResponse.json({ error: "Legal Name and Address are required." }, { status: 400 })
  }

  const data = {
    legalName,
    address,
    phone: body.phone ? String(body.phone).trim() : null,
    email: body.email ? String(body.email).trim() : null,
    gstin,
    stateCode,
    gstSeriesPrefix,
    nonGstSeriesPrefix,
    defaultHsn: String(body.defaultHsn || "2106 90 99").trim(),
    upiId: body.upiId ? String(body.upiId).trim() : null,
    paymentQrUrl: body.paymentQrUrl ? String(body.paymentQrUrl).trim() : null,
    bankDetails: body.bankDetails ? String(body.bankDetails).trim() : null,
    terms: body.terms ? String(body.terms).trim() : null,
  }

  const settings = await db.billingSettings.upsert({
    where: { merchantId: merchant.id },
    create: { merchantId: merchant.id, ...data },
    update: data,
  })

  return NextResponse.json({ success: true, settings })
}
