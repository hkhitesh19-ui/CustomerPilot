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

  it("fireMarkCopiedKeepalive deduplicates repeated clicks for the same memoryLogId", () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = fetchMock as any

    const ref = { current: "log_123" as string | null }
    const sent = fireMarkCopiedKeepalive(
      {
        merchantId: "m_1",
        memoryLogId: "log_123",
        selectedDraftIndex: 1,
        copiedText: "Great service!",
      },
      ref
    )

    expect(sent).toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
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

  it("GET /api/reviews/dynamic-draft forwards vibeChip, offeringId, and returns memoryLogId", async () => {
    mockMerchantFindUnique.mockResolvedValue({
      id: "m_1",
      name: "Sunrise Bakery",
      businessType: "Bakery",
      category: "Bakery",
      city: "Surat",
      address: "Adajan, Surat",
      keywordProfile: null,
    })
    mockMenuFindMany.mockResolvedValue([{ name: "Croissant" }])
    mockGenerateDynamicReviewDraft.mockResolvedValue({
      draft1: "Draft one",
      draft2: "Draft two",
      draft3: "Draft three",
      memoryLogId: "mem_999",
    })

    const req = new NextRequest(
      "http://localhost:3000/api/reviews/dynamic-draft?m=m_1&product=Croissant&offeringId=off_1&vibeChip=Fresh%20%2F%20Quality"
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
        productName: "Croissant (Fresh / Quality)",
      })
    )
  })
})
