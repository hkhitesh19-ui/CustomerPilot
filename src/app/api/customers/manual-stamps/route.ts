import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedMerchant } from "@/lib/api";
import { sendCentralWhatsAppMessage } from "@/lib/whatsapp-service";

const IG_REASON_PREFIX = "Instagram Follow / Story Reward";
const GOOGLE_REVIEW_REASON_PREFIX = "Google Review Bonus";
class BonusAlreadyGivenError extends Error {
  constructor(public readonly label: string) {
    super(`${label} bonus already given to this customer`);
  }
}

function buildPhoneVariants(rawPhone: string): string[] {
  const clean = String(rawPhone).replace(/[^0-9]/g, "");
  if (!clean) return [];
  return clean.startsWith("91") ? [clean, clean.slice(2)] : [clean, `91${clean}`];
}

async function hasOneTimeBonus(
  tx: any,
  merchantId: string,
  customerId: string,
  source: string,
  reasonPrefix: string
): Promise<boolean> {
  const [byStamp, byAudit] = await Promise.all([
    tx.stamp.findFirst({
      where: { merchantId, customerId, source, deletedAt: null },
      select: { id: true }
    }),
    tx.auditLog.findFirst({
      where: {
        merchantId,
        action: "MANUAL_STAMP_OVERRIDE",
        AND: [
          { metadata: { contains: customerId } },
          { metadata: { contains: reasonPrefix } }
        ]
      },
      select: { id: true }
    })
  ]);
  return Boolean(byStamp || byAudit);
}

export async function GET(req: NextRequest) {
  try {
    const merchant = await getAuthenticatedMerchant();
    if (!merchant) {
      return NextResponse.json({ error: "Unauthorized: Merchant session required" }, { status: 401 });
    }

    const phone = req.nextUrl.searchParams.get("phone") || "";
    const variants = buildPhoneVariants(phone);
    if (variants.length === 0) {
      return NextResponse.json({ error: "Valid WhatsApp phone number required" }, { status: 400 });
    }

    const customer = await db.customer.findFirst({
      where: { merchantId: merchant.id, phone: { in: variants } }
    });
    if (!customer) {
      return NextResponse.json({ error: "Customer not found for this store" }, { status: 404 });
    }

    const template =
      (await db.stampCard.findFirst({ where: { merchantId: merchant.id, active: true }, orderBy: { createdAt: "asc" } })) ||
      (await db.stampCard.findFirst({ where: { merchantId: merchant.id }, orderBy: { createdAt: "asc" } }));

    const [activeCard, googleReviewAwarded, instagramAwarded] = await Promise.all([
      template
        ? db.customerStampCard.findFirst({
            where: { customerId: customer.id, stampCardId: template.id, completed: false, redeemed: false },
            orderBy: { createdAt: "desc" }
          })
        : null,
      hasOneTimeBonus(db, merchant.id, customer.id, "manual_google_review_bonus", GOOGLE_REVIEW_REASON_PREFIX),
      hasOneTimeBonus(db, merchant.id, customer.id, "manual_instagram_bonus", IG_REASON_PREFIX)
    ]);

    return NextResponse.json({
      success: true,
      customer: {
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        currentStamps: activeCard?.stampsCollected ?? 0,
        stampsRequired: template?.stampsRequired ?? 10
      },
      rules: {
        googleReviewStamps: Math.max(1, Number(template?.googleReviewBonus) || 1),
        instagramStamps: 1
      },
      awarded: {
        googleReview: googleReviewAwarded,
        instagram: instagramAwarded
      }
    });
  } catch (error: any) {
    console.error("[Manual Stamp Lookup Error]:", error);
    return NextResponse.json({ error: "Failed to lookup customer" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const merchant = await getAuthenticatedMerchant();
    if (!merchant) {
      return NextResponse.json({ error: "Unauthorized: Merchant session required" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { customerId, phone, stamps = 1, reason = "Manual merchant adjustment", actionType } = body;

    const isGoogleReviewBonus = actionType === "GOOGLE_REVIEW" || String(reason).startsWith(GOOGLE_REVIEW_REASON_PREFIX);
    const isInstagramBonus = actionType === "INSTAGRAM_FOLLOW_STORY" || String(reason).startsWith(IG_REASON_PREFIX);
    const finalReason = isGoogleReviewBonus
      ? `${GOOGLE_REVIEW_REASON_PREFIX} Credit`
      : isInstagramBonus
      ? `${IG_REASON_PREFIX} (Follow & Story Tag)`
      : String(reason);

    // Find customer by customerId or phone
    let customer: any = null;
    if (customerId) {
      customer = await db.customer.findFirst({
        where: { id: customerId, merchantId: merchant.id }
      });
    } else if (phone) {
      const variants = buildPhoneVariants(phone);
      if (variants.length > 0) {
        customer = await db.customer.findFirst({
          where: { merchantId: merchant.id, phone: { in: variants } }
        });
      }
    }

    if (!customer) {
      return NextResponse.json({ error: "Customer not found for this store" }, { status: 404 });
    }

    // Find active stamp card template
    let template = await db.stampCard.findFirst({
      where: { merchantId: merchant.id, active: true },
      orderBy: { createdAt: "asc" }
    });
    if (!template) {
      template = await db.stampCard.findFirst({
        where: { merchantId: merchant.id },
        orderBy: { createdAt: "asc" }
      });
    }
    if (!template) {
      return NextResponse.json({ error: "No loyalty card rules configured for merchant" }, { status: 400 });
    }

    const stampsRequired = template.stampsRequired || 10;
    const ruleStamps = isGoogleReviewBonus
      ? (Number(template.googleReviewBonus) || 1)
      : isInstagramBonus
      ? 1
      : Number(stamps) || 1;
    const count = Math.max(1, Math.min(20, Math.floor(ruleStamps)));

    // Atomic transaction
    const result = await db.$transaction(async (tx) => {
      if (isInstagramBonus || isGoogleReviewBonus) {
        // row lock: two simultaneous requests for same customer run one after another
        await tx.customer.update({
          where: { id: customer.id },
          data: { lastActiveAt: new Date() }
        });
        const checkSource = isGoogleReviewBonus ? "manual_google_review_bonus" : "manual_instagram_bonus";
        const checkPrefix = isGoogleReviewBonus ? GOOGLE_REVIEW_REASON_PREFIX : IG_REASON_PREFIX;
        const label = isGoogleReviewBonus ? "Google Review" : "Instagram";
        if (await hasOneTimeBonus(tx, merchant.id, customer.id, checkSource, checkPrefix)) {
          throw new BonusAlreadyGivenError(label);
        }
      }
      // Find or create active CustomerStampCard
      let card = await tx.customerStampCard.findFirst({
        where: {
          customerId: customer.id,
          stampCardId: template.id,
          completed: false,
          redeemed: false
        },
        orderBy: { createdAt: "desc" }
      });

      if (!card) {
        card = await tx.customerStampCard.create({
          data: {
            customerId: customer.id,
            stampCardId: template.id,
            merchantId: merchant.id,
            stampsCollected: 0
          }
        });
      }

      // Create Stamp entries
      const stampData = [];
      for (let i = 0; i < count; i++) {
        stampData.push({
          customerId: customer.id,
          stampCardId: template.id,
          customerStampCardId: card.id,
          merchantId: merchant.id,
          source: isGoogleReviewBonus ? "manual_google_review_bonus" : isInstagramBonus ? "manual_instagram_bonus" : "manual_override"
        });
      }
      await tx.stamp.createMany({ data: stampData });

      const newCollected = card.stampsCollected + count;
      const isCompleted = newCollected >= stampsRequired;

      const updatedCard = await tx.customerStampCard.update({
        where: { id: card.id },
        data: {
          stampsCollected: Math.min(newCollected, stampsRequired),
          completed: isCompleted
        }
      });

      // Update customer lifetime stats
      await tx.customer.update({
        where: { id: customer.id },
        data: {
          lifetimeStamps: { increment: count },
          lastActiveAt: new Date()
        }
      });

      // Audit Log
      await tx.auditLog.create({
        data: {
          merchantId: merchant.id,
          actorType: "MERCHANT",
          actorId: merchant.id,
          action: "MANUAL_STAMP_OVERRIDE",
          entity: "Stamp",
          metadata: JSON.stringify({
            customerId: customer.id,
            customerPhone: customer.phone,
            stampsAwarded: count,
            reason: finalReason,
            newBalance: updatedCard.stampsCollected,
            isCompleted
          })
        }
      });

      return {
        card: updatedCard,
        isCompleted,
        stampsAwarded: count
      };
    });

    // Send WhatsApp notification to customer
    const cleanStoreName = merchant.name.split("-")[0].trim();
    const walletUrl = `https://customerpilot.in/q/wallet/${customer.id}`;
    const rewardNotice = result.isCompleted
      ? `\n\n🎉 *BADHAI HO! Aapka VIP Reward Ready Hai!*\nFree Treat: *${template.rewardName || "Free Reward"}* 🎂`
      : ``;

    const waText = `⭐ *${cleanStoreName} — Bonus Stamps Added!* 🎁\n\n` +
      `Hey ${customer.name || "VIP Member"}! Aapke account me store team ne *+${count} Stamp(s)* credit kar diye hain!\n\n` +
      `📋 *Reason:* ${finalReason}\n` +
      `🎟️ *Current Wallet Balance:* ${result.card.stampsCollected} / ${stampsRequired} Stamps` +
      rewardNotice + `\n\n` +
      `👇 *Apna Live Stamp Card check karein:*\n👉 ${walletUrl}`;

    sendCentralWhatsAppMessage({
      merchantId: merchant.id,
      toPhone: customer.phone,
      text: waText,
      template: "manual_stamp_credited",
      customerId: customer.id
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      stampsAwarded: count,
      newBalance: result.card.stampsCollected,
      stampsRequired,
      isCompleted: result.isCompleted,
      customer: {
        id: customer.id,
        name: customer.name,
        phone: customer.phone
      }
    });
  } catch (error: any) {
    if (error instanceof BonusAlreadyGivenError) {
      return NextResponse.json(
        { error: error.message },
        { status: 409 }
      );
    }
    console.error("[Manual Stamp Error]:", error);
    return NextResponse.json({ error: "Failed to award stamps. Please try again." }, { status: 500 });
  }
}
