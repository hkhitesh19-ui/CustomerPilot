// POST /api/reviews/submit — customer submits (or declines) a review draft.
// Awards bonus stamps based on rating + photo presence.
// Body: { staffId, reviewId, finalText, hasPhoto }
import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { ok, err, requireMerchant } from "@/lib/api"

export async function POST(req: NextRequest) {
  const merchant = await requireMerchant()
  const body = await req.json().catch(() => null)
  if (!body) return err("Invalid JSON body")
  const { staffId, reviewId, finalText, hasPhoto } = body as {
    staffId?: string; reviewId?: string; finalText?: string; hasPhoto?: boolean
  }
  if (!staffId || !reviewId) return err("staffId and reviewId required")

  const review = await db.review.findUnique({ where: { id: reviewId } })
  if (!review || review.merchantId !== merchant.id) return err("Review not found", 404)
  if (review.status === "submitted") return err("Already submitted")

  // --- GBP Review Velocity Guard Rail -----------------------------------------
  // Track A merchants (New Business Launchpad) have a weekly cap to prevent
  // Google Sandbox / Spam filter from triggering a profile suspension.
  // Default cap: 3 reviews/week for first 30 days. Lifted to 10 after Week 5 unlock.
  if (merchant.gbpServiceTrack && merchant.gbpServiceTrack !== "NONE") {
    const weekStart = new Date()
    weekStart.setDate(weekStart.getDate() - weekStart.getDay()) // Start of current week (Sunday)
    weekStart.setHours(0, 0, 0, 0)

    const reviewsThisWeek = await db.review.count({
      where: {
        merchantId: merchant.id,
        status: "submitted",
        submittedAt: { gte: weekStart },
      },
    })

    const cap = merchant.gbpReviewVelocityCap ?? 3
    if (reviewsThisWeek >= cap) {
      return err(
        `GBP Review Velocity Cap reached (${reviewsThisWeek}/${cap} this week). ` +
        `This safety limit prevents Google from flagging your profile as spam. ` +
        `Try again next week or ask your CustomerPilot executive to raise the cap.`,
        429
      )
    }
  }
  // -----------------------------------------------------------------------------
  // Manual verification policy: Google Review stamps are awarded manually by the merchant.
  const bonus = 0

  const updated = await db.review.update({
    where: { id: reviewId },
    data: {
      finalText: finalText ?? review.aiDraft,
      photoUrl: hasPhoto ? "https://example.com/photo.jpg" : null,
      status: "submitted",
      submittedAt: new Date(),
      bonusStampsAwarded: 0,
      photoBonusStamps: 0,
    },
  })

  await db.auditLog.create({
    data: {
      merchantId: merchant.id,
      actorType: "STAFF",
      actorId: staffId,
      staffId,
      action: "REVIEW_SUBMITTED",
      entity: "Review",
      entityId: review.id,
      metadata: JSON.stringify({ rating: review.rating, bonus, hasPhoto: !!hasPhoto }),
    },
  })

  return ok({ review: updated, bonusStamps: bonus })
}
