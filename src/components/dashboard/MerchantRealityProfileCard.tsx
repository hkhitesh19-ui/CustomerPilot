"use client"

import { useEffect, useState } from "react"
import { ShieldCheck, Plus, Trash2, Save, Loader2, CheckCircle2, AlertCircle } from "lucide-react"

interface OfferingDraft {
  id?: string
  displayName: string
  subType: string
  seoKeyword: string
  isActive: boolean
  selectedCount?: number
}

interface MemoryStats {
  copiedCount: number
  geoRateLast10: number
  lengthMixLast10: { SHORT: number; MEDIUM: number; DETAILED: number }
}

const CORE_CATEGORIES = [
  { id: "bakery", label: "Bakery / Cake Shop" },
  { id: "optical_store", label: "Optical & Eyewear Store" },
  { id: "salon_men", label: "Men's Salon & Grooming" },
  { id: "beauty_parlour", label: "Ladies Beauty Parlour" },
  { id: "dental_clinic", label: "Dental Clinic" },
  { id: "pet_clinic", label: "Pet Clinic / Vet" },
  { id: "saree_palace", label: "Saree & Ethnic Showroom" },
  { id: "restaurant", label: "Restaurant / Cafe" },
  { id: "car_wash", label: "Car Wash & Auto Detailing" },
  { id: "saas_agency", label: "SaaS / Software Agency" },
]

const PERK_PRESETS = [
  "100% Eggless",
  "Clean Sanitized Tools",
  "Polite Staff",
  "Custom Orders Available",
  "Hygienic Preparation",
]

const FORBIDDEN_PRESETS = [
  "No 24/7 Service",
  "No Bakery/Puff Items",
  "No Home Delivery",
  "No Freebies/Extra-Charge Claims",
  "No AC Claims",
]

export function MerchantRealityProfileCard() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null)

  const [memoryStats, setMemoryStats] = useState<MemoryStats>({
    copiedCount: 0,
    geoRateLast10: 0,
    lengthMixLast10: { SHORT: 0, MEDIUM: 0, DETAILED: 0 },
  })

  const [primaryCategoryId, setPrimaryCategoryId] = useState("bakery")
  const [businessFormatTag, setBusinessFormatTag] = useState("")
  const [localityPrimary, setLocalityPrimary] = useState("")
  const [city, setCity] = useState("")
  const [landmarkAnchor, setLandmarkAnchor] = useState("")
  const [geoKeywords, setGeoKeywords] = useState<string[]>([])
  const [geoInput, setGeoInput] = useState("")
  const [geoInjectionRate, setGeoInjectionRate] = useState(0.4)
  const [verifiedPerks, setVerifiedPerks] = useState<string[]>([])
  const [customPerk, setCustomPerk] = useState("")
  const [forbiddenClaims, setForbiddenClaims] = useState<string[]>([])
  const [customForbidden, setCustomForbidden] = useState("")
  const [offerings, setOfferings] = useState<OfferingDraft[]>([])
  const [newOffName, setNewOffName] = useState("")
  const [newOffSeo, setNewOffSeo] = useState("")

  useEffect(() => {
    let active = true
    fetch("/api/merchant/reality-profile")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data?.ok) return
        if (data.memoryStats) setMemoryStats(data.memoryStats)
        if (data.profile) {
          setPrimaryCategoryId(data.profile.primaryCategoryId || "bakery")
          setBusinessFormatTag(data.profile.businessFormatTag || "")
          setLocalityPrimary(data.profile.localityPrimary || "")
          setCity(data.profile.city || "")
          setLandmarkAnchor(data.profile.landmarkAnchor || "")
          setGeoKeywords(Array.isArray(data.profile.geoKeywords) ? data.profile.geoKeywords : [])
          setGeoInjectionRate(
            typeof data.profile.geoInjectionRate === "number" ? data.profile.geoInjectionRate : 0.4
          )
          setVerifiedPerks(Array.isArray(data.profile.verifiedPerks) ? data.profile.verifiedPerks : [])
          setForbiddenClaims(Array.isArray(data.profile.forbiddenClaims) ? data.profile.forbiddenClaims : [])
        }
        if (Array.isArray(data.offerings)) {
          setOfferings(data.offerings)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string, max: number) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item))
    } else if (list.length < max) {
      setList([...list, item])
    }
  }

  const handleSave = async () => {
    setStatusMsg(null)
    if (!businessFormatTag.trim() || !localityPrimary.trim() || !city.trim()) {
      setStatusMsg({ type: "err", text: "Please fill Business Format, Primary Locality, and City." })
      return
    }
    setSaving(true)
    try {
      const res = await fetch("/api/merchant/reality-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          primaryCategoryId,
          businessFormatTag: businessFormatTag.trim(),
          localityPrimary: localityPrimary.trim(),
          city: city.trim(),
          landmarkAnchor: landmarkAnchor.trim() || null,
          geoKeywords,
          geoInjectionRate,
          verifiedPerks,
          forbiddenClaims,
          offerings,
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.ok) {
        setStatusMsg({ type: "err", text: data?.error || "Failed to save Reality Profile." })
      } else {
        if (Array.isArray(data.offerings)) setOfferings(data.offerings)
        setStatusMsg({ type: "ok", text: "V2 Store Reality Profile saved! Reviews will now stay grounded." })
      }
    } catch {
      setStatusMsg({ type: "err", text: "Network error while saving." })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              V2 Store Reality Diary & Anti-Spam Memory
            </h3>
            <p className="text-xs text-slate-500">
              2-Minute setup so AI writes 100% factual reviews without repeating phrasing.
            </p>
          </div>
        </div>
      </div>

      {/* V2 Anti-Spam Memory Status Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 text-xs">
        <div>
          <span className="text-slate-500 block">Rolling Memory</span>
          <strong className="text-slate-900 dark:text-slate-100">
            {memoryStats.copiedCount} / 50 Copied Reviews
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block">Geo-Keyword Rate (Last 10)</span>
          <strong className="text-slate-900 dark:text-slate-100">
            {Math.round(memoryStats.geoRateLast10 * 100)}% (Target {Math.round(geoInjectionRate * 100)}%)
          </strong>
        </div>
        <div>
          <span className="text-slate-500 block">Length Mix (Last 10)</span>
          <strong className="text-slate-900 dark:text-slate-100">
            S: {memoryStats.lengthMixLast10.SHORT} / M: {memoryStats.lengthMixLast10.MEDIUM} / D:{" "}
            {memoryStats.lengthMixLast10.DETAILED}
          </strong>
        </div>
      </div>

      {loading ? (
        <div className="py-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading V2 Reality Profile...
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Primary Business Category
              </label>
              <select
                value={primaryCategoryId}
                onChange={(e) => setPrimaryCategoryId(e.target.value)}
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              >
                {CORE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Business Format Tag
              </label>
              <input
                type="text"
                value={businessFormatTag}
                onChange={(e) => setBusinessFormatTag(e.target.value)}
                placeholder="e.g. Takeaway Live Cake Shop"
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Primary Locality / Area
              </label>
              <input
                type="text"
                value={localityPrimary}
                onChange={(e) => setLocalityPrimary(e.target.value)}
                placeholder="e.g. Manjalpur"
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Vadodara"
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Optional Landmark
              </label>
              <input
                type="text"
                value={landmarkAnchor}
                onChange={(e) => setLandmarkAnchor(e.target.value)}
                placeholder="e.g. Near EVA Mall"
                className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Geo-Keyword Injection Rate: {Math.round(geoInjectionRate * 100)}%
              </label>
              <input
                type="range"
                min={0}
                max={60}
                step={5}
                value={Math.round(geoInjectionRate * 100)}
                onChange={(e) => setGeoInjectionRate(Number(e.target.value) / 100)}
                className="w-full accent-[#1A73E8]"
              />
              <p className="text-[11px] text-slate-500">40% Google spam filter ke liye sabse safe hai</p>
            </div>
          </div>

          {/* Geo-Keywords (Max 5) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Geo-Keywords (Max 5)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={geoInput}
                onChange={(e) => setGeoInput(e.target.value)}
                placeholder="e.g. Manjalpur, Vadodara"
                className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const val = geoInput.trim()
                  if (val && geoKeywords.length < 5 && !geoKeywords.includes(val)) {
                    setGeoKeywords([...geoKeywords, val])
                    setGeoInput("")
                  }
                }}
                className="px-3 h-8 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {geoKeywords.map((kw) => (
                <span
                  key={kw}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-[11px]"
                >
                  {kw}
                  <button
                    type="button"
                    onClick={() => setGeoKeywords(geoKeywords.filter((x) => x !== kw))}
                    className="text-blue-500 hover:text-red-600 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Verified True Perks */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Verified True Perks (Max 15)
            </label>
            <div className="flex flex-wrap gap-2">
              {PERK_PRESETS.map((perk) => (
                <label key={perk} className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verifiedPerks.includes(perk)}
                    onChange={() => toggleItem(verifiedPerks, setVerifiedPerks, perk, 15)}
                  />
                  <span>{perk}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customPerk}
                onChange={(e) => setCustomPerk(e.target.value)}
                placeholder="Add custom verified perk..."
                className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const v = customPerk.trim()
                  if (v && verifiedPerks.length < 15 && !verifiedPerks.includes(v)) {
                    setVerifiedPerks([...verifiedPerks, v])
                    setCustomPerk("")
                  }
                }}
                className="px-3 h-8 rounded-lg border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                + Perk
              </button>
            </div>
          </div>

          {/* Forbidden False Claims */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Forbidden False Claims (Max 30)
            </label>
            <div className="flex flex-wrap gap-2">
              {FORBIDDEN_PRESETS.map((claim) => (
                <label key={claim} className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={forbiddenClaims.includes(claim)}
                    onChange={() => toggleItem(forbiddenClaims, setForbiddenClaims, claim, 30)}
                  />
                  <span>{claim}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customForbidden}
                onChange={(e) => setCustomForbidden(e.target.value)}
                placeholder="Add forbidden claim..."
                className="flex-1 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const v = customForbidden.trim()
                  if (v && forbiddenClaims.length < 30 && !forbiddenClaims.includes(v)) {
                    setForbiddenClaims([...forbiddenClaims, v])
                    setCustomForbidden("")
                  }
                }}
                className="px-3 h-8 rounded-lg border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                + Ban
              </button>
            </div>
          </div>

          {/* Verified Offerings Manager */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Verified Offerings (Max 15 — Shown as 2-Tap QR Chips)
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={newOffName}
                onChange={(e) => setNewOffName(e.target.value)}
                placeholder="Offering Name (e.g. Dutch Truffle Cake)"
                className="flex-1 min-w-[160px] h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
              <input
                type="text"
                value={newOffSeo}
                onChange={(e) => setNewOffSeo(e.target.value)}
                placeholder="SEO Keyword (optional)"
                className="flex-1 min-w-[140px] h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const dn = newOffName.trim()
                  if (dn && offerings.length < 15 && !offerings.some((o) => o.displayName === dn)) {
                    setOfferings([
                      ...offerings,
                      {
                        displayName: dn,
                        subType: primaryCategoryId,
                        seoKeyword: newOffSeo.trim() || dn,
                        isActive: true,
                        selectedCount: 0,
                      },
                    ])
                    setNewOffName("")
                    setNewOffSeo("")
                  }
                }}
                className="inline-flex items-center gap-1 px-3 h-8 rounded-lg bg-[#1A73E8] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>

            {offerings.length > 0 && (
              <div className="space-y-1.5">
                {offerings.map((off, idx) => (
                  <div
                    key={off.displayName + idx}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <input
                        type="checkbox"
                        checked={off.isActive}
                        onChange={() =>
                          setOfferings(
                            offerings.map((o, i) => (i === idx ? { ...o, isActive: !o.isActive } : o))
                          )
                        }
                      />
                      <span className="font-semibold truncate">{off.displayName}</span>
                      <span className="text-[11px] text-slate-500 truncate">({off.seoKeyword})</span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                        {off.selectedCount ?? 0} copied
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOfferings(offerings.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {statusMsg && (
            <div
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                statusMsg.type === "ok"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {statusMsg.type === "ok" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>{saving ? "Saving..." : "Save Reality Profile"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
