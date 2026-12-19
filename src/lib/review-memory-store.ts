import { db } from "./db"
import {
  computePruneIds,
  extractNgrams,
  extractOpeningBigram,
  normalizeAndMask,
  parseProfileJsonFields,
  type LanguageMix,
  type LengthBucket,
  type MaskingContext,
  type MemorySnapshotRow,
  type QuotaHistoryRow,
} from "./review-memory-gate"

export interface MerchantRealityBundle {
  profile: {
    id: string
    merchantId: string
    primaryCategoryId: string
    businessFormatTag: string
    localityPrimary: string
    city: string
    landmarkAnchor: string | null
    geoInjectionRate: number
    dailyVelocityCap: number
    isVerifiedByOwner: boolean
  }
  parsed: {
    geoKeywords: string[]
    verifiedPerks: string[]
    forbiddenClaims: string[]
    languageMix: LanguageMix
  }
  offerings: Array<{
    id: string
    displayName: string
    subType: string
    seoKeyword: string
    disallowedTermsJson: string
  }>
}

export interface RecentReviewMemoryResult {
  snapshots: MemorySnapshotRow[]
  copiedQuotaRows: QuotaHistoryRow[]
}

export interface RecordServedReviewInput {
  offeringId?: string | null
  subType: string
  draftText: string
  language?: string
  hasGeoAnchor?: boolean
  engineUsed: string
  modelUsed: string
  maskContext?: MaskingContext
}

function safeParseArray(raw?: string | null): string[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []
  } catch {
    return []
  }
}

export function inferLengthBucket(text: string): LengthBucket {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  if (words <= 17) return "SHORT"
  if (words <= 40) return "MEDIUM"
  return "DETAILED"
}

/**
 * Fetches MerchantRealityProfile + active MerchantVerifiedOfferings.
 * SQLite Fail-Open: returns null on missing table, SQLITE_BUSY, or DB error.
 */
export async function getMerchantRealityBundle(merchantId: string): Promise<MerchantRealityBundle | null> {
  if (!merchantId) return null
  try {
    const row = await db.merchantRealityProfile.findUnique({
      where: { merchantId },
      include: {
        offerings: {
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          select: {
            id: true,
            displayName: true,
            subType: true,
            seoKeyword: true,
            disallowedTermsJson: true,
          },
        },
      },
    })
    if (!row) return null
    return {
      profile: {
        id: row.id,
        merchantId: row.merchantId,
        primaryCategoryId: row.primaryCategoryId,
        businessFormatTag: row.businessFormatTag,
        localityPrimary: row.localityPrimary,
        city: row.city,
        landmarkAnchor: row.landmarkAnchor,
        geoInjectionRate: row.geoInjectionRate,
        dailyVelocityCap: row.dailyVelocityCap,
        isVerifiedByOwner: row.isVerifiedByOwner,
      },
      parsed: parseProfileJsonFields(row),
      offerings: row.offerings,
    }
  } catch (err: any) {
    console.warn("[ReviewMemoryStore] getMerchantRealityBundle fail-open:", err?.message)
    return null
  }
}

/**
 * Fetches last 50 COPIED + last 24h SERVED logs for anti-spam gating & quota planning.
 * SQLite Fail-Open: returns empty arrays on any DB error.
 */
export async function getRecentReviewMemory(merchantId: string): Promise<RecentReviewMemoryResult> {
  if (!merchantId) return { snapshots: [], copiedQuotaRows: [] }
  try {
    const since24h = new Date(Date.now() - 24 * 3600 * 1000)

    const [copiedRows, servedRows] = await Promise.all([
      db.reviewMemoryLog.findMany({
        where: { merchantId, status: "COPIED" },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      db.reviewMemoryLog.findMany({
        where: {
          merchantId,
          status: "SERVED",
          createdAt: { gte: since24h },
        },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
    ])

    const toSnapshot = (r: any): MemorySnapshotRow => ({
      id: r.id,
      status: r.status,
      trigrams: safeParseArray(r.trigramsJson),
      fourgrams: safeParseArray(r.fourgramsJson),
      openingBigram: r.openingBigram || "",
      createdAt: r.createdAt,
    })

    const snapshots: MemorySnapshotRow[] = [
      ...copiedRows.map(toSnapshot),
      ...servedRows.map(toSnapshot),
    ]

    const copiedQuotaRows: QuotaHistoryRow[] = copiedRows.map((r: any) => ({
      openingBigram: r.openingBigram || "",
      lengthBucket: r.lengthBucket,
      hasGeoAnchor: Boolean(r.hasGeoAnchor),
      draftText: r.draftText,
      createdAt: r.createdAt,
    }))

    return { snapshots, copiedQuotaRows }
  } catch (err: any) {
    console.warn("[ReviewMemoryStore] getRecentReviewMemory fail-open:", err?.message)
    return { snapshots: [], copiedQuotaRows: [] }
  }
}

/**
 * Persists a SERVED review snapshot.
 * SQLite Fail-Open: returns null if profile missing, SQLITE_BUSY, or DB error.
 */
export async function recordServedReview(
  merchantId: string,
  payload: RecordServedReviewInput
): Promise<string | null> {
  if (!merchantId || !payload.draftText) return null
  try {
    const maskedNormalized = normalizeAndMask(payload.draftText, payload.maskContext || {})
    const trigrams = Array.from(extractNgrams(maskedNormalized, 3))
    const fourgrams = Array.from(extractNgrams(maskedNormalized, 4))
    const openingBigram = extractOpeningBigram(maskedNormalized)
    const lengthBucket = inferLengthBucket(payload.draftText)

    const created = await db.reviewMemoryLog.create({
      data: {
        merchantId,
        offeringId: payload.offeringId ?? null,
        subType: payload.subType || "general",
        draftText: payload.draftText,
        maskedNormalized,
        trigramsJson: JSON.stringify(trigrams),
        fourgramsJson: JSON.stringify(fourgrams),
        openingBigram,
        lengthBucket,
        language: payload.language || "hinglish",
        hasGeoAnchor: Boolean(payload.hasGeoAnchor),
        status: "SERVED",
        engineUsed: payload.engineUsed || "unknown",
        modelUsed: payload.modelUsed || "unknown",
      },
      select: { id: true },
    })

    return created.id
  } catch (err: any) {
    console.warn("[ReviewMemoryStore] recordServedReview fail-open:", err?.message)
    return null
  }
}

export interface MarkReviewCopiedInput {
  merchantId: string
  memoryLogId?: string | null
  copiedText: string
  offeringId?: string | null
  itemName?: string
  storeName?: string
  language?: string
  subType?: string
}

export interface MarkReviewCopiedResult {
  ok: boolean
  skipped?: boolean
  alreadyCopied?: boolean
  logId?: string | null
}

/**
 * Marks a SERVED log as COPIED (or creates a COPIED log if missing/expired),
 * recomputing exact n-grams & quota fields from the ACTUAL copiedText.
 * SQLite Fail-Open: never throws unhandled errors.
 */
export async function markReviewCopied(input: MarkReviewCopiedInput): Promise<MarkReviewCopiedResult> {
  if (process.env.REVIEW_V2_MEMORY_ENABLED !== "true") {
    return { ok: true, skipped: true }
  }
  const { merchantId, memoryLogId, copiedText, offeringId, itemName, storeName, language, subType } = input
  if (!merchantId || !copiedText?.trim()) {
    return { ok: false }
  }

  try {
    const bundle = await getMerchantRealityBundle(merchantId)
    const geoPhrases = bundle
      ? Array.from(
          new Set(
            [...bundle.parsed.geoKeywords, bundle.profile.localityPrimary, bundle.profile.city]
              .map((s) => s.trim())
              .filter(Boolean)
          )
        )
      : []

    const maskedNormalized = normalizeAndMask(copiedText, {
      itemName: itemName || undefined,
      storeName: storeName || undefined,
      geoPhrases,
    })
    const trigramsJson = JSON.stringify(Array.from(extractNgrams(maskedNormalized, 3)))
    const fourgramsJson = JSON.stringify(Array.from(extractNgrams(maskedNormalized, 4)))
    const openingBigram = extractOpeningBigram(maskedNormalized)
    const lengthBucket = inferLengthBucket(copiedText)
    const lowerText = copiedText.toLowerCase()
    const hasGeoAnchor = geoPhrases.some((gp) => lowerText.includes(gp.toLowerCase()))

    let savedLogId: string | null = null

    if (memoryLogId) {
      const existing = await db.reviewMemoryLog.findUnique({
        where: { id: memoryLogId },
        select: { id: true, merchantId: true, status: true },
      })

      if (existing && existing.merchantId === merchantId) {
        if (existing.status === "COPIED") {
          return { ok: true, alreadyCopied: true, logId: existing.id }
        }
        await db.reviewMemoryLog.update({
          where: { id: existing.id },
          data: {
            draftText: copiedText.trim(),
            maskedNormalized,
            trigramsJson,
            fourgramsJson,
            openingBigram,
            lengthBucket,
            hasGeoAnchor,
            status: "COPIED",
            ...(offeringId ? { offeringId } : {}),
            ...(language ? { language } : {}),
          },
        })
        savedLogId = existing.id
      }
    }

    if (!savedLogId) {
      const created = await db.reviewMemoryLog.create({
        data: {
          merchantId,
          offeringId: offeringId ?? null,
          subType: subType || bundle?.profile.primaryCategoryId || "general",
          draftText: copiedText.trim(),
          maskedNormalized,
          trigramsJson,
          fourgramsJson,
          openingBigram,
          lengthBucket,
          language: language || "hinglish",
          hasGeoAnchor,
          status: "COPIED",
          engineUsed: "client_copy",
          modelUsed: "client_copy",
        },
        select: { id: true },
      })
      savedLogId = created.id
    }

    if (offeringId) {
      await db.merchantVerifiedOffering.updateMany({
        where: { id: offeringId, merchantId },
        data: { selectedCount: { increment: 1 } },
      })
    }

    await pruneReviewMemory(merchantId)
    return { ok: true, logId: savedLogId }
  } catch (err: any) {
    console.warn("[ReviewMemoryStore] markReviewCopied fail-open:", err?.message)
    return { ok: false }
  }
}

/**
 * Enforces rolling 50-COPIED & 24h-SERVED retention cap for a merchant.
 * SQLite Fail-Open: returns 0 on DB error.
 */
export async function pruneReviewMemory(merchantId: string, nowMs: number = Date.now()): Promise<number> {
  if (!merchantId) return 0
  try {
    const rows = await db.reviewMemoryLog.findMany({
      where: { merchantId },
      select: { id: true, status: true, createdAt: true },
    })
    const idsToDelete = computePruneIds(rows, nowMs, 50, 24)
    if (idsToDelete.length === 0) return 0

    const res = await db.reviewMemoryLog.deleteMany({
      where: { id: { in: idsToDelete } },
    })
    return res.count
  } catch (err: any) {
    console.warn("[ReviewMemoryStore] pruneReviewMemory fail-open:", err?.message)
    return 0
  }
}
