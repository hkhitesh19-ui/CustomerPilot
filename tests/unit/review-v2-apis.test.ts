import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { markReviewCopied } from "@/lib/review-memory-store"
import { POST as markCopiedPost } from "@/app/api/reviews/mark-copied/route"
import { GET as getRealityProfile, PUT as putRealityProfile } from "@/app/api/merchant/reality-profile/route"
import * as apiHelpers from "@/lib/api"

describe("CustomerPilot V2 — Commit 3A Backend APIs & Mark-Copied Accuracy", () => {
  const origEnv = { ...process.env }

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    process.env = { ...origEnv }
  })

  // ─── 1-5: markReviewCopied & POST /api/reviews/mark-copied ─────────────────

  it("1. markReviewCopied recomputes n-grams & lengthBucket from actual draft2/draft3 copiedText (overwriting draft1)", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce({
      id: "prof_1",
      merchantId: "m_opt",
      primaryCategoryId: "optical_store",
      businessFormatTag: "retail",
      localityPrimary: "Manjalpur",
      city: "Vadodara",
      landmarkAnchor: null,
      geoKeywordsJson: '["Manjalpur"]',
      geoInjectionRate: 0.4,
      verifiedPerksJson: "[]",
      forbiddenClaimsJson: "[]",
      languageMixJson: '{"hinglish":55,"english":35,"regional":10}',
      dailyVelocityCap: 15,
      isVerifiedByOwner: true,
      offerings: [],
    } as any)

    vi.spyOn(db.reviewMemoryLog, "findUnique").mockResolvedValueOnce({
      id: "log_d1",
      merchantId: "m_opt",
      status: "SERVED",
    } as any)

    const updateSpy = vi.spyOn(db.reviewMemoryLog, "update").mockResolvedValueOnce({ id: "log_d1" } as any)
    vi.spyOn(db.merchantVerifiedOffering, "updateMany").mockResolvedValueOnce({ count: 1 } as any)
    vi.spyOn(db.reviewMemoryLog, "findMany").mockResolvedValueOnce([] as any)

    const actualDraft2 = "Staff patiently showed lightweight glasses in Manjalpur for my daily laptop work"
    const res = await markReviewCopied({
      merchantId: "m_opt",
      memoryLogId: "log_d1",
      copiedText: actualDraft2,
      offeringId: "off_1",
      itemName: "lightweight glasses",
      storeName: "Alfa Opticals",
    })

    expect(res).toEqual({ ok: true, logId: "log_d1" })
    expect(updateSpy).toHaveBeenCalledTimes(1)
    const updateData = updateSpy.mock.calls[0][0].data as any
    expect(updateData.draftText).toBe(actualDraft2)
    expect(updateData.status).toBe("COPIED")
    expect(updateData.hasGeoAnchor).toBe(true)
    expect(updateData.lengthBucket).toBe("SHORT")
    expect(updateData.maskedNormalized).toContain("__ITEM__")
    expect(updateData.maskedNormalized).toContain("__LOC__")
  })

  it("2. markReviewCopied is idempotent: second call on already-COPIED log does NOT double-increment selectedCount", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce(null)
    vi.spyOn(db.reviewMemoryLog, "findUnique").mockResolvedValueOnce({
      id: "log_done",
      merchantId: "m_opt",
      status: "COPIED",
    } as any)
    const incSpy = vi.spyOn(db.merchantVerifiedOffering, "updateMany")

    const res = await markReviewCopied({
      merchantId: "m_opt",
      memoryLogId: "log_done",
      copiedText: "Great eyewear frames and quick fitting.",
      offeringId: "off_1",
    })

    expect(res).toEqual({ ok: true, alreadyCopied: true, logId: "log_done" })
    expect(incSpy).not.toHaveBeenCalled()
  })

  it("3. markReviewCopied with memoryLogId=null creates a fresh COPIED row and triggers 50-row pruning", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce(null)
    const createSpy = vi.spyOn(db.reviewMemoryLog, "create").mockResolvedValueOnce({ id: "new_copied_1" } as any)
    const rows52 = Array.from({ length: 52 }, (_, i) => ({
      id: `r_${i}`,
      status: "COPIED",
      createdAt: new Date(1000 + i * 100),
    }))
    vi.spyOn(db.reviewMemoryLog, "findMany").mockResolvedValueOnce(rows52 as any)
    const deleteSpy = vi.spyOn(db.reviewMemoryLog, "deleteMany").mockResolvedValueOnce({ count: 2 } as any)

    const res = await markReviewCopied({
      merchantId: "m_opt",
      memoryLogId: null,
      copiedText: "Bought blue-cut glasses and they feel super light on eyes.",
    })

    expect(res).toEqual({ ok: true, logId: "new_copied_1" })
    expect(createSpy).toHaveBeenCalledTimes(1)
    expect(deleteSpy).toHaveBeenCalledWith({ where: { id: { in: ["r_1", "r_0"] } } })
  })

  it("4. POST /api/reviews/mark-copied rejects empty/short/oversized copiedText with HTTP 400", async () => {
    const reqShort = new NextRequest("http://localhost/api/reviews/mark-copied", {
      method: "POST",
      body: JSON.stringify({ merchantId: "m_1", copiedText: "too short" }),
    })
    const resShort = await markCopiedPost(reqShort)
    expect(resShort.status).toBe(400)

    const reqBig = new NextRequest("http://localhost/api/reviews/mark-copied", {
      method: "POST",
      body: JSON.stringify({ merchantId: "m_1", copiedText: "a".repeat(4500) }),
    })
    const resBig = await markCopiedPost(reqBig)
    expect(resBig.status).toBe(400)
  })

  it("5. POST /api/reviews/mark-copied skips DB calls cleanly when REVIEW_V2_MEMORY_ENABLED is OFF", async () => {
    delete process.env.REVIEW_V2_MEMORY_ENABLED
    const findMerchantSpy = vi.spyOn(db.merchant, "findUnique")

    const req = new NextRequest("http://localhost/api/reviews/mark-copied", {
      method: "POST",
      body: JSON.stringify({ merchantId: "m_1", copiedText: "Very smooth experience and helpful staff." }),
    })
    const res = await markCopiedPost(req)
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json).toEqual({ ok: true, skipped: true })
    expect(findMerchantSpy).not.toHaveBeenCalled()
  })

  it("6. POST /api/reviews/mark-copied fails open with HTTP 200 when merchant is not found", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    vi.spyOn(db.merchant, "findUnique").mockResolvedValueOnce(null)

    const req = new NextRequest("http://localhost/api/reviews/mark-copied", {
      method: "POST",
      body: JSON.stringify({ merchantId: "m_missing", copiedText: "Very smooth experience and helpful staff." }),
    })
    const res = await markCopiedPost(req)
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json).toEqual({ ok: false, reason: "merchant_not_found" })
  })

  // ─── 7-12: GET & PUT /api/merchant/reality-profile ─────────────────────────

  it("7. GET /api/merchant/reality-profile returns HTTP 401 when unauthenticated", async () => {
    vi.spyOn(apiHelpers, "getAuthenticatedMerchant").mockResolvedValueOnce(null as any)
    const res = await getRealityProfile()
    expect(res.status).toBe(401)
  })

  it("8. PUT /api/merchant/reality-profile returns HTTP 401 when unauthenticated", async () => {
    vi.spyOn(apiHelpers, "getAuthenticatedMerchant").mockResolvedValueOnce(null as any)
    const req = new NextRequest("http://localhost/api/merchant/reality-profile", {
      method: "PUT",
      body: JSON.stringify({ primaryCategoryId: "optical_store" }),
    })
    const res = await putRealityProfile(req)
    expect(res.status).toBe(401)
  })

  it("9. GET /api/merchant/reality-profile returns profile: null and offerings: [] cleanly if unconfigured", async () => {
    vi.spyOn(apiHelpers, "getAuthenticatedMerchant").mockResolvedValueOnce({ id: "m_auth_1" } as any)
    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce(null)

    const res = await getRealityProfile()
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.profile).toBeNull()
    expect(json.offerings).toEqual([])
    expect(json.memoryStats.copiedCount).toBe(0)
  })

  it("10. GET /api/merchant/reality-profile computes memoryStats (geoRateLast10 & lengthMixLast10)", async () => {
    vi.spyOn(apiHelpers, "getAuthenticatedMerchant").mockResolvedValueOnce({ id: "m_auth_1" } as any)
    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce({
      id: "prof_1",
      merchantId: "m_auth_1",
      geoKeywordsJson: '["Manjalpur"]',
      verifiedPerksJson: '["Free cleaning"]',
      forbiddenClaimsJson: '["24/7"]',
      languageMixJson: '{"hinglish":55,"english":35,"regional":10}',
      offerings: [{ id: "o1", displayName: "Blue-cut glasses" }],
    } as any)
    vi.spyOn(db.reviewMemoryLog, "count").mockResolvedValueOnce(12)
    vi.spyOn(db.reviewMemoryLog, "findMany").mockResolvedValueOnce([
      { hasGeoAnchor: true, lengthBucket: "SHORT" },
      { hasGeoAnchor: true, lengthBucket: "MEDIUM" },
      { hasGeoAnchor: false, lengthBucket: "DETAILED" },
      { hasGeoAnchor: false, lengthBucket: "MEDIUM" },
    ] as any)

    const res = await getRealityProfile()
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.memoryStats.copiedCount).toBe(12)
    expect(json.memoryStats.geoRateLast10).toBe(0.5)
    expect(json.memoryStats.lengthMixLast10).toEqual({ SHORT: 1, MEDIUM: 2, DETAILED: 1 })
  })

  it("11. PUT /api/merchant/reality-profile clamps geoInjectionRate, dailyVelocityCap, array caps, and ignores spoofed merchantId", async () => {
    vi.spyOn(apiHelpers, "getAuthenticatedMerchant").mockResolvedValueOnce({ id: "m_auth_1" } as any)

    let capturedProfileWhere: any = null
    let capturedCreateData: any = null
    vi.spyOn(db, "$transaction").mockImplementationOnce(async (cb: any) => {
      const tx = {
        merchantRealityProfile: {
          upsert: vi.fn(async (args: any) => {
            capturedProfileWhere = args.where
            capturedCreateData = args.create
            return { id: "prof_1", ...args.create }
          }),
        },
        merchantVerifiedOffering: {
          deleteMany: vi.fn(async () => ({ count: 0 })),
          upsert: vi.fn(async () => ({})),
          findMany: vi.fn(async () => []),
        },
      }
      return cb(tx)
    })

    const req = new NextRequest("http://localhost/api/merchant/reality-profile", {
      method: "PUT",
      body: JSON.stringify({
        merchantId: "m_OTHER_SPOOFED",
        primaryCategoryId: "optical_store",
        businessFormatTag: "retail",
        localityPrimary: "Manjalpur",
        city: "Vadodara",
        geoKeywords: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"],
        geoInjectionRate: 0.99,
        dailyVelocityCap: 200,
        verifiedPerks: Array.from({ length: 20 }, (_, i) => `perk_${i}`),
        forbiddenClaims: Array.from({ length: 35 }, (_, i) => `ban_${i}`),
        offerings: Array.from({ length: 18 }, (_, i) => ({ displayName: `Item ${i}` })),
      }),
    })

    const res = await putRealityProfile(req)
    expect(res.status).toBe(200)
    expect(capturedProfileWhere).toEqual({ merchantId: "m_auth_1" })
    expect(capturedCreateData.merchantId).toBe("m_auth_1")
    expect(capturedCreateData.geoInjectionRate).toBe(0.6)
    expect(capturedCreateData.dailyVelocityCap).toBe(50)
    expect(capturedCreateData.isVerifiedByOwner).toBe(true)
    expect(JSON.parse(capturedCreateData.geoKeywordsJson)).toHaveLength(5)
    expect(JSON.parse(capturedCreateData.verifiedPerksJson)).toHaveLength(15)
    expect(JSON.parse(capturedCreateData.forbiddenClaimsJson)).toHaveLength(30)
  })

  it("12. PUT /api/merchant/reality-profile returns HTTP 400 when required fields are missing", async () => {
    vi.spyOn(apiHelpers, "getAuthenticatedMerchant").mockResolvedValueOnce({ id: "m_auth_1" } as any)
    const req = new NextRequest("http://localhost/api/merchant/reality-profile", {
      method: "PUT",
      body: JSON.stringify({ primaryCategoryId: "optical_store" }),
    })
    const res = await putRealityProfile(req)
    expect(res.status).toBe(400)
  })
})
