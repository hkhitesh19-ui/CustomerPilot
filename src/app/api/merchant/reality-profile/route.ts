import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getAuthenticatedMerchant } from "@/lib/api"
import { parseProfileJsonFields } from "@/lib/review-memory-gate"

export const dynamic = "force-dynamic"

function sanitizeStringList(input: unknown, maxItems: number, maxLen = 120): string[] {
  if (!Array.isArray(input)) return []
  return Array.from(
    new Set(
      input
        .filter((x): x is string => typeof x === "string")
        .map((s) => s.trim().slice(0, maxLen))
        .filter(Boolean)
    )
  ).slice(0, maxItems)
}

function clampNumber(val: unknown, min: number, max: number, fallback: number): number {
  const num = typeof val === "number" ? val : Number(val)
  if (!Number.isFinite(num)) return fallback
  return Math.min(max, Math.max(min, num))
}

export async function GET() {
  try {
    const merchant = await getAuthenticatedMerchant()
    if (!merchant) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 })
    }

    const profile = await db.merchantRealityProfile.findUnique({
      where: { merchantId: merchant.id },
      include: {
        offerings: {
          orderBy: { sortOrder: "asc" },
        },
      },
    })

    if (!profile) {
      return NextResponse.json({
        ok: true,
        profile: null,
        offerings: [],
        memoryStats: {
          copiedCount: 0,
          geoRateLast10: 0,
          lengthMixLast10: { SHORT: 0, MEDIUM: 0, DETAILED: 0 },
        },
      })
    }

    const [copiedCount, last10] = await Promise.all([
      db.reviewMemoryLog.count({
        where: { merchantId: merchant.id, status: "COPIED" },
      }),
      db.reviewMemoryLog.findMany({
        where: { merchantId: merchant.id, status: "COPIED" },
        orderBy: { createdAt: "desc" },
        take: 10,
        select: { hasGeoAnchor: true, lengthBucket: true },
      }),
    ])

    const lengthMixLast10 = { SHORT: 0, MEDIUM: 0, DETAILED: 0 }
    let geoHits = 0
    for (const row of last10) {
      if (row.hasGeoAnchor) geoHits++
      if (row.lengthBucket === "SHORT" || row.lengthBucket === "MEDIUM" || row.lengthBucket === "DETAILED") {
        lengthMixLast10[row.lengthBucket]++
      }
    }
    const geoRateLast10 = last10.length > 0 ? Number((geoHits / last10.length).toFixed(2)) : 0

    return NextResponse.json({
      ok: true,
      profile: {
        ...profile,
        ...parseProfileJsonFields(profile),
      },
      offerings: profile.offerings,
      memoryStats: {
        copiedCount,
        geoRateLast10,
        lengthMixLast10,
      },
    })
  } catch (err: any) {
    console.error("[API reality-profile GET] Error:", err)
    return NextResponse.json({ ok: false, error: err?.message || "Failed to load reality profile" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const merchant = await getAuthenticatedMerchant()
    if (!merchant) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 })
    }

    const primaryCategoryId = typeof body.primaryCategoryId === "string" ? body.primaryCategoryId.trim() : ""
    const businessFormatTag = typeof body.businessFormatTag === "string" ? body.businessFormatTag.trim() : ""
    const localityPrimary = typeof body.localityPrimary === "string" ? body.localityPrimary.trim() : ""
    const city = typeof body.city === "string" ? body.city.trim() : ""
    const landmarkAnchor = typeof body.landmarkAnchor === "string" && body.landmarkAnchor.trim()
      ? body.landmarkAnchor.trim().slice(0, 120)
      : null

    if (!primaryCategoryId || !businessFormatTag || !localityPrimary || !city) {
      return NextResponse.json(
        { ok: false, error: "primaryCategoryId, businessFormatTag, localityPrimary, and city are required" },
        { status: 400 }
      )
    }

    const geoKeywords = sanitizeStringList(body.geoKeywords, 5, 100)
    const geoInjectionRate = clampNumber(body.geoInjectionRate, 0.0, 0.6, 0.4)
    const verifiedPerks = sanitizeStringList(body.verifiedPerks, 15, 120)
    const forbiddenClaims = sanitizeStringList(body.forbiddenClaims, 30, 120)
    const dailyVelocityCap = Math.round(clampNumber(body.dailyVelocityCap, 3, 50, 15))

    const rawOfferings = Array.isArray(body.offerings) ? body.offerings.slice(0, 15) : []
    const cleanOfferings = rawOfferings
      .filter((o: any) => o && typeof o.displayName === "string" && o.displayName.trim().length > 0)
      .map((o: any, idx: number) => ({
        displayName: o.displayName.trim().slice(0, 100),
        subType: typeof o.subType === "string" && o.subType.trim() ? o.subType.trim().slice(0, 60) : primaryCategoryId,
        seoKeyword: typeof o.seoKeyword === "string" && o.seoKeyword.trim() ? o.seoKeyword.trim().slice(0, 100) : o.displayName.trim().slice(0, 100),
        disallowedTermsJson: JSON.stringify(sanitizeStringList(o.disallowedTerms, 15, 60)),
        isActive: o.isActive !== false,
        sortOrder: typeof o.sortOrder === "number" ? o.sortOrder : idx,
      }))

    const result = await db.$transaction(async (tx) => {
      const upsertedProfile = await tx.merchantRealityProfile.upsert({
        where: { merchantId: merchant.id },
        create: {
          merchantId: merchant.id,
          primaryCategoryId,
          businessFormatTag,
          localityPrimary,
          city,
          landmarkAnchor,
          geoKeywordsJson: JSON.stringify(geoKeywords),
          geoInjectionRate,
          verifiedPerksJson: JSON.stringify(verifiedPerks),
          forbiddenClaimsJson: JSON.stringify(forbiddenClaims),
          dailyVelocityCap,
          isVerifiedByOwner: true,
        },
        update: {
          primaryCategoryId,
          businessFormatTag,
          localityPrimary,
          city,
          landmarkAnchor,
          geoKeywordsJson: JSON.stringify(geoKeywords),
          geoInjectionRate,
          verifiedPerksJson: JSON.stringify(verifiedPerks),
          forbiddenClaimsJson: JSON.stringify(forbiddenClaims),
          dailyVelocityCap,
          isVerifiedByOwner: true,
        },
      })

      if (Array.isArray(body.offerings)) {
        const keepNames = cleanOfferings.map((o) => o.displayName)
        await tx.merchantVerifiedOffering.deleteMany({
          where: {
            merchantId: merchant.id,
            ...(keepNames.length > 0 ? { displayName: { notIn: keepNames } } : {}),
          },
        })

        for (const off of cleanOfferings) {
          await tx.merchantVerifiedOffering.upsert({
            where: {
              merchantId_displayName: {
                merchantId: merchant.id,
                displayName: off.displayName,
              },
            },
            create: {
              merchantId: merchant.id,
              ...off,
            },
            update: {
              subType: off.subType,
              seoKeyword: off.seoKeyword,
              disallowedTermsJson: off.disallowedTermsJson,
              isActive: off.isActive,
              sortOrder: off.sortOrder,
            },
          })
        }
      }

      const offerings = await tx.merchantVerifiedOffering.findMany({
        where: { merchantId: merchant.id },
        orderBy: { sortOrder: "asc" },
      })

      return { profile: upsertedProfile, offerings }
    })

    return NextResponse.json({
      ok: true,
      profile: {
        ...result.profile,
        ...parseProfileJsonFields(result.profile),
      },
      offerings: result.offerings,
    })
  } catch (err: any) {
    console.error("[API reality-profile PUT] Error:", err)
    return NextResponse.json({ ok: false, error: err?.message || "Failed to save reality profile" }, { status: 500 })
  }
}
