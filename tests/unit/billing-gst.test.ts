import { describe, it, expect } from "vitest"
import { calcGstPaise, isValidGstin, getIndianFinancialYear } from "@/lib/billing-gst"

describe("Billing GST Engine", () => {
  it("validates GSTIN format and Mod-36 checksum", () => {
    expect(isValidGstin("27AAPFU0939F1ZV")).toBe(true)
    expect(isValidGstin("24AAPFU0939F1Z0")).toBe(false) // bad checksum
    expect(isValidGstin("99AAPFU0939F1ZV")).toBe(false) // invalid state code
    expect(isValidGstin("INVALID")).toBe(false)
  })

  it("resets Indian Financial Year on April 1", () => {
    expect(getIndianFinancialYear(new Date("2026-03-31T10:00:00Z"))).toBe("25-26")
    expect(getIndianFinancialYear(new Date("2026-04-01T10:00:00Z"))).toBe("26-27")
    expect(getIndianFinancialYear(new Date("2026-12-02T10:00:00Z"))).toBe("26-27")
  })

  it("computes intra-state CGST+SGST in integer paise", () => {
    const res = calcGstPaise(
      [{ desc: "Chocolate Cake", qty: 1, ratePaise: 100000, gstPct: 5 }],
      { gst: true, intra: true, inclusive: false }
    )
    expect(res.taxable).toBe(100000)
    expect(res.cgst).toBe(2500)
    expect(res.sgst).toBe(2500)
    expect(res.igst).toBe(0)
    expect(res.total).toBe(105000)
  })

  it("computes inter-state IGST and inclusive GST", () => {
    const res = calcGstPaise(
      [{ desc: "Gift Box", qty: 1, ratePaise: 11800, gstPct: 18 }],
      { gst: true, intra: false, inclusive: true }
    )
    expect(res.taxable).toBe(10000)
    expect(res.cgst).toBe(0)
    expect(res.sgst).toBe(0)
    expect(res.igst).toBe(1800)
    expect(res.total).toBe(11800)
  })

  it("forces zero tax on Non-GST receipts", () => {
    const res = calcGstPaise(
      [{ desc: "Pastry", qty: 2, ratePaise: 9000, gstPct: 18 }],
      { gst: false, intra: true, inclusive: false }
    )
    expect(res.cgst).toBe(0)
    expect(res.sgst).toBe(0)
    expect(res.igst).toBe(0)
    expect(res.total).toBe(18000)
  })
})
