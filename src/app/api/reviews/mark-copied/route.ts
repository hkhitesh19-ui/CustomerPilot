import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { markReviewCopied } from "@/lib/review-memory-store"

export const dynamic = "force-dynamic"

const MAX_BODY_BYTES = 4096

export async function POST(req: NextRequest) {
  try {
    const contentLength = Number(req.headers.get("content-length") || "0")
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Payload too large" }, { status: 400 })
    }

    const rawBody = await req.text().catch(() => "")
    if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Invalid or oversized payload" }, { status: 400 })
    }

    let body: Record<string, any>
    try {
      body = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
    }

    const merchantId = typeof body.merchantId === "string" ? body.merchantId.trim() : ""
    const copiedText = typeof body.copiedText === "string" ? body.copiedText.trim() : ""
    const memoryLogId = typeof body.memoryLogId === "string" ? body.memoryLogId.trim() : null
    const offeringId = typeof body.offeringId === "string" ? body.offeringId.trim() : null
    const itemName = typeof body.itemName === "string" ? body.itemName.trim().slice(0, 120) : undefined
    const language = typeof body.language === "string" ? body.language.trim().slice(0, 30) : undefined

    if (!merchantId) {
      return NextResponse.json({ ok: false, error: "merchantId is required" }, { status: 400 })
    }
    if (copiedText.length < 10 || copiedText.length > 1200) {
      return NextResponse.json({ ok: false, error: "copiedText must be 10-1200 chars" }, { status: 400 })
    }

    if (process.env.REVIEW_V2_MEMORY_ENABLED !== "true") {
      return NextResponse.json({ ok: true, skipped: true })
    }

    const merchant = await db.merchant
      .findUnique({
        where: { id: merchantId },
        select: { id: true, name: true },
      })
      .catch(() => null)

    if (!merchant) {
      return NextResponse.json({ ok: false, reason: "merchant_not_found" }, { status: 200 })
    }

    const result = await markReviewCopied({
      merchantId: merchant.id,
      memoryLogId,
      copiedText,
      offeringId,
      itemName,
      storeName: merchant.name,
      language,
    })

    return NextResponse.json(result)
  } catch (err: any) {
    console.warn("[API mark-copied] fail-open:", err?.message)
    return NextResponse.json({ ok: false, reason: "fail_open" }, { status: 200 })
  }
}
