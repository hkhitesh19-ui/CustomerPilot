"use client"

import { Camera, MessageCircle, Sparkles } from "lucide-react"

export interface V2OfferingChip {
  id: string
  displayName: string
  subType?: string
}

export const V2_VIBE_CHIPS = [
  "Fresh / Quality",
  "Polite Staff",
  "Clean & Hygienic",
  "Quick Service",
] as const

export function buildOwnerWhatsAppShieldUrl(
  rawPhone?: string | null,
  merchantName?: string
): string | null {
  if (!rawPhone || typeof rawPhone !== "string") return null
  const digits = rawPhone.replace(/\D/g, "")
  if (digits.length < 10) return null
  const normalized = digits.length === 10 ? `91${digits}` : digits
  const store = (merchantName || "your store").trim()
  const text = encodeURIComponent(
    `Hi ${store}, I wanted to share a quick suggestion/feedback from my recent visit.`
  )
  return `https://wa.me/${normalized}?text=${text}`
}

export interface MarkCopiedKeepalivePayload {
  merchantId: string
  memoryLogId?: string | null
  copiedText: string
  offeringId?: string | null
  selectedDraftIndex: 1 | 2 | 3
  itemName?: string
}

export function fireMarkCopiedKeepalive(
  payload: MarkCopiedKeepalivePayload,
  lastTrackedLogIdRef?: { current: string | null }
): boolean {
  if (typeof fetch === "undefined") return false
  if (!payload.merchantId || !payload.copiedText?.trim()) return false

  if (lastTrackedLogIdRef) {
    const dedupKey = payload.memoryLogId
      ? payload.memoryLogId
      : `__text__:${payload.merchantId}:${payload.copiedText.trim().slice(0, 120)}`
    if (lastTrackedLogIdRef.current === dedupKey) {
      return false
    }
    lastTrackedLogIdRef.current = dedupKey
  }

  fetch("/api/reviews/mark-copied", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {})

  return true
}

export function V2MicroContextBar({
  offerings,
  selectedOfferingId,
  selectedVibe,
  onSelectOffering,
  onSelectVibe,
  disabled,
}: {
  offerings: V2OfferingChip[]
  selectedOfferingId: string | null
  selectedVibe: string | null
  onSelectOffering: (offering: V2OfferingChip | null) => void
  onSelectVibe: (vibe: string | null) => void
  disabled?: boolean
}) {
  return (
    <div className="space-y-2.5 rounded-xl border border-blue-100 bg-blue-50/40 p-2.5">
      {/* Tap 1: Verified Offerings */}
      {offerings.length > 0 && (
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#1A73E8]" />
            <span>1. What did you try? (Tap to customize)</span>
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {offerings.map((off) => {
              const active = selectedOfferingId === off.id
              return (
                <button
                  key={off.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelectOffering(active ? null : off)}
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1A73E8] text-white border-[#1A73E8] shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[#1A73E8]/50"
                  }`}
                >
                  {off.displayName}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Tap 2: Optional Vibe Chip */}
      <div className="space-y-1">
        <p className="text-[11px] font-semibold text-slate-600">
          2. What stood out? (Optional)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {V2_VIBE_CHIPS.map((vibe) => {
            const active = selectedVibe === vibe
            return (
              <button
                key={vibe}
                type="button"
                disabled={disabled}
                onClick={() => onSelectVibe(active ? null : vibe)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-emerald-400"
                }`}
              >
                {vibe}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function V2PhotoNudgeAndShield({
  ownerWhatsAppPhone,
  merchantName,
}: {
  ownerWhatsAppPhone?: string | null
  merchantName?: string
}) {
  const waUrl = buildOwnerWhatsAppShieldUrl(ownerWhatsAppPhone, merchantName)

  return (
    <div className="space-y-2 pt-1">
      {/* Photo Attachment Nudge */}
      <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-[11px] text-amber-900">
        <Camera className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
        <span className="leading-snug">
          Tip: Google par review paste karte waqt apni 1 asli photo zaroor lagayein — aapka feedback aur helpful banta hai.
        </span>
      </div>

      {/* Policy-Safe Owner WhatsApp Shield (Never gates Google Review) */}
      {waUrl && (
        <div className="text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 hover:text-emerald-700 hover:underline transition-colors py-1 px-2"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Koi issue ya suggestion tha? Seedha store owner ko WhatsApp par batayein</span>
          </a>
        </div>
      )}
    </div>
  )
}
