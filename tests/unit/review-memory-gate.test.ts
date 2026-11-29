import { describe, it, expect } from "vitest"
import {
  normalizeAndMask,
  extractNgrams,
  extractOpeningBigram,
  evaluateAntiSpamGate,
  computeGenerationQuota,
  computePruneIds,
  parseStringArrayJson,
  parseLanguageMixJson,
  parseProfileJsonFields,
  type MemorySnapshotRow,
} from "@/lib/review-memory-gate"

function makeSnapshot(
  text: string,
  ctx: { itemName?: string; storeName?: string; geoPhrases?: string[] },
  status: "COPIED" | "SERVED" | "REJECTED_SPAM" = "COPIED",
  createdAt: number = Date.now()
): MemorySnapshotRow {
  const masked = normalizeAndMask(text, ctx)
  return {
    status,
    trigrams: Array.from(extractNgrams(masked, 3)),
    fourgrams: Array.from(extractNgrams(masked, 4)),
    openingBigram: extractOpeningBigram(masked),
    createdAt,
  }
}

describe("CustomerPilot V2 — Review Memory Gate & Quota Engine", () => {
  // 1-2: Entity masking (longest-first + regex-special chars)
  it("1. masks multi-word item, store, and geo phrases longest-first without partial corruption", () => {
    const out = normalizeAndMask(
      "Visited Alfa Opticals in Manjalpur, Vadodara for Blue-cut digital screen protection glasses.",
      {
        itemName: "Blue-cut digital screen protection glasses",
        storeName: "Alfa Opticals",
        geoPhrases: ["Manjalpur", "Manjalpur, Vadodara"],
      }
    )
    expect(out).toBe("visited __STORE__ in __LOC__ for __ITEM__")
  })

  it("2. safely escapes regex metacharacters like O3+ facial and 7-in-1 vaccination", () => {
    const out1 = normalizeAndMask("Tried O3+ facial at Glow & Glam today.", {
      itemName: "O3+ facial",
      storeName: "Glow & Glam",
    })
    expect(out1).toBe("tried __ITEM__ at __STORE__ today")

    const out2 = normalizeAndMask("Booked 7-in-1 vaccination for my puppy at Maw & Paw.", {
      itemName: "7-in-1 vaccination",
      storeName: "Maw & Paw",
    })
    expect(out2).toBe("booked __ITEM__ for my puppy at __STORE__")
  })

  // 3: Unicode NFKC & dash normalization
  it("3. normalizes Unicode NFKC and non-breaking hyphens (U+2011) and minus (U+2212) before n-gram extraction", () => {
    const a = normalizeAndMask("Got my blue\u2011cut glasses and full\u2212frame check.", {
      itemName: "blue-cut glasses",
    })
    const b = normalizeAndMask("Got my blue-cut glasses and full-frame check.", {
      itemName: "blue-cut glasses",
    })
    expect(a).toBe(b)
    expect(a).toBe("got my __ITEM__ and full frame check")
  })

  // 4: Zero false rejection when two different reviews share a long 5-word product name
  it("4. zero false rejection when two distinct reviews share a 5-word product name", () => {
    const ctx = {
      itemName: "Blue-cut digital screen protection glasses",
      storeName: "Alfa Opticals",
    }
    const r1 = makeSnapshot(
      "My eyes feel relaxed during late night coding after buying Blue-cut digital screen protection glasses.",
      ctx
    )
    const candidate =
      "Staff patiently helped me pick lightweight frames for Blue-cut digital screen protection glasses today."
    const res = evaluateAntiSpamGate(candidate, ctx, [r1])
    expect(res.passed).toBe(true)
    expect(res.overlapScore).toBeLessThan(0.30)
  })

  // 5: Short-vs-Long plagiarism catch (Szymkiewicz-Simpson = 1.00)
  it("5. catches 10-word draft copied verbatim inside a 50-word draft with Szymkiewicz-Simpson overlap = 1.00", () => {
    const ctx = { itemName: "truffle cake", storeName: "Cake Connection" }
    const shortCopied = "Fresh texture and rich taste made our family celebration memorable"
    const longCandidate =
      "Last weekend we planned a small surprise at home and picked up a truffle cake from Cake Connection. " +
      "Fresh texture and rich taste made our family celebration memorable and everyone at the dinner table asked where we got it from."
    const res = evaluateAntiSpamGate(longCandidate, ctx, [makeSnapshot(shortCopied, ctx, "COPIED")])
    expect(res.passed).toBe(false)
    expect(res.overlapScore).toBe(1)
  })

  // 6-7: Exact boundary tests for Gate A (0.29 pass vs 0.30 reject)
  it("6. Gate A passes when COPIED trigram overlap is 0.29 (< 0.30)", () => {
    const ctx = {}
    // 9 words => 7 trigrams; 2 non-contiguous shared trigrams (no 4-gram) => 2/7 = 0.2857 (< 0.30)
    const hist = makeSnapshot("a1 a2 a3 x1 b1 b2 b3 x2 x3", ctx, "COPIED")
    const cand = "a1 a2 a3 y1 b1 b2 b3 y2 y3 y4 y5 y6"
    const res = evaluateAntiSpamGate(cand, ctx, [hist])
    expect(res.overlapScore).toBeLessThan(0.30)
    expect(res.passed).toBe(true)
  })

  it("7. Gate A rejects when COPIED trigram overlap is >= 0.30", () => {
    const ctx = {}
    // 10 words => 8 trigrams; 3 shared trigrams => 3/8 = 0.375 >= 0.30
    // Specifically: 12 words => 10 trigrams; 3 shared trigrams => 3/10 = 0.30 exact
    const hist = makeSnapshot("alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu", ctx, "COPIED")
    const cand = "alpha beta gamma delta epsilon x1 x2 x3 x4 x5 x6 x7"
    // shared trigrams: alpha beta gamma, beta gamma delta, gamma delta epsilon = 3 / 10 = 0.30
    // (Note: 5-word overlap would trigger 4-gram too; let's split 3 trigrams non-contiguously so Gate A triggers without Gate B!)
    const hist2 = makeSnapshot("a1 a2 a3 a4 x1 x2 b1 b2 b3 b4 c1 c2", ctx, "COPIED")
    const cand2 = "a1 a2 a3 y1 y2 b1 b2 b3 y3 y4 c1 c2"
    // 12 words => 10 trigrams each. Wait: a1 a2 a3 (1), b1 b2 b3 (1) = 2/10. Add d1 d2 d3:
    const hist3 = makeSnapshot("a1 a2 a3 z1 b1 b2 b3 z2 c1 c2 c3 z3", ctx, "COPIED")
    const cand3 = "a1 a2 a3 q1 b1 b2 b3 q2 c1 c2 c3 q3"
    // 12 words => 10 trigrams; shared: a1 a2 a3, b1 b2 b3, c1 c2 c3 => 3/10 = 0.30, zero 4-grams!
    const res = evaluateAntiSpamGate(cand3, ctx, [hist3])
    expect(res.overlapScore).toBe(0.3)
    expect(res.passed).toBe(false)
    expect(res.gateTriggered).toBe("GATE_A_TRIGRAM")
  })

  // 8-9: Gate B 4-gram hard block + __ITEM__ exemption
  it("8. Gate B rejects when a masked 4-gram matches any historical 4-gram", () => {
    const ctx = {}
    // 11 words => 9 trigrams; shared 4-gram = 2 trigrams => 2/9 = 0.222 (< 0.30), so Gate B fires!
    const hist = makeSnapshot("doctor explained every step calmly before starting my dental root treatment", ctx, "COPIED")
    const cand = "yesterday we went there and doctor explained every step with full patience and zero rush at all"
    const res = evaluateAntiSpamGate(cand, ctx, [hist])
    expect(res.passed).toBe(false)
    expect(res.gateTriggered).toBe("GATE_B_FOURGRAM")
  })

  it("9. Gate B exempts 4-grams containing __ITEM__", () => {
    const ctx = { itemName: "truffle cake" }
    const fg = extractNgrams(normalizeAndMask("ordered the truffle cake for my sister", ctx), 4)
    expect(Array.from(fg).some((g) => g.includes("__ITEM__"))).toBe(false)

    // 11 tokens => 9 trigrams; only "ordered the __ITEM__" matches => 1/9 = 0.111 (< 0.30)
    const hist = makeSnapshot("ordered the truffle cake yesterday evening and my sister loved it", ctx, "COPIED")
    const cand = "ordered the truffle cake for an office party and everyone liked the texture"
    const res = evaluateAntiSpamGate(cand, ctx, [hist])
    expect(res.passed).toBe(true)
  })

  // 10-12: Gate C opening bigram frequency cap (15-row window)
  it("10. Gate C passes when opening bigram appeared 0 or 1 time in latest 15 COPIED rows", () => {
    const ctx = {}
    const h1 = makeSnapshot("i visited this clinic for my dog checkup", ctx, "COPIED", 1000)
    const res = evaluateAntiSpamGate("i visited today and loved the gentle care", ctx, [h1])
    expect(res.passed).toBe(true)
  })

  it("11. Gate C rejects on 2nd+ occurrence of opening bigram in latest 15 COPIED rows", () => {
    const ctx = {}
    const h1 = makeSnapshot("i visited this clinic for vaccination", ctx, "COPIED", 1000)
    const h2 = makeSnapshot("i visited yesterday for deworming", ctx, "COPIED", 2000)
    const res = evaluateAntiSpamGate("i visited today and loved the gentle care", ctx, [h1, h2])
    expect(res.passed).toBe(false)
    expect(res.gateTriggered).toBe("GATE_C_OPENING")
  })

  it("12. Gate C ignores COPIED rows older than the latest 15 window", () => {
    const ctx = {}
    const old1 = makeSnapshot("we visited long ago for routine check", ctx, "COPIED", 100)
    const old2 = makeSnapshot("we visited even earlier for grooming", ctx, "COPIED", 200)
    const newer15 = Array.from({ length: 15 }, (_, idx) =>
      makeSnapshot(`fresh opener${idx} unique words here for testing`, ctx, "COPIED", 1000 + idx)
    )
    const res = evaluateAntiSpamGate("we visited this morning for a quick consult", ctx, [old1, old2, ...newer15])
    expect(res.passed).toBe(true)
  })

  // 13-14: Gate D same-counter SERVED collision (0.19 pass vs 0.20 reject)
  it("13. Gate D passes when SERVED trigram overlap is < 0.20", () => {
    const ctx = {}
    const served = makeSnapshot("p1 p2 p3 x1 x2 x3 x4 x5 x6 x7 x8 x9", ctx, "SERVED")
    const cand = "p1 p2 p3 y1 y2 y3 y4 y5 y6 y7 y8 y9" // 1/10 = 0.10
    const res = evaluateAntiSpamGate(cand, ctx, [served])
    expect(res.overlapScore).toBe(0.1)
    expect(res.passed).toBe(true)
  })

  it("14. Gate D rejects when SERVED trigram overlap is >= 0.20", () => {
    const ctx = {}
    const served = makeSnapshot("p1 p2 p3 x1 q1 q2 q3 x2 z1 z2 z3 x3", ctx, "SERVED")
    const cand = "p1 p2 p3 y1 q1 q2 q3 y2 w1 w2 w3 y3" // 2/10 = 0.20
    const res = evaluateAntiSpamGate(cand, ctx, [served])
    expect(res.overlapScore).toBe(0.2)
    expect(res.passed).toBe(false)
    expect(res.gateTriggered).toBe("GATE_D_SERVED_COLLISION")
  })

  // 15: collidedPhrases populated accurately
  it("15. populates collidedPhrases accurately when a gate rejects", () => {
    const ctx = {}
    const hist = makeSnapshot("doctor explained every step very calmly before starting", ctx, "COPIED")
    const cand = "yesterday doctor explained every step very calmly before starting my treatment"
    const res = evaluateAntiSpamGate(cand, ctx, [hist])
    expect(res.passed).toBe(false)
    expect(res.collidedPhrases.length).toBeGreaterThan(0)
    expect(res.collidedPhrases).toContain("doctor explained every step")
  })

  // 16-17: Geo-anchor 40% quota
  it("16. computeGenerationQuota sets injectGeoAnchor = true when 0-3 of last 10 have geo", () => {
    const history = [
      { hasGeoAnchor: true, lengthBucket: "MEDIUM", openingBigram: "got my" },
      { hasGeoAnchor: true, lengthBucket: "MEDIUM", openingBigram: "staff was" },
      { hasGeoAnchor: true, lengthBucket: "SHORT", openingBigram: "clean place" },
      { hasGeoAnchor: false, lengthBucket: "MEDIUM", openingBigram: "really liked" },
    ]
    const quota = computeGenerationQuota(history, {
      geoKeywords: ["Manjalpur", "near EVA Mall"],
      geoInjectionRate: 0.40,
    })
    expect(quota.injectGeoAnchor).toBe(true)
    expect(quota.selectedGeoPhrase).toBe("Manjalpur")
  })

  it("17. computeGenerationQuota sets injectGeoAnchor = false when >= 4 of last 10 have geo", () => {
    const history = Array.from({ length: 4 }, (_, i) => ({
      hasGeoAnchor: true,
      lengthBucket: "MEDIUM",
      openingBigram: `open ${i}`,
    }))
    const quota = computeGenerationQuota(history, {
      geoKeywords: ["Manjalpur", "near EVA Mall"],
      geoInjectionRate: 0.40,
    })
    expect(quota.injectGeoAnchor).toBe(false)
    expect(quota.selectedGeoPhrase).toBeNull()
  })

  // 18: Geo phrase rotation picks least-recently-used
  it("18. rotates geo phrases by picking least-recently-used phrase", () => {
    const history = [
      { hasGeoAnchor: true, geoPhraseUsed: "Manjalpur" },
      { hasGeoAnchor: true, geoPhraseUsed: "near EVA Mall" },
    ]
    const quota = computeGenerationQuota(history, {
      geoKeywords: ["Manjalpur", "near EVA Mall", "Manjalpur, Vadodara"],
      geoInjectionRate: 0.40,
    })
    expect(quota.injectGeoAnchor).toBe(true)
    expect(quota.selectedGeoPhrase).toBe("Manjalpur, Vadodara")
  })

  // 19: 30/45/25 Length bucket planner
  it("19. 30/45/25 length bucket planner picks most under-represented bucket", () => {
    const mostlyMediumAndDetailed = [
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "DETAILED" },
      { lengthBucket: "DETAILED" },
      { lengthBucket: "DETAILED" },
    ]
    const q1 = computeGenerationQuota(mostlyMediumAndDetailed, { geoKeywords: [] })
    expect(q1.targetLengthBucket).toBe("SHORT")

    const mostlyShortAndMedium = [
      { lengthBucket: "SHORT" },
      { lengthBucket: "SHORT" },
      { lengthBucket: "SHORT" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
      { lengthBucket: "MEDIUM" },
    ]
    const q2 = computeGenerationQuota(mostlyShortAndMedium, { geoKeywords: [] })
    expect(q2.targetLengthBucket).toBe("DETAILED")
  })

  // 20: DO_NOT_START_WITH overused openers (max 10, sorted by frequency)
  it("20. extracts up to 10 most frequent opening bigrams sorted by frequency", () => {
    const history = [
      { openingBigram: "i visited" },
      { openingBigram: "i visited" },
      { openingBigram: "i visited" },
      { openingBigram: "we ordered" },
      { openingBigram: "we ordered" },
      ...Array.from({ length: 10 }, (_, i) => ({ openingBigram: `unique ${i}` })),
    ]
    const quota = computeGenerationQuota(history, { geoKeywords: [] })
    expect(quota.overusedOpeners.length).toBe(10)
    expect(quota.overusedOpeners[0]).toBe("i visited")
    expect(quota.overusedOpeners[1]).toBe("we ordered")
  })

  // 21-22: computePruneIds
  it("21. computePruneIds keeps latest 50 COPIED rows and marks 51st+ for deletion", () => {
    const rows = Array.from({ length: 55 }, (_, i) => ({
      id: `c_${i}`,
      status: "COPIED",
      createdAt: 1000 + i, // c_54 is newest, c_0..c_4 are oldest
    }))
    const pruneIds = computePruneIds(rows, 10_000, 50, 24)
    expect(pruneIds).toHaveLength(5)
    expect(pruneIds).toEqual(expect.arrayContaining(["c_0", "c_1", "c_2", "c_3", "c_4"]))
  })

  it("22. computePruneIds keeps fresh SERVED (<24h) and marks stale SERVED (>24h) for deletion", () => {
    const now = 1_000_000_000
    const rows = [
      { id: "s_fresh", status: "SERVED", createdAt: now - 2 * 3600 * 1000 },
      { id: "s_stale", status: "SERVED", createdAt: now - 25 * 3600 * 1000 },
    ]
    const pruneIds = computePruneIds(rows, now, 50, 24)
    expect(pruneIds).toEqual(["s_stale"])
  })

  // 23-24: Safe JSON parser fallbacks
  it("23. safely falls back on malformed or empty JSON arrays and language mix", () => {
    expect(parseStringArrayJson("{bad json")).toEqual([])
    expect(parseStringArrayJson(null, ["fallback"])).toEqual(["fallback"])
    expect(parseLanguageMixJson("not-json")).toEqual({ hinglish: 55, english: 35, regional: 10 })
  })

  it("24. parseProfileJsonFields parses valid JSON profile fields cleanly", () => {
    const parsed = parseProfileJsonFields({
      geoKeywordsJson: '["Manjalpur", "Vadodara"]',
      verifiedPerksJson: '["100% eggless"]',
      forbiddenClaimsJson: '["24/7"]',
      languageMixJson: '{"hinglish":60,"english":30,"regional":10}',
    })
    expect(parsed.geoKeywords).toEqual(["Manjalpur", "Vadodara"])
    expect(parsed.verifiedPerks).toEqual(["100% eggless"])
    expect(parsed.forbiddenClaims).toEqual(["24/7"])
    expect(parsed.languageMix).toEqual({ hinglish: 60, english: 30, regional: 10 })
  })

  // 25: Performance smoke assertion (180 history comparisons < 50ms)
  it("25. evaluates 3 candidates against 60 snapshots (180 comparisons) in well under 50ms", () => {
    const ctx = { itemName: "Blue-cut glasses", storeName: "Alfa Opticals", geoPhrases: ["Manjalpur"] }
    const history = Array.from({ length: 60 }, (_, i) =>
      makeSnapshot(
        `Sample review number ${i} about Blue-cut glasses at Alfa Opticals in Manjalpur with unique phrasing ${i * 17}`,
        ctx,
        i < 50 ? "COPIED" : "SERVED",
        Date.now() - i * 1000
      )
    )
    const candidates = [
      "Bought Blue-cut glasses for office laptop strain and the staff guided me calmly.",
      "Light weight frames with Blue-cut glasses helped reduce my evening eye fatigue.",
      "Quick eye checkup and neat fitting for my new Blue-cut glasses today.",
    ]
    const start = performance.now()
    for (const c of candidates) {
      evaluateAntiSpamGate(c, ctx, history)
    }
    const elapsedMs = performance.now() - start
    expect(elapsedMs).toBeLessThan(50)
  })
})
