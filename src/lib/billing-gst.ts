/**
 * GST Billing Mathematics, Indian State Codes, GSTIN Checksum & Financial Year Utilities
 * All monetary calculations are performed in integer paise to prevent floating-point drift.
 */

export const INDIAN_STATES: Record<string, string> = {
  "01": "Jammu & Kashmir",
  "02": "Himachal Pradesh",
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chhattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "26": "Dadra & Nagar Haveli and Daman & Diu",
  "27": "Maharashtra",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman & Nicobar",
  "36": "Telangana",
  "37": "Andhra Pradesh",
  "38": "Ladakh",
  "97": "Other Territory",
}

export interface GstLineInput {
  desc: string
  hsn?: string | null
  qty: number
  unit?: string
  ratePaise: number
  discPct?: number
  gstPct?: number
}

export interface GstLineCalculated extends GstLineInput {
  unit: string
  discPct: number
  gstPct: number
  taxable: number
  cgst: number
  sgst: number
  igst: number
  total: number
}

export interface GstCalcResult {
  lines: GstLineCalculated[]
  taxable: number
  cgst: number
  sgst: number
  igst: number
  roundOff: number
  total: number
}

/**
 * Computes line-level and invoice-level GST totals in integer paise.
 * When `gst` is false (Non-GST Sales Receipt / Bill of Supply), tax rates are forced to 0.
 */
export function calcGstPaise(
  lines: GstLineInput[],
  opts: { gst: boolean; intra: boolean; inclusive: boolean; billDiscountPaise?: number }
): GstCalcResult {
  const rawLines = lines.map((l) => {
    const g = opts.gst ? Math.max(0, Number(l.gstPct) || 0) : 0
    const discPct = Math.min(100, Math.max(0, Number(l.discPct) || 0))
    const qty = Math.max(1, Number(l.qty) || 1)
    const ratePaise = Math.max(0, Math.round(Number(l.ratePaise) || 0))
    const net = qty * ratePaise * (1 - discPct / 100)
    return {
      ...l,
      qty,
      ratePaise,
      unit: l.unit || "PCS",
      discPct,
      gstPct: g,
      net,
    }
  })

  // Proportionally apply optional bill-level flat discount across lines before tax
  const totalNet = rawLines.reduce((acc, x) => acc + x.net, 0)
  const billDisc = Math.min(totalNet, Math.max(0, Math.round(opts.billDiscountPaise || 0)))

  const out: GstLineCalculated[] = rawLines.map((l) => {
    const share = totalNet > 0 ? (l.net / totalNet) * billDisc : 0
    const netAfterBillDisc = Math.max(0, l.net - share)
    const taxable = Math.round(
      opts.inclusive ? netAfterBillDisc / (1 + l.gstPct / 100) : netAfterBillDisc
    )
    const tax = Math.round((taxable * l.gstPct) / 100)
    const cgst = opts.intra ? Math.round(tax / 2) : 0
    const sgst = opts.intra ? tax - cgst : 0
    const igst = opts.intra ? 0 : tax
    return {
      desc: l.desc,
      hsn: l.hsn || null,
      qty: l.qty,
      unit: l.unit,
      ratePaise: l.ratePaise,
      discPct: l.discPct,
      gstPct: l.gstPct,
      taxable,
      cgst,
      sgst,
      igst,
      total: taxable + cgst + sgst + igst,
    }
  })

  const sum = (k: "taxable" | "cgst" | "sgst" | "igst") =>
    out.reduce((a, x) => a + x[k], 0)
  const rawTotal = out.reduce((a, x) => a + x.total, 0)
  const total = Math.round(rawTotal / 100) * 100

  return {
    lines: out,
    taxable: sum("taxable"),
    cgst: sum("cgst"),
    sgst: sum("sgst"),
    igst: sum("igst"),
    roundOff: total - rawTotal,
    total,
  }
}

const GSTIN_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

/**
 * Validates a 15-character Indian GSTIN including state code and Mod-36 checksum.
 */
export function isValidGstin(raw: string): boolean {
  const g = (raw || "").trim().toUpperCase()
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return false
  if (!INDIAN_STATES[g.slice(0, 2)]) return false
  let s = 0
  for (let i = 0; i < 14; i++) {
    const v = GSTIN_CHARS.indexOf(g[i]) * (i % 2 ? 2 : 1)
    s += Math.floor(v / 36) + (v % 36)
  }
  return GSTIN_CHARS[(36 - (s % 36)) % 36] === g[14]
}

/**
 * Returns Indian Financial Year string (e.g. "26-27") resetting on 1st April.
 */
export function getIndianFinancialYear(d: Date = new Date()): string {
  const y = d.getFullYear()
  const startYear = d.getMonth() >= 3 ? y : y - 1
  return `${String(startYear).slice(2)}-${String(startYear + 1).slice(2)}`
}
