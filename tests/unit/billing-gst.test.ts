import { describe, it, expect } from "vitest"
import { calcGstPaise, isValidGstin, getIndianFinancialYear } from "@/lib/billing-gst"
import { parseWhatsAppBillText, isWhatsAppBillingCommand } from "@/lib/billing-wa-bot"
import { buildZipBuffer } from "@/lib/simple-zip"
import { generateInvoicePdf } from "@/lib/invoice-pdf-generator"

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

  it("parses WhatsApp billing commands accurately", () => {
    expect(isWhatsAppBillingCommand("BILL 9824092759 Ekta | Cake 650")).toBe(true)
    expect(isWhatsAppBillingCommand("GSTBILL 9033304707 Rahul | Pastry 90 x2")).toBe(true)
    expect(isWhatsAppBillingCommand("Hi hello")).toBe(false)

    const parsed = parseWhatsAppBillText("GSTBILL 9033304707 Rahul | Truffle Cake 650, Pastry 90 x2")
    expect(parsed.isGst).toBe(true)
    expect(parsed.customerPhone).toBe("9033304707")
    expect(parsed.customerName).toBe("Rahul")
    expect(parsed.items).toEqual([
      { name: "Truffle Cake", quantity: 1, unitPrice: 650 },
      { name: "Pastry", quantity: 2, unitPrice: 90 },
    ])
  })

  it("builds valid PKZIP buffer and embeds UPI QR in PDF", () => {
    const pdf = generateInvoicePdf({
      documentType: "NON_GST_RECEIPT",
      orderNo: "CC-N/26-27/0001",
      date: "02 Dec 2026",
      merchantName: "Cake Connection",
      customerPhone: "9824092759",
      upiId: "cakeconnection@upi",
      paymentMethod: "UPI",
      items: [{ name: "Cake", quantity: 1, unitPrice: 500, totalPrice: 500 }],
      subtotal: 500,
      discount: 0,
      taxableAmount: 500,
      gstRate: 0,
      gstType: "CGST_SGST",
      cgst: 0,
      sgst: 0,
      igst: 0,
      grandTotal: 500,
    })
    expect(pdf.subarray(0, 5).toString("latin1")).toBe("%PDF-")
    expect(pdf.toString("latin1")).toContain("SCAN & PAY")

    const zip = buildZipBuffer([
      { name: "NonGST_Bills/CC-N_26-27_0001.pdf", data: pdf },
      { name: "summary.csv", data: Buffer.from("a,b\n1,2", "utf8") },
    ])
    expect(zip.readUInt32LE(0)).toBe(0x04034b50) // PK\x03\x04
  })
})
