/**
 * CustomerPilot V2 — Pure Anti-Spam Memory Gate & Generation Quota Engine
 *
 * Zero DB side-effects. Designed for deterministic unit testing and fast
 * in-memory evaluation over a merchant's rolling 50-review history.
 */

export type LengthBucket = "SHORT" | "MEDIUM" | "DETAILED"
export type ReviewMemoryStatus = "SERVED" | "COPIED" | "REJECTED_SPAM"
export type AntiSpamGateName =
  | "GATE_A_TRIGRAM"
  | "GATE_B_FOURGRAM"
  | "GATE_C_OPENING"
  | "GATE_D_SERVED_COLLISION"

export interface LanguageMix {
  hinglish: number
  english: number
  regional: number
}

export interface MaskingContext {
  itemName?: string | null
  storeName?: string | null
  geoPhrases?: string[] | null
}

export interface MemorySnapshotRow {
  id?: string
  status: ReviewMemoryStatus | string
  trigrams: string[]
  fourgrams: string[]
  openingBigram: string
  createdAt?: Date | string | number
}

export interface AntiSpamGateResult {
  passed: boolean
  gateTriggered?: AntiSpamGateName
  overlapScore: number
  collidedPhrases: string[]
  openingBigram: string
  trigrams: string[]
  fourgrams: string[]
  maskedNormalized: string
}

export interface QuotaHistoryRow {
  openingBigram?: string
  lengthBucket?: LengthBucket | string
  hasGeoAnchor?: boolean
  geoPhraseUsed?: string | null
  draftText?: string
  createdAt?: Date | string | number
}

export interface QuotaProfileConfig {
  geoKeywords?: string[]
  geoKeywordsJson?: string | null
  geoInjectionRate?: number | null
}

export interface GenerationQuotaResult {
  injectGeoAnchor: boolean
  selectedGeoPhrase: string | null
  targetLengthBucket: LengthBucket
  overusedOpeners: string[]
}

export interface PruneCandidateRow {
  id: string
  status: ReviewMemoryStatus | string
  createdAt: Date | string | number
}

const DEFAULT_LANGUAGE_MIX: LanguageMix = {
  hinglish: 55,
  english: 35,
  regional: 10,
}

const UNICODE_DASH_REGEX = /[\u2010-\u2015\u2212\u2E3A\u2E3B\uFE58\uFE63\uFF0D]/g

function normalizeBasic(input: string): string {
  return input.normalize("NFKC").replace(UNICODE_DASH_REGEX, "-").toLowerCase()
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

// ─── 1. Safe JSON Field Parsers & Defaults ───────────────────────────────────

export function parseStringArrayJson(raw?: string | null, fallback: string[] = []): string[] {
  if (!raw || typeof raw !== "string") return [...fallback]
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return [...fallback]
    return parsed
      .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      .map((s) => s.trim())
  } catch {
    return [...fallback]
  }
}

export function parseLanguageMixJson(raw?: string | null): LanguageMix {
  if (!raw || typeof raw !== "string") return { ...DEFAULT_LANGUAGE_MIX }
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object") return { ...DEFAULT_LANGUAGE_MIX }
    const hinglish = typeof parsed.hinglish === "number" && Number.isFinite(parsed.hinglish) && parsed.hinglish >= 0
      ? parsed.hinglish
      : DEFAULT_LANGUAGE_MIX.hinglish
    const english = typeof parsed.english === "number" && Number.isFinite(parsed.english) && parsed.english >= 0
      ? parsed.english
      : DEFAULT_LANGUAGE_MIX.english
    const regional = typeof parsed.regional === "number" && Number.isFinite(parsed.regional) && parsed.regional >= 0
      ? parsed.regional
      : DEFAULT_LANGUAGE_MIX.regional
    if (hinglish + english + regional <= 0) return { ...DEFAULT_LANGUAGE_MIX }
    return { hinglish, english, regional }
  } catch {
    return { ...DEFAULT_LANGUAGE_MIX }
  }
}

export function parseProfileJsonFields(profile: {
  geoKeywordsJson?: string | null
  verifiedPerksJson?: string | null
  forbiddenClaimsJson?: string | null
  languageMixJson?: string | null
}): {
  geoKeywords: string[]
  verifiedPerks: string[]
  forbiddenClaims: string[]
  languageMix: LanguageMix
} {
  return {
    geoKeywords: parseStringArrayJson(profile.geoKeywordsJson),
    verifiedPerks: parseStringArrayJson(profile.verifiedPerksJson),
    forbiddenClaims: parseStringArrayJson(profile.forbiddenClaimsJson),
    languageMix: parseLanguageMixJson(profile.languageMixJson),
  }
}

// ─── 2. Normalization & Longest-First Entity Masking ─────────────────────────

export function normalizeAndMask(rawText: string, ctx: MaskingContext = {}): string {
  if (!rawText || typeof rawText !== "string") return ""
  let text = normalizeBasic(rawText)

  const targets: Array<{ phrase: string; token: string }> = []

  if (ctx.itemName && ctx.itemName.trim()) {
    targets.push({ phrase: normalizeBasic(ctx.itemName.trim()), token: "__ITEM__" })
  }
  if (ctx.storeName && ctx.storeName.trim()) {
    targets.push({ phrase: normalizeBasic(ctx.storeName.trim()), token: "__STORE__" })
  }
  if (Array.isArray(ctx.geoPhrases)) {
    for (const gp of ctx.geoPhrases) {
      if (gp && gp.trim()) {
        targets.push({ phrase: normalizeBasic(gp.trim()), token: "__LOC__" })
      }
    }
  }

  // Sort longest-first so multi-word phrases mask before shorter substrings
  targets.sort((a, b) => b.phrase.length - a.phrase.length)

  for (const { phrase, token } of targets) {
    if (!phrase) continue
    const escaped = escapeRegex(phrase)
    const re = new RegExp(`(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_])`, "gu")
    text = text.replace(re, token)
  }

  // Strip punctuation while preserving Unicode letters, numbers, underscores, and spaces
  return text
    .replace(/[^\p{L}\p{N}_\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
}

// ─── 3. N-Gram & Opening Bigram Extraction ───────────────────────────────────

export function extractNgrams(maskedText: string, n: number): Set<string> {
  const result = new Set<string>()
  if (!maskedText || n <= 0) return result
  const tokens = maskedText.split(/\s+/).filter(Boolean)
  if (tokens.length < n) return result

  for (let i = 0; i <= tokens.length - n; i++) {
    const slice = tokens.slice(i, i + n)
    if (n === 4 && slice.includes("__ITEM__")) {
      continue
    }
    result.add(slice.join(" "))
  }
  return result
}

export function extractOpeningBigram(maskedText: string): string {
  if (!maskedText) return ""
  const tokens = maskedText.split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return ""
  if (tokens.length === 1) return tokens[0]
  return `${tokens[0]} ${tokens[1]}`
}

function toTimestampMs(val?: Date | string | number): number {
  if (typeof val === "number" && Number.isFinite(val)) return val
  if (val instanceof Date) return val.getTime()
  if (typeof val === "string") {
    const ms = Date.parse(val)
    if (Number.isFinite(ms)) return ms
  }
  return 0
}

// ─── 4. 4-Gate Anti-Spam Evaluation ──────────────────────────────────────────

export function evaluateAntiSpamGate(
  candidateText: string,
  ctx: MaskingContext,
  history: MemorySnapshotRow[]
): AntiSpamGateResult {
  const maskedNormalized = normalizeAndMask(candidateText, ctx)
  const trigramsSet = extractNgrams(maskedNormalized, 3)
  const fourgramsSet = extractNgrams(maskedNormalized, 4)
  const openingBigram = extractOpeningBigram(maskedNormalized)

  const trigrams = Array.from(trigramsSet)
  const fourgrams = Array.from(fourgramsSet)

  let maxOverlapScore = 0
  const collidedSet = new Set<string>()
  let triggered: AntiSpamGateName | undefined

  // Gate A (COPIED trigram >= 0.30) & Gate D (SERVED trigram >= 0.20)
  for (const row of history) {
    if (row.status === "REJECTED_SPAM") continue
    const rowTrigrams = row.trigrams || []
    const minLen = Math.min(trigramsSet.size, rowTrigrams.length)
    let overlap = 0
    if (minLen > 0) {
      let matches = 0
      for (const tg of rowTrigrams) {
        if (trigramsSet.has(tg)) {
          matches++
          collidedSet.add(tg)
        }
      }
      overlap = matches / minLen
      if (overlap > maxOverlapScore) maxOverlapScore = overlap
    }

    if (row.status === "COPIED" && overlap >= 0.30 && !triggered) {
      triggered = "GATE_A_TRIGRAM"
    }
    if (row.status === "SERVED" && overlap >= 0.20 && !triggered) {
      triggered = "GATE_D_SERVED_COLLISION"
    }
  }

  // Gate B (Masked 4-gram hard clone >= 1 hit)
  for (const row of history) {
    if (row.status === "REJECTED_SPAM") continue
    for (const fg of row.fourgrams || []) {
      if (fourgramsSet.has(fg)) {
        collidedSet.add(fg)
        if (!triggered) triggered = "GATE_B_FOURGRAM"
      }
    }
  }

  // Gate C (Opening bigram frequency cap >= 2 in latest 15 COPIED rows)
  const copiedRows = history.filter((r) => r.status === "COPIED")
  const hasTimestamps = copiedRows.some((r) => r.createdAt !== undefined)
  const latest15Copied = (
    hasTimestamps
      ? [...copiedRows].sort((a, b) => toTimestampMs(b.createdAt) - toTimestampMs(a.createdAt))
      : copiedRows
  ).slice(0, 15)

  if (openingBigram) {
    let openerCount = 0
    for (const r of latest15Copied) {
      if (r.openingBigram === openingBigram) {
        openerCount++
      }
    }
    if (openerCount >= 2 && !triggered) {
      triggered = "GATE_C_OPENING"
      collidedSet.add(openingBigram)
    }
  }

  return {
    passed: !triggered,
    ...(triggered ? { gateTriggered: triggered } : {}),
    overlapScore: Number(maxOverlapScore.toFixed(4)),
    collidedPhrases: Array.from(collidedSet),
    openingBigram,
    trigrams,
    fourgrams,
    maskedNormalized,
  }
}

// ─── 5. Generation Quota Controller (40% Geo + 30/45/25 Length + Openers) ───

export function computeGenerationQuota(
  recentCopied10: QuotaHistoryRow[],
  profile: QuotaProfileConfig
): GenerationQuotaResult {
  const window10 = recentCopied10.slice(0, 10)
  const geoKeywords =
    profile.geoKeywords && profile.geoKeywords.length > 0
      ? profile.geoKeywords
      : parseStringArrayJson(profile.geoKeywordsJson)

  const rate = typeof profile.geoInjectionRate === "number" && Number.isFinite(profile.geoInjectionRate)
    ? profile.geoInjectionRate
    : 0.40
  const geoTarget = Math.round(rate * 10)
  const geoCount = window10.filter((r) => Boolean(r.hasGeoAnchor)).length
  const injectGeoAnchor = geoCount < geoTarget && geoKeywords.length > 0

  let selectedGeoPhrase: string | null = null
  if (injectGeoAnchor && geoKeywords.length > 0) {
    // Pick least-recently-used geo phrase across window10
    const lastUsedIndex = new Map<string, number>()
    for (const kw of geoKeywords) {
      lastUsedIndex.set(kw, Number.MAX_SAFE_INTEGER)
    }
    window10.forEach((row, idx) => {
      for (const kw of geoKeywords) {
        const matchesExplicit = row.geoPhraseUsed && row.geoPhraseUsed.toLowerCase() === kw.toLowerCase()
        const matchesText = row.draftText && row.draftText.toLowerCase().includes(kw.toLowerCase())
        if ((matchesExplicit || matchesText) && lastUsedIndex.get(kw) === Number.MAX_SAFE_INTEGER) {
          lastUsedIndex.set(kw, idx) // lower idx = more recently used
        }
      }
    })
    // Largest idx (or MAX_SAFE_INTEGER if never used) is least-recently-used
    let bestKw = geoKeywords[0]
    let bestScore = -1
    for (const kw of geoKeywords) {
      const score = lastUsedIndex.get(kw) ?? Number.MAX_SAFE_INTEGER
      if (score > bestScore) {
        bestScore = score
        bestKw = kw
      }
    }
    selectedGeoPhrase = bestKw
  }

  // 30/45/25 Length Bucket Planner over window10
  const counts: Record<LengthBucket, number> = {
    SHORT: 0,
    MEDIUM: 0,
    DETAILED: 0,
  }
  for (const row of window10) {
    if (row.lengthBucket === "SHORT" || row.lengthBucket === "MEDIUM" || row.lengthBucket === "DETAILED") {
      counts[row.lengthBucket]++
    }
  }
  const targets: Record<LengthBucket, number> = {
    SHORT: 3.0,
    MEDIUM: 4.5,
    DETAILED: 2.5,
  }
  let targetLengthBucket: LengthBucket = "MEDIUM"
  let maxDeficit = -Infinity
  for (const bucket of ["SHORT", "MEDIUM", "DETAILED"] as LengthBucket[]) {
    const deficit = targets[bucket] - counts[bucket]
    if (deficit > maxDeficit) {
      maxDeficit = deficit
      targetLengthBucket = bucket
    }
  }

  // Up to 10 most frequent opening bigrams from recent 15 COPIED rows
  const openerFreq = new Map<string, number>()
  for (const row of recentCopied10.slice(0, 15)) {
    const ob = row.openingBigram?.trim()
    if (ob) {
      openerFreq.set(ob, (openerFreq.get(ob) || 0) + 1)
    }
  }
  const overusedOpeners = Array.from(openerFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([bigram]) => bigram)

  return {
    injectGeoAnchor,
    selectedGeoPhrase,
    targetLengthBucket,
    overusedOpeners,
  }
}

// ─── 6. Rolling 50-COPIED + 24h SERVED Pruner ────────────────────────────────

export function computePruneIds(
  rows: PruneCandidateRow[],
  nowMs: number,
  maxCopied = 50,
  servedTtlHours = 24
): string[] {
  const toPrune: string[] = []
  const ttlMs = servedTtlHours * 3600 * 1000

  const copied = rows
    .filter((r) => r.status === "COPIED")
    .sort((a, b) => toTimestampMs(b.createdAt) - toTimestampMs(a.createdAt))

  for (let i = maxCopied; i < copied.length; i++) {
    toPrune.push(copied[i].id)
  }

  for (const r of rows) {
    if (r.status === "SERVED") {
      const ageMs = nowMs - toTimestampMs(r.createdAt)
      if (ageMs > ttlMs) {
        toPrune.push(r.id)
      }
    }
  }

  return toPrune
}
