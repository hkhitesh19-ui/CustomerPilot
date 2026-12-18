import { describe, it, expect } from "vitest"
import { getDynamicFallbackReview, generateDynamicReviewDraft } from "../src/lib/dynamic-review-engine"

describe("Dynamic Review Engine", () => {
  it("generates at least 4 unique bakery fallback drafts across 8 seeds", () => {
    const draftsSet = new Set<string>()
    for (let i = 0; i < 8; i++) {
      const res = getDynamicFallbackReview("Cake Shop & Bakery", undefined, i)
      draftsSet.add(res.draft1)
    }
    expect(draftsSet.size).toBeGreaterThanOrEqual(4)
  })

  it("integrates custom item name into fallback draft", () => {
    const resWithItem = getDynamicFallbackReview("Cake Shop & Bakery", "Belgian Dark Chocolate Cake", 1)
    expect(resWithItem.draft1).toContain("Belgian Dark Chocolate Cake")
  })

  it("supports all 10 major business categories with authentic domain vocabulary", () => {
    const categories = [
      "South Indian Restaurant",
      "Punjabi Dhaba & Restaurant",
      "Cafe & Bistro",
      "Car Wash & Detailing Studio",
      "Coaching & Educational Institute",
      "Men Salon & Haircut",
      "Beauty Parlour & Spa",
      "Dental Clinic & Hospital",
      "Fitness Gym",
      "Retail Store",
    ]
    for (const cat of categories) {
      const resCat = getDynamicFallbackReview(cat, undefined, 2)
      expect(resCat.draft1).toBeTruthy()
      expect(resCat.draft2).toBeTruthy()
      expect(resCat.draft3).toBeTruthy()
    }

    const southIndian = getDynamicFallbackReview("South Indian Restaurant", undefined, 0)
    expect(southIndian.draft1.toLowerCase()).toMatch(/dosa|sambar/)

    const carWash = getDynamicFallbackReview("Car Wash & Detailing", undefined, 0)
    expect(carWash.draft1.toLowerCase()).toContain("wash")

    const education = getDynamicFallbackReview("Educational Institute", undefined, 0)
    expect(education.draft1.toLowerCase()).toMatch(/faculty|concept/)
  })

  it("generates dynamic review drafts from menu items rotation", async () => {
    const dynamicDraft = await generateDynamicReviewDraft({
      businessCategory: "Bakery",
      merchantName: "Cake Connection",
      menuItems: ["Fresh Fruit Gateau", "Chocolate Truffle Cake", "Red Velvet Pastry", "Rasmalai Cake"],
      seed: "test-seed-42",
    })
    expect(dynamicDraft.draft1).toBeTruthy()
    expect(dynamicDraft.draft2).toBeTruthy()
    expect(dynamicDraft.draft3).toBeTruthy()
  })
})
