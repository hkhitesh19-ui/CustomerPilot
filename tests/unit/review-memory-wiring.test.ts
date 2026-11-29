import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { db } from "@/lib/db"
import {
  getMerchantRealityBundle,
  getRecentReviewMemory,
  recordServedReview,
  markReviewCopied,
  pruneReviewMemory,
} from "@/lib/review-memory-store"
import { generateDynamicReviewDraft } from "@/lib/dynamic-review-engine"
import { extractNgrams, extractOpeningBigram, normalizeAndMask } from "@/lib/review-memory-gate"

describe("CustomerPilot V2 — DB Repository & Feature-Flagged Engine Wiring", () => {
  const origEnv = { ...process.env }

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    process.env = { ...origEnv }
  })

  // 1. SQLite Fail-Open Tests on review-memory-store.ts
  it("1. review-memory-store fails open cleanly when SQLite throws SQLITE_BUSY or missing table", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    vi.spyOn(db.merchantRealityProfile, "findUnique").mockRejectedValue(new Error("SQLITE_BUSY: database is locked"))
    vi.spyOn(db.reviewMemoryLog, "findMany").mockRejectedValue(new Error("no such table: ReviewMemoryLog"))
    vi.spyOn(db.reviewMemoryLog, "findUnique").mockRejectedValue(new Error("SQLITE_BUSY"))
    vi.spyOn(db.reviewMemoryLog, "create").mockRejectedValue(new Error("SQLITE_BUSY"))
    vi.spyOn(db.reviewMemoryLog, "update").mockRejectedValue(new Error("SQLITE_BUSY"))
    vi.spyOn(db.reviewMemoryLog, "deleteMany").mockRejectedValue(new Error("SQLITE_BUSY"))

    expect(await getMerchantRealityBundle("m_1")).toBeNull()
    expect(await getRecentReviewMemory("m_1")).toEqual({ snapshots: [], copiedQuotaRows: [] })
    expect(
      await recordServedReview("m_1", {
        subType: "optical_store",
        draftText: "Great blue-cut glasses.",
        engineUsed: "gemini",
        modelUsed: "gemini-3.1-flash-lite",
      })
    ).toBeNull()
    expect(await markReviewCopied({ merchantId: "m_1", memoryLogId: "log_1", copiedText: "Great blue-cut glasses." })).toEqual({ ok: false })
    expect(await pruneReviewMemory("m_1")).toBe(0)
  })

  // 2. Feature-Flag OFF: exact V1 parity (zero DB calls)
  it("2. Feature-Flag OFF (default) keeps exact V1 behavior with zero V2 DB calls", async () => {
    delete process.env.REVIEW_V2_MEMORY_ENABLED
    delete process.env.GEMINI_API_KEY
    process.env.AI_API_KEY = "test_groq_key"

    const findUniqueSpy = vi.spyOn(db.merchantRealityProfile, "findUnique")
    const createLogSpy = vi.spyOn(db.reviewMemoryLog, "create")

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                draft_1: "Bought blue-cut glasses for my daily coding work and they feel light.",
                draft_2: "Mere blue-cut glasses coding ke liye kaafi comfortable hain.",
                draft_3: "Light blue-cut glasses for laptop work.",
              }),
            },
          },
        ],
      }),
    } as any)

    const res = await generateDynamicReviewDraft({
      merchantId: "m_opt_1",
      businessCategory: "optical_store",
      merchantName: "Alfa Opticals",
      productName: "Blue-cut glasses",
    })

    expect(res.engine_used).toBe("groq")
    expect(res.memoryLogId).toBeUndefined()
    expect(findUniqueSpy).not.toHaveBeenCalled()
    expect(createLogSpy).not.toHaveBeenCalled()
  })

  // 3. Feature-Flag ON: detects Gate B collision, retries with AVOID PHRASES, and persists SERVED log
  it("3. Feature-Flag ON retries when Gate B rejects duplicate 4-gram and records SERVED log on pass", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    delete process.env.GEMINI_API_KEY
    process.env.AI_API_KEY = "test_groq_key"

    const dupPhrase = "explained every single step calmly before starting"
    const maskedHist = normalizeAndMask(dupPhrase, { itemName: "root canal", storeName: "Smile Studio" })

    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce({
      id: "prof_1",
      merchantId: "m_dental_1",
      primaryCategoryId: "dental_clinic",
      businessFormatTag: "clinic",
      localityPrimary: "Alkapuri",
      city: "Vadodara",
      landmarkAnchor: null,
      geoKeywordsJson: '["Alkapuri", "Alkapuri, Vadodara"]',
      geoInjectionRate: 0.4,
      verifiedPerksJson: '["sterilized instruments"]',
      forbiddenClaimsJson: '["24/7"]',
      languageMixJson: '{"hinglish":55,"english":35,"regional":10}',
      dailyVelocityCap: 15,
      isVerifiedByOwner: true,
      offerings: [],
    } as any)

    vi.spyOn(db.reviewMemoryLog, "findMany")
      .mockResolvedValueOnce([
        {
          id: "old_1",
          status: "COPIED",
          trigramsJson: JSON.stringify(Array.from(extractNgrams(maskedHist, 3))),
          fourgramsJson: JSON.stringify(Array.from(extractNgrams(maskedHist, 4))),
          openingBigram: extractOpeningBigram(maskedHist),
          lengthBucket: "MEDIUM",
          hasGeoAnchor: false,
          draftText: dupPhrase,
          createdAt: new Date(),
        },
      ] as any)
      .mockResolvedValueOnce([] as any)

    const createSpy = vi.spyOn(db.reviewMemoryLog, "create").mockResolvedValueOnce({ id: "served_log_99" } as any)

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  // Collides on 4-gram from dupPhrase
                  draft_1: "Doctor explained every single step calmly before starting my painless root canal in Alkapuri.",
                  draft_2: "Mera root canal bina dard ke complete hua.",
                  draft_3: "Comfortable root canal visit.",
                }),
              },
            },
          ],
        }),
      } as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  // Fresh phrasing passes Gate A/B/C/D
                  draft_1: "Visited Smile Studio in Alkapuri for a painless root canal and felt completely at ease.",
                  draft_2: "Mera root canal bilkul comfortable aur hygienic setup me hua.",
                  draft_3: "Smooth painless root canal experience.",
                }),
              },
            },
          ],
        }),
      } as any)

    const res = await generateDynamicReviewDraft({
      merchantId: "m_dental_1",
      businessCategory: "dental_clinic",
      merchantName: "Smile Studio",
      productName: "root canal",
    })

    expect(fetchSpy).toHaveBeenCalledTimes(2)
    const secondCallBody = JSON.parse((fetchSpy.mock.calls[1]?.[1] as any)?.body || "{}")
    const secondPrompt = secondCallBody.messages?.[1]?.content || ""
    expect(secondPrompt).toContain("AVOID PHRASES")
    expect(secondPrompt).toContain("explained every single step")
    expect(res.draft1).toContain("Alkapuri")
    expect(res.memoryLogId).toBe("served_log_99")
    expect(createSpy).toHaveBeenCalledTimes(1)
  })

  // 3b. Hard max-attempt cap (never infinite-loops when all attempts fail anti-spam gate)
  it("3b. terminates cleanly at max 3 attempts (1 + 2 retries) and fails open if all LLM attempts collide", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    delete process.env.GEMINI_API_KEY
    process.env.AI_API_KEY = "test_groq_key"

    const dupPhrase = "explained every single step calmly before starting"
    const maskedHist = normalizeAndMask(dupPhrase, { itemName: "root canal", storeName: "Smile Studio" })

    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValueOnce(null)
    vi.spyOn(db.reviewMemoryLog, "findMany")
      .mockResolvedValueOnce([
        {
          id: "old_cap_1",
          status: "COPIED",
          trigramsJson: JSON.stringify(Array.from(extractNgrams(maskedHist, 3))),
          fourgramsJson: JSON.stringify(Array.from(extractNgrams(maskedHist, 4))),
          openingBigram: extractOpeningBigram(maskedHist),
          lengthBucket: "MEDIUM",
          hasGeoAnchor: false,
          draftText: dupPhrase,
          createdAt: new Date(),
        },
      ] as any)
      .mockResolvedValueOnce([] as any)
    vi.spyOn(db.reviewMemoryLog, "create").mockResolvedValueOnce({ id: "cap_log_1" } as any)

    const collidingPayload = {
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                draft_1: "Doctor explained every single step calmly before starting my root canal.",
                draft_2: "Mera root canal comfortable tha.",
                draft_3: "Smooth root canal.",
              }),
            },
          },
        ],
      }),
    } as any

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(collidingPayload)
      .mockResolvedValueOnce(collidingPayload)
      .mockResolvedValueOnce(collidingPayload)

    const res = await generateDynamicReviewDraft({
      merchantId: "m_dental_cap",
      businessCategory: "dental_clinic",
      merchantName: "Smile Studio",
      productName: "root canal",
    })

    expect(fetchSpy).toHaveBeenCalledTimes(3)
    expect(res.draft1).toContain("root canal")
    expect(res.memoryLogId).toBe("cap_log_1")
  })

  // 4. Feature-Flag ON + DB error -> fail-open still returns valid drafts
  it("4. Feature-Flag ON fails open cleanly when DB throws during draft generation", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    delete process.env.GEMINI_API_KEY
    process.env.AI_API_KEY = "test_groq_key"

    vi.spyOn(db.merchantRealityProfile, "findUnique").mockRejectedValueOnce(new Error("no such table"))
    vi.spyOn(db.reviewMemoryLog, "findMany").mockRejectedValueOnce(new Error("no such table"))
    vi.spyOn(db.reviewMemoryLog, "create").mockRejectedValueOnce(new Error("no such table"))

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                draft_1: "Got a clean skin fade haircut at Urban Cut today.",
                draft_2: "Mera skin fade haircut bahut neat aur sharp hua.",
                draft_3: "Sharp skin fade haircut.",
              }),
            },
          },
        ],
      }),
    } as any)

    const res = await generateDynamicReviewDraft({
      merchantId: "m_salon_1",
      businessCategory: "salon_men",
      merchantName: "Urban Cut Men's Salon",
      productName: "Skin fade haircut",
    })

    expect(res.engine_used).toBe("groq")
    expect(res.draft1).toContain("skin fade")
    expect(res.memoryLogId).toBeNull()
  })

  // 5. 10 non-bakery niche leakage check with REVIEW_V2_MEMORY_ENABLED=true (Tier-3 fallback mode)
  it("5. maintains zero bakery/cake leakage across 10 non-bakery niches when REVIEW_V2_MEMORY_ENABLED=true", async () => {
    process.env.REVIEW_V2_MEMORY_ENABLED = "true"
    delete process.env.GEMINI_API_KEY
    delete process.env.AI_API_KEY

    vi.spyOn(db.merchantRealityProfile, "findUnique").mockResolvedValue(null)
    vi.spyOn(db.reviewMemoryLog, "findMany").mockResolvedValue([])
    vi.spyOn(db.reviewMemoryLog, "create").mockResolvedValue({ id: "log_t3" } as any)

    const niches = [
      { cat: "dental_clinic", name: "Smile Studio", item: "root canal" },
      { cat: "salon_men", name: "Urban Cut Men's Salon", item: "skin fade haircut" },
      { cat: "beauty_parlour", name: "Glow & Glam Parlour", item: "eyebrow threading" },
      { cat: "gym", name: "IronPulse Fitness", item: "personal training" },
      { cat: "cafe", name: "BrewCraft Coffee", item: "pour over coffee" },
      { cat: "car_wash", name: "Sparkle Auto Detailing", item: "snow foam wash" },
      { cat: "optical_store", name: "Alfa Opticals", item: "blue-cut glasses" },
      { cat: "pet_clinic", name: "Maw & Paw Vet Clinic", item: "puppy vaccination" },
      { cat: "saree_palace", name: "Shreenath Silk Palace", item: "Kanjivaram saree" },
      { cat: "saas_agency", name: "CustomerPilot", item: "WhatsApp loyalty wallet" },
    ]

    for (const n of niches) {
      const res = await generateDynamicReviewDraft({
        merchantId: `m_${n.cat}`,
        businessCategory: n.cat,
        merchantName: n.name,
        productName: n.item,
      })
      const joined = `${res.draft1} ${res.draft2} ${res.draft3}`
      expect(joined).not.toMatch(/\b(cake|bakery|baking|pastry|pastries|eggless|frosting|fondant)\b/i)
    }
  })
})
