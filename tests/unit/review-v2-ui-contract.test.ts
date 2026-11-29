import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { NextRequest } from "next/server"
import {
  buildOwnerWhatsAppShieldUrl,
  fireMarkCopiedKeepalive,
  V2_VIBE_CHIPS,
} from "@/components/review/V2MicroContextBar"

const { mockMerchantFindUnique, mockCustomerFindUnique, mockMenuFindMany, mockGenerateDynamicReviewDraft } = vi.hoisted(() => ({
  mockMerchantFindUnique: vi.fn(),
  mockCustomerFindUnique: vi.fn(),
  mockMenuFindMany: vi.fn(),
  mockGenerateDynamicReviewDraft: vi.fn(),
}))

vi.mock("@/lib/db", () => ({
  db: {
    merchant: { findUnique: mockMerchantFindUnique },
    customer: { findUnique: mockCustomerFindUnique },
    menuItem: { findMany: mockMenuFindMany },
  },
}))

vi.mock("@/lib/dynamic-review-engine", () => ({
  generateDynamicReviewDraft: mockGenerateDynamicReviewDraft,
}))

import { GET as dynamicDraftGET } from "@/app/api/reviews/dynamic-draft/route"

describe("Review V2 UI Contract & Helpers", () => {
  const originalFetch = globalThis.fetch

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
  })

  it("fireMarkCopiedKeepalive sends keepalive POST with selectedDraftIndex 1/2/3 and actual draft text", () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = fetchMock as any

    const ref = { current: null as string | null }
    const sent = fireMarkCopiedKeepalive(
      {
        merchantId: "m_1",
        memoryLogId: "log_123",
        offeringId: "off_9",
        selectedDraftIndex: 2,
        copiedText: "Loved the fresh pastry and warm counter service.",
      },
      ref
    )

    expect(sent).toBe(true)
    expect(ref.current).toBe("log_123")
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe("/api/reviews/mark-copied")
    expect(init.method).toBe("POST")
    expect(init.keepalive).toBe(true)
    const body = JSON.parse(init.body)
    expect(body).toEqual({
      merchantId: "m_1",
      memoryLogId: "log_123",
      offeringId: "off_9",
      selectedDraftIndex: 2,
      copiedText: "Loved the fresh pastry and warm counter service.",
    })
  })

  it("fireMarkCopiedKeepalive deduplicates repeated clicks both with memoryLogId and when memoryLogId is null", () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = fetchMock as any

    const refWithId = { current: "log_123" as string | null }
    const sentWithId = fireMarkCopiedKeepalive(
      {
        merchantId: "m_1",
        memoryLogId: "log_123",
        selectedDraftIndex: 1,
        copiedText: "Great service!",
      },
      refWithId
    )
    expect(sentWithId).toBe(false)

    const refNullId = { current: null as string | null }
    const firstNull = fireMarkCopiedKeepalive(
      {
        merchantId: "m_1",
        memoryLogId: null,
        selectedDraftIndex: 1,
        copiedText: "Fresh chocolate truffle cake!",
      },
      refNullId
    )
    const secondNull = fireMarkCopiedKeepalive(
      {
        merchantId: "m_1",
        memoryLogId: null,
        selectedDraftIndex: 1,
        copiedText: "Fresh chocolate truffle cake!",
      },
      refNullId
    )
    expect(firstNull).toBe(true)
    expect(secondNull).toBe(false)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("fireMarkCopiedKeepalive returns false safely when merchantId or copiedText is missing", () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = fetchMock as any

    expect(
      fireMarkCopiedKeepalive({
        merchantId: "",
        memoryLogId: null,
        selectedDraftIndex: 1,
        copiedText: "Great service!",
      })
    ).toBe(false)

    expect(
      fireMarkCopiedKeepalive({
        merchantId: "m_1",
        memoryLogId: "log_abc",
        selectedDraftIndex: 3,
        copiedText: "   ",
      })
    ).toBe(false)

    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("buildOwnerWhatsAppShieldUrl normalizes 10-digit Indian and E.164 numbers and rejects invalid values", () => {
    const tenDigit = buildOwnerWhatsAppShieldUrl("98765 43210", "Demo Store")
    expect(tenDigit).toContain("https://wa.me/919876543210?text=")
    expect(tenDigit).toContain(encodeURIComponent("Demo Store"))

    const withPrefix = buildOwnerWhatsAppShieldUrl("+91 98250-11223", "Test Clinic")
    expect(withPrefix).toContain("https://wa.me/919825011223?text=")

    expect(buildOwnerWhatsAppShieldUrl("")).toBeNull()
    expect(buildOwnerWhatsAppShieldUrl(null)).toBeNull()
    expect(buildOwnerWhatsAppShieldUrl("12345")).toBeNull()
  })

  it("exposes 4 concise policy-safe vibe chips", () => {
    expect(V2_VIBE_CHIPS).toEqual([
      "Fresh / Quality",
      "Polite Staff",
      "Clean & Hygienic",
      "Quick Service",
    ])
  })

  it("GET /api/reviews/dynamic-draft keeps productName strictly pure (never appends vibeChip) and passes customerVibe separately", async () => {
    mockMerchantFindUnique.mockResolvedValue({
      id: "m_1",
      name: "Cake Connection",
      businessType: "Bakery",
      category: "Bakery",
      city: "Vadodara",
      address: "Alkapuri, Vadodara",
      keywordProfile: null,
    })
    mockMenuFindMany.mockResolvedValue([{ name: "Dutch Chocolate Truffle Cake" }])
    mockGenerateDynamicReviewDraft.mockResolvedValue({
      draft1: "Draft one",
      draft2: "Draft two",
      draft3: "Draft three",
      memoryLogId: "mem_999",
    })

    const req = new NextRequest(
      "http://localhost:3000/api/reviews/dynamic-draft?m=m_1&product=Dutch%20Chocolate%20Truffle%20Cake&offeringId=off_1&vibeChip=Polite%20Staff"
    )
    const res = await dynamicDraftGET(req)
    expect(res.status).toBe(200)
    const json = await res.json()

    expect(json.success).toBe(true)
    expect(json.memoryLogId).toBe("mem_999")
    expect(json.offeringId).toBe("off_1")
    expect(mockGenerateDynamicReviewDraft).toHaveBeenCalledWith(
      expect.objectContaining({
        merchantId: "m_1",
        productName: "Dutch Chocolate Truffle Cake",
        customerVibe: "Polite Staff",
      })
    )
  })

  it("dynamic-review-engine keeps Requested Focal Item pure while injecting customerVibe hint into LLM prompt", async () => {
    const prevGemini = process.env.GEMINI_API_KEY
    const prevAiKey = process.env.AI_API_KEY
    process.env.GEMINI_API_KEY = ""
    process.env.AI_API_KEY = "test-groq-key"

    let capturedPrompt = ""
    globalThis.fetch = vi.fn().mockImplementation(async (_url: string, init?: RequestInit) => {
      const payload = JSON.parse(String(init?.body || "{}"))
      capturedPrompt = payload?.messages?.[1]?.content || payload?.messages?.[0]?.content || ""
      return {
        ok: true,
        status: 200,
        json: async () => ({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  draft_1: "Picked up Dutch Chocolate Truffle Cake from Cake Connection and loved the polite staff.",
                  draft_2: "Cake Connection ka truffle cake fresh tha aur staff bhi bahut polite tha.",
                  draft_3: "Loved the truffle cake and polite staff at Cake Connection.",
                }),
              },
            },
          ],
        }),
      }
    }) as any

    try {
      const actualEngine = await vi.importActual<typeof import("@/lib/dynamic-review-engine")>(
        "@/lib/dynamic-review-engine"
      )
      await actualEngine.generateDynamicReviewDraft({
        businessCategory: "Bakery",
        productName: "Dutch Chocolate Truffle Cake",
        customerVibe: "Polite Staff",
        merchantName: "Cake Connection",
        merchantCity: "Vadodara",
      })

      expect(capturedPrompt).toContain('Requested Focal Item: "Dutch Chocolate Truffle Cake"')
      expect(capturedPrompt).toContain("Optional customer visit highlight to weave in naturally if relevant: Polite Staff")
      expect(capturedPrompt).not.toContain("Dutch Chocolate Truffle Cake (Polite Staff)")
      expect(capturedPrompt).not.toContain("Dutch Chocolate Truffle Cake - Polite Staff")
    } finally {
      process.env.GEMINI_API_KEY = prevGemini
      process.env.AI_API_KEY = prevAiKey
    }
  })

  it("GET /api/reviews/dynamic-draft sanitizes newlines and caps customerVibe to 60 chars", async () => {
    mockMerchantFindUnique.mockResolvedValue({
      id: "m_1",
      name: "Cake Connection",
      businessType: "Bakery",
      category: "Bakery",
      city: "Vadodara",
      address: "Alkapuri, Vadodara",
      keywordProfile: null,
    })
    mockMenuFindMany.mockResolvedValue([{ name: "Dutch Chocolate Truffle Cake" }])
    mockGenerateDynamicReviewDraft.mockResolvedValue({
      draft1: "Draft one",
      draft2: "Draft two",
      draft3: "Draft three",
      memoryLogId: null,
    })

    const longVibe = "Polite\nStaff " + "x".repeat(80)
    const req = new NextRequest(
      `http://localhost:3000/api/reviews/dynamic-draft?m=m_1&product=Dutch%20Chocolate%20Truffle%20Cake&vibeChip=${encodeURIComponent(longVibe)}`
    )
    const res = await dynamicDraftGET(req)
    expect(res.status).toBe(200)
    const callArg = mockGenerateDynamicReviewDraft.mock.calls[0][0]
    expect(callArg.productName).toBe("Dutch Chocolate Truffle Cake")
    expect(callArg.customerVibe).not.toContain("\n")
    expect(callArg.customerVibe.length).toBeLessThanOrEqual(60)
  })
})
