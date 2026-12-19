import { db } from "@/lib/db"
import { hasModule } from "@/lib/feature-gate"

/** Resolve Smart AI Google Review URL (if REVIEWS module enabled) or merchant's normal Google Review link. */
export function resolveMerchantReviewUrl(
  merchant: { id: string; enabledModules?: string | null; googleReviewLink?: string | null; googlePlaceId?: string | null; name?: string | null; address?: string | null },
  customerId?: string | null
): string {
  if (hasModule(merchant, "REVIEWS")) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://customerpilot.in"
    return customerId
      ? `${baseUrl}/review?c=${customerId}&m=${merchant.id}`
      : `${baseUrl}/review?m=${merchant.id}`
  }
  if (merchant.googleReviewLink?.trim()) {
    return merchant.googleReviewLink.trim()
  }
  if (merchant.googlePlaceId && merchant.googlePlaceId !== "ChIJnv3BJRZhpx5DLTbjrz7FNVdlt19") {
    return `https://search.google.com/local/writereview?placeid=${merchant.googlePlaceId}`
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${merchant.name || "Store"} ${merchant.address || ""}`.trim())}`
}

/** Build direct review request message with zero stamp/point/bonus incentive wording. */
export function buildDirectReviewRequestMessage(
  customerName: string,
  merchantName: string,
  reviewUrl: string
): string {
  const linkLine = reviewUrl ? `\n👉 ${reviewUrl}\n` : ""
  return `Hi ${customerName} ❤️\n\nHope you loved your visit to *${merchantName}*! 😊\n\nWe would truly appreciate your honest feedback on Google:${linkLine}\nThank you for visiting us! 🙏`
}

export async function scheduleGoogleReviewRequest({
  merchantId,
  customerId,
}: {
  merchantId: string
  customerId: string
}) {
  try {
    // 1. Fetch merchant & customer
    const merchant = await db.merchant.findUnique({ where: { id: merchantId } })
    const customer = await db.customer.findUnique({ where: { id: customerId } })

    if (!merchant || !customer || !customer.whatsappOptIn || !customer.phone) {
      return { scheduled: false, reason: "Customer not eligible or opted out" }
    }

    // 2. Business Rule: Skip if customer already submitted a review
    const existingReview = await db.review.findFirst({
      where: { customerId: customer.id }
    })
    if (existingReview) {
      return { scheduled: false, reason: "Review already submitted" }
    }

    // 3. Deduplication: Skip if review_request was delivered, or actively queued in last 24h
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
    const previousRequest = await db.whatsAppMessage.findFirst({
      where: {
        merchantId: merchant.id,
        toPhone: customer.phone,
        template: "review_request",
        OR: [
          { 
            status: { in: ["sent", "delivered", "read"] },
            createdAt: { gte: twentyFourHoursAgo }
          },
          { 
            status: { in: ["scheduled", "queued"] },
            createdAt: { gte: twentyFourHoursAgo }
          }
        ]
      }
    })
    if (previousRequest) {
      return { scheduled: false, reason: "Review request already sent or active" }
    }

    // 4. Calculate Delay based on merchant.googleReviewDelayMinutes configuration
    const delayMinutes = merchant.googleReviewDelayMinutes ?? 30
    const now = new Date()
    const scheduledFor = delayMinutes > 0
      ? new Date(now.getTime() + delayMinutes * 60 * 1000)
      : null
    const status = delayMinutes > 0 ? "scheduled" : "queued"

    const reviewUrl = resolveMerchantReviewUrl(merchant, customer.id)
    if (!reviewUrl) {
      return { scheduled: false, reason: "No Google review link or Smart AI Review module configured" }
    }

    const reviewMsg = buildDirectReviewRequestMessage(
      customer.name || "there",
      merchant.name,
      reviewUrl
    )

    const msg = await db.whatsAppMessage.create({
      data: {
        merchantId: merchant.id,
        customerId: customer.id,
        toPhone: customer.phone,
        template: "review_request",
        body: reviewMsg,
        status,
        scheduledFor,
      }
    })

    return { scheduled: true, messageId: msg.id, status, scheduledFor, delayMinutes }
  } catch (error) {
    console.error("[scheduleGoogleReviewRequest Error]", error)
    return { scheduled: false, reason: String(error) }
  }
}
