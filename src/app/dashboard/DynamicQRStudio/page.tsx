"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  QrCode as QrIcon, Download, ExternalLink, RefreshCw, Smartphone, Monitor,
  Share2, CheckCircle2, AlertCircle, Sparkles, Edit3, Save, Copy, Eye, Zap,
  ShieldCheck, Printer, Trash2, Globe, Plus, ArrowRight, Check, Image as ImageIcon,
  X, Wand2, AlertTriangle
} from "lucide-react"
import { sanitizeDestinationUrl, detectMultipleUrls } from "@/lib/url-sanitizer"
import {
  subscribeMerchantLogoUpdate,
  downloadFullHdStandeeJpg,
  type StandeeLogoSize,
} from "@/lib/logo-sync"

export default function DynamicQRStudioPage() {
  const { toast } = useToast()
  const [merchantId, setMerchantId] = useState<string | null>(null)
  const [merchantProfile, setMerchantProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [qrCodes, setQrCodes] = useState<any[]>([])
  const [selectedQr, setSelectedQr] = useState<any>(null)
  const [logoSize, setLogoSize] = useState<StandeeLogoSize>("xl")
  const [downloadingHd, setDownloadingHd] = useState(false)

  // Auto-sync logo whenever updated on ANY other standee / digital card
  useEffect(() => {
    if (!merchantId) return
    return subscribeMerchantLogoUpdate(merchantId, (newLogoUrl) => {
      setMerchantProfile((prev: any) => (prev ? { ...prev, logoUrl: newLogoUrl } : prev))
      fetchQrs(merchantId)
    })
  }, [merchantId])

  // Creation State
  const [newLabel, setNewLabel] = useState("")
  const [newDestUrl, setNewDestUrl] = useState("")
  const [destInputMode, setDestInputMode] = useState<"url" | "whatsapp">("url")
  const [waPhoneInput, setWaPhoneInput] = useState("")
  const [waPrefilledMsg, setWaPrefilledMsg] = useState("")
  const [logoChoice, setLogoChoice] = useState<"store_logo" | "custom_icon" | "no_logo">("store_logo")

  const syncWhatsAppDestination = (rawPhone: string, rawMsg: string) => {
    const digits = rawPhone.replace(/\D/g, "")
    if (!digits) {
      setNewDestUrl("")
      return
    }
    const normalized = digits.length === 10 ? `91${digits}` : digits
    const trimmedMsg = rawMsg.trim()
    setNewDestUrl(
      trimmedMsg
        ? `https://wa.me/${normalized}?text=${encodeURIComponent(trimmedMsg)}`
        : `https://wa.me/${normalized}`
    )
  }
  const [customLogoUrl, setCustomLogoUrl] = useState("")
  const [customStandeeTopLogo, setCustomStandeeTopLogo] = useState<string | null>(null)
  const [customQrImages, setCustomQrImages] = useState<Record<string, string>>({})
  const [onlyQrWithLogo, setOnlyQrWithLogo] = useState(true)
  const [creating, setCreating] = useState(false)
  const [previewQrDataUrl, setPreviewQrDataUrl] = useState<string | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)

  // Preset SVG icons for QR Center
  const PRESET_QR_ICONS: { label: string; dataUrl: string }[] = [
    {
      label: "WhatsApp",
      dataUrl:
        "data:image/svg+xml;base64," +
        (typeof window !== "undefined"
          ? btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#25D366"/><path fill="#fff" d="M32 14a17.9 17.9 0 0 0-15.4 27.1L14 50l9.2-2.4A18 18 0 1 0 32 14zm10.4 25.4c-.4 1.2-2.5 2.3-3.5 2.4-.9.1-2 .2-3.3-.2-.8-.3-1.8-.6-3.1-1.2-5.4-2.3-8.9-7.8-9.2-8.2-.3-.4-2.2-2.9-2.2-5.6s1.4-4 1.9-4.5c.5-.5 1.1-.7 1.5-.7h1.1c.3 0 .8-.1 1.2.9.5 1.1 1.6 3.8 1.7 4.1.1.3.2.6 0 1-.2.4-.3.6-.6 1-.3.3-.6.7-.8 1-.3.3-.6.6-.2 1.2.3.6 1.5 2.5 3.2 4 2.2 2 4.1 2.6 4.7 2.9.6.3.9.2 1.3-.1.4-.4 1.5-1.7 1.9-2.3.4-.6.8-.5 1.3-.3.6.2 3.6 1.7 4.2 2 .6.3 1 .4 1.1.7.2.3.2 1.6-.2 2.8z"/></svg>')
          : ""),
    },
    {
      label: "Instagram",
      dataUrl:
        "data:image/svg+xml;base64," +
        (typeof window !== "undefined"
          ? btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#E1306C"/><rect x="16" y="16" width="32" height="32" rx="9" fill="none" stroke="#fff" stroke-width="4"/><circle cx="32" cy="32" r="7.5" fill="none" stroke="#fff" stroke-width="4"/><circle cx="42" cy="22" r="2.5" fill="#fff"/></svg>')
          : ""),
    },
    {
      label: "Google",
      dataUrl:
        "data:image/svg+xml;base64," +
        (typeof window !== "undefined"
          ? btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#4285F4"/><text x="32" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="34" fill="#fff">G</text></svg>')
          : ""),
    },
    {
      label: "Shop",
      dataUrl:
        "data:image/svg+xml;base64," +
        (typeof window !== "undefined"
          ? btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0F766E"/><path fill="#fff" d="M18 24h28l-2 22H20l-2-22zm8-2a6 6 0 0 1 12 0h-3a3 3 0 0 0-6 0h-3z"/></svg>')
          : ""),
    },
    {
      label: "Star",
      dataUrl:
        "data:image/svg+xml;base64," +
        (typeof window !== "undefined"
          ? btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#F59E0B"/><path fill="#fff" d="M32 14l5.4 11 12.1 1.8-8.7 8.5 2 12-10.8-5.7-10.8 5.7 2-12-8.7-8.5 12.1-1.8z"/></svg>')
          : ""),
    },
  ]

  // Shared image file -> resized PNG data URL helper (for Top Logo & QR Center Icon)
  const handleImageFileToDataUrl = (
    e: React.ChangeEvent<HTMLInputElement>,
    maxDim: number,
    onDone: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid Image", description: "Please upload PNG, JPG, WebP or SVG.", variant: "destructive" })
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim))
        const w = Math.max(1, Math.round((img.width || maxDim) * scale))
        const h = Math.max(1, Math.round((img.height || maxDim) * scale))
        const canvas = document.createElement("canvas")
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h)
          onDone(canvas.toDataURL("image/png"))
        }
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  }

  // Load saved Top Logo & custom QR icons from localStorage when merchant changes
  useEffect(() => {
    if (!merchantId || typeof window === "undefined") return
    const savedTop = localStorage.getItem(`cp_standee_top_logo_${merchantId}`)
    setCustomStandeeTopLogo(savedTop || null)
  }, [merchantId])

  // In-line Edit Destination State
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editUrl, setEditUrl] = useState("")
  const [savingEdit, setSavingEdit] = useState(false)

  // 1. Fetch current merchant and all dynamic QRs
  useEffect(() => {
    async function init() {
      try {
        const res = await fetch("/api/auth/me")
        const data = await res.json()
        if (data.authenticated && data.merchant) {
          setMerchantId(data.merchant.id)
          setMerchantProfile(data.merchant)
          fetchQrs(data.merchant.id)
        } else {
          fetchQrs()
        }
      } catch {
        fetchQrs()
      }
    }
    init()
  }, [])

  const fetchQrs = async (mId?: string) => {
    setLoading(true)
    const targetMId = mId || merchantId
    try {
      const headers: Record<string, string> = {}
      if (targetMId) headers["x-merchant-id"] = targetMId

      const url = targetMId ? `/api/qr-codes?merchantId=${targetMId}` : "/api/qr-codes"
      const res = await fetch(url, { headers })
      const data = await res.json()
      if (data.success && data.qrCodes) {
        setQrCodes(data.qrCodes)
        if (data.qrCodes.length > 0 && data.qrCodes[0].merchant) {
          setMerchantProfile((prev: any) => ({ ...prev, ...data.qrCodes[0].merchant }))
        }
        if (data.qrCodes.length > 0 && !selectedQr) {
          setSelectedQr(data.qrCodes[0])
        }
        // Hydrate any saved custom QR center icons from localStorage
        if (targetMId && typeof window !== "undefined") {
          data.qrCodes.forEach(async (qr: any) => {
            const savedIcon = localStorage.getItem(`cp_qr_icon_${targetMId}_${qr.id}`)
            if (savedIcon && qr.publicUrl) {
              try {
                const pRes = await fetch("/api/qr-codes/preview", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ url: qr.publicUrl, noLogo: false, customLogoUrl: savedIcon }),
                })
                const pData = await pRes.json()
                if (pData.success && pData.qrDataUrl) {
                  setCustomQrImages((prev) => ({ ...prev, [qr.id]: pData.qrDataUrl }))
                }
              } catch {}
            }
          })
        }
      }
    } catch {
      toast({ title: "Notice", description: "Loading QR codes...", variant: "default" })
    } finally {
      setLoading(false)
    }
  }

  // 2. Generate Live Preview on the fly
  const handleGeneratePreview = async () => {
    if (!newDestUrl.trim()) {
      toast({ title: "URL Required", description: "Please enter any destination URL first.", variant: "destructive" })
      return
    }
    setPreviewLoading(true)
    try {
      const res = await fetch("/api/qr-codes/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: newDestUrl.trim(),
          noLogo: logoChoice === "no_logo",
          customLogoUrl: logoChoice === "custom_icon" ? (customLogoUrl.trim() || undefined) : undefined
        })
      })
      const data = await res.json()
      if (data.success && data.qrDataUrl) {
        setPreviewQrDataUrl(data.qrDataUrl)
        toast({ title: "Preview Generated!", description: "High-resolution QR code preview rendered." })
      } else {
        toast({ title: "Error", description: data.error || "Failed to generate preview", variant: "destructive" })
      }
    } catch {
      toast({ title: "Error", description: "Failed to generate QR preview", variant: "destructive" })
    } finally {
      setPreviewLoading(false)
    }
  }

  // 3. Smart Paste & Auto-Clean Handlers
  const handlePasteNewDest = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pastedText = e.clipboardData.getData("text")
    if (pastedText && (pastedText.includes("http://") || pastedText.includes("https://"))) {
      e.preventDefault()
      const sanitized = sanitizeDestinationUrl(pastedText)
      const finalUrl = sanitized.isValid ? sanitized.cleanUrl : pastedText.trim()
      setNewDestUrl(finalUrl)
      if (sanitized.hadMultipleUrls) {
        toast({
          title: "Clean Link Pasted! ✨",
          description: "Detected multiple pasted links — automatically cleaned to single valid destination URL."
        })
      }
    }
  }

  const handleAutoCleanNewDest = () => {
    const sanitized = sanitizeDestinationUrl(newDestUrl)
    if (sanitized.cleanUrl) {
      setNewDestUrl(sanitized.cleanUrl)
      toast({
        title: "URL Cleaned! ✨",
        description: `Cleaned to: ${sanitized.cleanUrl}`
      })
    }
  }

  // 4. Create & Save New Dynamic QR
  const handleCreateQr = async () => {
    if (!newDestUrl.trim()) {
      toast({ title: "Destination URL Required", description: "Enter any valid URL (Website, Google Review, Instagram, Menu, etc.)", variant: "destructive" })
      return
    }

    const validation = sanitizeDestinationUrl(newDestUrl)
    if (!validation.isValid) {
      toast({
        title: "Invalid Destination URL",
        description: validation.error || "Please enter a valid web URL (e.g. https://...)",
        variant: "destructive"
      })
      return
    }

    const cleanDest = validation.cleanUrl
    setNewDestUrl(cleanDest)

    setCreating(true)
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" }
      if (merchantId) headers["x-merchant-id"] = merchantId

      const res = await fetch("/api/qr-codes", {
        method: "POST",
        headers,
        body: JSON.stringify({
          label: newLabel.trim() || "Dynamic QR",
          currentDest: cleanDest,
          redirectMode: "DIRECT",
          noLogo: logoChoice === "no_logo"
        })
      })
      const data = await res.json()
      if (data.success && data.qrCode) {
        const createdQrId = data.qrCode.id
        if (logoChoice === "custom_icon" && customLogoUrl.trim() && merchantId && typeof window !== "undefined") {
          localStorage.setItem(`cp_qr_icon_${merchantId}_${createdQrId}`, customLogoUrl.trim())
        }
        toast({ title: "Dynamic QR Created! 🚀", description: "Saved to your Dynamic QR Library below." })
        setNewLabel("")
        setNewDestUrl("")
        setWaPhoneInput("")
        setWaPrefilledMsg("")
        setPreviewQrDataUrl(null)
        await fetchQrs()
      } else {
        toast({ title: "Creation Failed", description: data.error || "Could not create QR code", variant: "destructive" })
      }
    } catch {
      toast({ title: "Error", description: "Failed to create QR code", variant: "destructive" })
    } finally {
      setCreating(false)
    }
  }

  // 5. Update Destination URL for an existing Dynamic QR
  const handleSaveDestination = async (qrId: string, destUrl: string) => {
    if (!destUrl.trim()) {
      toast({ title: "Invalid URL", description: "Destination URL cannot be empty.", variant: "destructive" })
      return
    }

    const validation = sanitizeDestinationUrl(destUrl)
    if (!validation.isValid) {
      toast({
        title: "Invalid Destination URL",
        description: validation.error || "Please enter a valid web URL.",
        variant: "destructive"
      })
      return
    }

    const cleanDest = validation.cleanUrl

    setSavingEdit(true)
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" }
      if (merchantId) headers["x-merchant-id"] = merchantId

      const res = await fetch(`/api/qr-codes/${qrId}/destination`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          destination: cleanDest,
          note: "Updated from Dynamic QR Studio"
        })
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "Destination Updated! ✅", description: "Your printed QR code will now immediately redirect to this new URL." })
        setEditingId(null)
        fetchQrs()
      } else {
        toast({ title: "Update Failed", description: data.error || "Failed to update", variant: "destructive" })
      }
    } catch {
      toast({ title: "Error", description: "Failed to update destination", variant: "destructive" })
    } finally {
      setSavingEdit(false)
    }
  }

  // 5. Delete Dynamic QR
  const handleDeleteQr = async (qrId: string) => {
    if (!confirm("Are you sure you want to delete this Dynamic QR code? Printed copies will stop redirecting.")) return
    try {
      const headers: Record<string, string> = {}
      if (merchantId) headers["x-merchant-id"] = merchantId

      const res = await fetch(`/api/qr-codes/${qrId}`, {
        method: "DELETE",
        headers
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "Deleted", description: "Dynamic QR code removed." })
        fetchQrs()
      }
    } catch {
      toast({ title: "Error", description: "Failed to delete QR code", variant: "destructive" })
    }
  }

  // Helper download
  const downloadDataUrl = (dataUrl: string, filename: string) => {
    const a = document.createElement("a")
    a.href = dataUrl
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8 font-sans">
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-teal-100 text-teal-800">
              <QrIcon className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-slate-900">Dynamic QR Studio</h1>
            <Badge className="bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-2.5 py-0.5">
              Dynamic QR Engine
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Generate permanent dynamic QR codes for <strong>ANY link</strong> (Website, Google Reviews, Instagram, PDF Menu, Offers). Print once, edit destination anytime, zero ads.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => fetchQrs()} variant="outline" size="sm" className="rounded-xl gap-1.5 text-xs text-slate-600">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </Button>
        </div>
      </div>

      {/* 2. Top Section: Creator Console + Live Dynamic Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Creator Console (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-slate-200 shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-teal-50/70 via-slate-50 to-white border-b border-slate-100 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-600" />
                    <span>Create New Dynamic QR Code</span>
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-500 mt-0.5">
                    Enter any website, document, social profile, or review link below.
                  </CardDescription>
                </div>
                <Badge variant="outline" className="border-teal-300 text-teal-700 bg-teal-50 text-[10px] font-bold">
                  Zero Third-Party APIs
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-5">
              {/* Field 1: Campaign / QR Label */}
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-slate-700">QR Name / Campaign Label</Label>
                <Input
                  placeholder="e.g. Counter Google Review Standee, Table 4 Menu, Summer Promo"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  className="rounded-xl border-slate-200 text-xs py-2.5 focus:border-teal-500"
                />
              </div>

              {/* Field 2: Target Destination URL / WhatsApp Pre-filled Message */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-teal-600" />
                    <span>Destination Type</span>
                  </Label>
                  <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setDestInputMode("url")}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                        destInputMode === "url" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                      }`}
                    >
                      Any URL
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDestInputMode("whatsapp")
                        if (!waPhoneInput && merchantProfile?.whatsappPhone) {
                          setWaPhoneInput(merchantProfile.whatsappPhone)
                          syncWhatsAppDestination(merchantProfile.whatsappPhone, waPrefilledMsg)
                        }
                      }}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                        destInputMode === "whatsapp" ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600"
                      }`}
                    >
                      WhatsApp + Message
                    </button>
                  </div>
                </div>

                {destInputMode === "whatsapp" ? (
                  <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                    <div className="space-y-1">
                      <Label className="text-[11px] font-bold text-slate-700">
                        WhatsApp Number (with country code) *
                      </Label>
                      <Input
                        placeholder="e.g. 917203824012"
                        value={waPhoneInput}
                        onChange={(e) => {
                          setWaPhoneInput(e.target.value)
                          syncWhatsAppDestination(e.target.value, waPrefilledMsg)
                        }}
                        className="rounded-xl border-emerald-200 bg-white text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] font-bold text-slate-700">
                        Pre-filled Message (Optional)
                      </Label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Hi! I would like to place an order / see today's menu."
                        value={waPrefilledMsg}
                        onChange={(e) => {
                          setWaPrefilledMsg(e.target.value)
                          syncWhatsAppDestination(waPhoneInput, e.target.value)
                        }}
                        className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    {newDestUrl && (
                      <div className="text-[10px] font-mono text-emerald-800 bg-white/80 px-2.5 py-1.5 rounded-lg border border-emerald-200 break-all">
                        Generated Link: {newDestUrl}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Destination URL (Edit Box)</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">Can be changed anytime later</span>
                        {newDestUrl && (
                          <button
                            type="button"
                            onClick={() => setNewDestUrl("")}
                            className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-0.5"
                          >
                            <X className="w-3 h-3" /> Clear
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="relative">
                      <Input
                        placeholder="https://maps.app.goo.gl/... or https://yourstore.com/menu.pdf"
                        value={newDestUrl}
                        onChange={(e) => setNewDestUrl(e.target.value)}
                        onPaste={handlePasteNewDest}
                        className={`rounded-xl text-xs py-2.5 font-mono pr-8 transition-colors ${
                          detectMultipleUrls(newDestUrl)
                            ? "border-amber-400 bg-amber-50/40 text-amber-950 focus:border-amber-500"
                            : "border-slate-200 focus:border-teal-500"
                        }`}
                      />
                      {newDestUrl && (
                        <button
                          type="button"
                          onClick={() => setNewDestUrl("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                          title="Clear input"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Multiple URLs Warning Banner & 1-Click Auto-Clean */}
                {detectMultipleUrls(newDestUrl) && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>
                        <strong>Multiple URLs detected:</strong> Two links appear to be glued together.
                      </span>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAutoCleanNewDest}
                      className="rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] h-7 gap-1 shrink-0"
                    >
                      <Wand2 className="w-3 h-3" /> Auto-Clean URL
                    </Button>
                  </div>
                )}

                <p className="text-[11px] text-slate-500">
                  Tip: Paste your Google Maps review link, Instagram page, food menu PDF, or WhatsApp chat link.
                </p>
              </div>

              {/* Field 3: Center Logo / Icon Style (Store Logo vs Custom Icon vs Clean) */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <Label className="text-xs font-bold text-slate-700">QR Center Logo / Icon Style</Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLogoChoice("store_logo")}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                      logoChoice === "store_logo"
                        ? "border-teal-500 bg-teal-50/50 shadow-sm"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg shrink-0 ${logoChoice === "store_logo" ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Store Logo</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Default brand logo</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLogoChoice("custom_icon")}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                      logoChoice === "custom_icon"
                        ? "border-teal-500 bg-teal-50/50 shadow-sm"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg shrink-0 ${logoChoice === "custom_icon" ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Custom Icon</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Upload any icon / pick preset</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLogoChoice("no_logo")}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                      logoChoice === "no_logo"
                        ? "border-teal-500 bg-teal-50/50 shadow-sm"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg shrink-0 ${logoChoice === "no_logo" ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                      <QrIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Without Logo</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Clean black &amp; white QR</div>
                    </div>
                  </button>
                </div>

                {logoChoice === "custom_icon" && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-700">Pick Preset or Upload Any Icon (Center of QR):</span>
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-[11px] font-bold">
                        <ImageIcon className="w-3 h-3" />
                        <span>Upload Icon</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageFileToDataUrl(e, 240, (d) => setCustomLogoUrl(d))}
                        />
                      </label>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {PRESET_QR_ICONS.map((ic) => (
                        <button
                          key={ic.label}
                          type="button"
                          onClick={() => setCustomLogoUrl(ic.dataUrl)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-all ${
                            customLogoUrl === ic.dataUrl
                              ? "border-teal-600 bg-teal-50 text-teal-900"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <img src={ic.dataUrl} alt={ic.label} className="w-4 h-4 rounded" />
                          <span>{ic.label}</span>
                        </button>
                      ))}
                      {customLogoUrl && (
                        <button
                          type="button"
                          onClick={() => setCustomLogoUrl("")}
                          className="text-[11px] text-rose-600 hover:text-rose-700 font-semibold px-2"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
                <Button
                  onClick={handleGeneratePreview}
                  disabled={previewLoading || !newDestUrl.trim()}
                  variant="outline"
                  className="w-full sm:w-auto rounded-xl text-xs font-bold border-slate-300 text-slate-700 hover:bg-slate-50 gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-teal-600" />
                  <span>{previewLoading ? "Generating..." : "Generate Live Preview"}</span>
                </Button>

                <Button
                  onClick={handleCreateQr}
                  disabled={creating || !newDestUrl.trim()}
                  className="w-full sm:flex-1 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white shadow-md shadow-teal-600/20 gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>{creating ? "Creating Dynamic QR..." : "Create & Save Dynamic QR"}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Dynamic Preview Card (5 cols) */}
        <div className="lg:col-span-5">
          <Card className="border-slate-200 shadow-sm rounded-2xl bg-white overflow-hidden sticky top-6">
            <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/70 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold text-slate-900">Active QR Preview</CardTitle>
                <CardDescription className="text-[11px] text-slate-500">
                  {previewQrDataUrl ? "Instant Preview (Unsaved)" : selectedQr?.label || "Select or create a QR"}
                </CardDescription>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 text-[10px] font-bold">
                100% Dynamic
              </Badge>
            </CardHeader>

            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
              {(() => {
                const activeTopLogo = customStandeeTopLogo || merchantProfile?.logoUrl || null
                const activeSavedQrImg = selectedQr
                  ? customQrImages[selectedQr.id] || selectedQr.qrDataUrl
                  : null
                const activeQrImg = previewQrDataUrl || activeSavedQrImg
                const activeCleanQrImg = selectedQr?.cleanQrDataUrl || activeQrImg
                const activeTitle = (previewQrDataUrl ? newLabel : selectedQr?.label || "Scan Dynamic QR").replace(/^\[NO_LOGO\]\s*/i, "")

                const openCleanPrint = (mode: "standee" | "only_qr") => {
                  const qrSrc =
                    mode === "only_qr"
                      ? onlyQrWithLogo
                        ? activeQrImg
                        : activeCleanQrImg
                      : activeQrImg
                  if (!qrSrc) return
                  const win = window.open("", "_blank", "width=720,height=900")
                  if (!win) {
                    window.print()
                    return
                  }
                  const bodyHtml =
                    mode === "only_qr"
                      ? `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:95vh;">
                           <img src="${qrSrc}" style="width:360px;height:360px;object-fit:contain;" />
                         </div>`
                      : `<div style="display:flex;align-items:center;justify-content:center;min-height:95vh;">
                           <div style="width:340px;padding:24px;border:4px solid #0f172a;border-radius:24px;text-align:center;font-family:Arial,sans-serif;">
                             ${activeTopLogo ? `<img src="${activeTopLogo}" style="max-height:130px;max-width:260px;object-fit:contain;margin-bottom:12px;" />` : `<div style="font-weight:900;font-size:18px;margin-bottom:12px;">${merchantProfile?.name || "Your Store"}</div>`}
                             <div style="display:inline-block;padding:5px 14px;border-radius:999px;background:#0d9488;color:#fff;font-size:12px;font-weight:800;margin-bottom:14px;">${activeTitle}</div>
                             <div><img src="${qrSrc}" style="width:240px;height:240px;object-fit:contain;" /></div>
                             <div style="margin-top:12px;font-size:12px;font-weight:800;color:#334155;letter-spacing:1px;">SCAN WITH ANY CAMERA</div>
                           </div>
                         </div>`
                  win.document.write(`<!doctype html><html><head><title>${activeTitle}</title></head><body style="margin:0;background:#fff;">${bodyHtml}<script>window.onload=function(){setTimeout(function(){window.print();},250);};</script></body></html>`)
                  win.document.close()
                }

                return (
                  <>
                    {/* Branded Counter Standee Preview with Custom Top Logo + L / XL / XXL */}
                    <div className="w-full max-w-[300px] p-5 bg-white rounded-3xl border-4 border-slate-900 shadow-xl flex flex-col items-center space-y-3">
                      {activeTopLogo ? (
                        <img
                          src={activeTopLogo}
                          alt={merchantProfile?.name || "Store Logo"}
                          className={`${
                            logoSize === "xxl"
                              ? "max-h-[155px] max-w-[260px]"
                              : logoSize === "l"
                              ? "max-h-[95px] max-w-[200px]"
                              : "max-h-[125px] max-w-[235px]"
                          } w-auto h-auto object-contain transition-all`}
                        />
                      ) : (
                        <div className="text-sm font-black text-slate-900 uppercase tracking-tight">
                          {merchantProfile?.name || "Your Store"}
                        </div>
                      )}

                      <div className="inline-block px-3 py-1 rounded-full bg-teal-600 text-white text-[10px] font-black tracking-wide">
                        {activeTitle}
                      </div>

                      {activeQrImg ? (
                        <img src={activeQrImg} alt={activeTitle} className="w-44 h-44 object-contain" />
                      ) : (
                        <div className="w-44 h-44 flex flex-col items-center justify-center text-slate-400 gap-2 border border-dashed border-slate-300 rounded-xl">
                          <QrIcon className="w-10 h-10 opacity-40" />
                          <span className="text-xs">No QR Code Selected</span>
                        </div>
                      )}

                      <div className="text-[10px] font-extrabold text-slate-700 tracking-wider">SCAN WITH ANY CAMERA</div>
                    </div>

                    {/* Standee Top Logo Override + Size Controls */}
                    <div className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-700">Standee Top Logo:</span>
                        <div className="flex items-center gap-1.5">
                          <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold">
                            Upload Any Logo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageFileToDataUrl(e, 600, (d) => {
                                  setCustomStandeeTopLogo(d)
                                  if (merchantId && typeof window !== "undefined") {
                                    localStorage.setItem(`cp_standee_top_logo_${merchantId}`, d)
                                  }
                                })
                              }
                            />
                          </label>
                          {customStandeeTopLogo && (
                            <button
                              type="button"
                              onClick={() => {
                                setCustomStandeeTopLogo(null)
                                if (merchantId && typeof window !== "undefined") {
                                  localStorage.removeItem(`cp_standee_top_logo_${merchantId}`)
                                }
                              }}
                              className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-bold text-rose-600"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>

                      {activeTopLogo && (
                        <div className="flex items-center justify-between pt-1 border-t border-slate-200/70">
                          <span className="text-[11px] font-extrabold text-teal-950">Logo Size:</span>
                          <div className="flex items-center gap-1.5">
                            {(["l", "xl", "xxl"] as StandeeLogoSize[]).map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setLogoSize(sz)}
                                className={`px-3 py-1 text-[11px] font-extrabold uppercase rounded-lg transition-all ${
                                  logoSize === sz
                                    ? "bg-teal-700 text-white shadow-xs"
                                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                {sz === "l" ? "L" : sz === "xl" ? "XL ✨" : "XXL 🚀"}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Dynamic URL badge */}
                    <div className="w-full bg-slate-50 rounded-xl p-3 border border-slate-200 text-left space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Dynamic Redirect Endpoint</div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-teal-700 font-semibold truncate">
                          {selectedQr?.publicUrl || (previewQrDataUrl ? "Preview (Save to activate URL)" : "—")}
                        </span>
                        {selectedQr?.publicUrl && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              navigator.clipboard.writeText(selectedQr.publicUrl)
                              toast({ title: "Copied!", description: "Dynamic URL copied to clipboard." })
                            }}
                            className="h-7 px-2 text-[11px] text-slate-600 hover:text-teal-700"
                          >
                            <Copy className="w-3 h-3 mr-1" /> Copy
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Target Destination display */}
                    <div className="w-full bg-slate-50 rounded-xl p-3 border border-slate-200 text-left space-y-1">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Current Target Destination</div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-800 font-medium truncate">
                          {previewQrDataUrl ? newDestUrl : selectedQr?.currentDest || "—"}
                        </span>
                        {(selectedQr?.currentDest || newDestUrl) && (
                          <a
                            href={previewQrDataUrl ? newDestUrl : selectedQr?.currentDest}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-600 hover:text-teal-700 text-xs flex items-center shrink-0"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Download & Print Buttons */}
                    <div className="space-y-2.5 w-full pt-2">
                      <div className="grid grid-cols-2 gap-2 w-full">
                        <Button
                          onClick={async () => {
                            const targetMId = merchantId || merchantProfile?.id
                            if (!targetMId) return
                            setDownloadingHd(true)
                            try {
                              const activeTarget = previewQrDataUrl ? newDestUrl : (selectedQr?.publicUrl || selectedQr?.currentDest || "")
                              const { sizeMB } = await downloadFullHdStandeeJpg({
                                merchantId: targetMId,
                                design: "dynamic_qr",
                                logoSize,
                                fileName: `${(selectedQr?.slug || "dynamic-qr")}-Standee-HD.jpg`,
                                extraParams: {
                                  message: activeTitle,
                                  qrStyle: logoChoice === "no_logo" ? "clean" : "store_logo",
                                  ...(activeTarget ? { targetUrl: activeTarget } : {}),
                                },
                              })
                              toast({
                                title: "Downloaded Full HD Standee! ✅",
                                description: `Dynamic QR Full Standee JPEG (${sizeMB} MB Ultra-HD 600 DPI) downloaded.`,
                              })
                            } catch (e: any) {
                              toast({ title: "Download Failed", description: e.message || "Failed to generate HD standee", variant: "destructive" })
                            } finally {
                              setDownloadingHd(false)
                            }
                          }}
                          disabled={!activeQrImg || downloadingHd}
                          className="rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{downloadingHd ? "Generating HD..." : "Download Standee HD"}</span>
                        </Button>

                        <Button
                          variant="outline"
                          disabled={!activeQrImg}
                          onClick={() => openCleanPrint("standee")}
                          className="rounded-xl text-xs font-bold border-slate-300 text-slate-700 hover:bg-slate-50 gap-1.5"
                        >
                          <Printer className="w-3.5 h-3.5 text-slate-600" />
                          <span>Print Standee</span>
                        </Button>
                      </div>

                      {/* Only QR Print (With Logo vs Without Logo) */}
                      <div className="p-2.5 rounded-xl bg-teal-50/60 border border-teal-200 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-teal-200">
                          <button
                            type="button"
                            onClick={() => setOnlyQrWithLogo(true)}
                            className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
                              onlyQrWithLogo ? "bg-teal-600 text-white" : "text-slate-600"
                            }`}
                          >
                            With Logo
                          </button>
                          <button
                            type="button"
                            onClick={() => setOnlyQrWithLogo(false)}
                            className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
                              !onlyQrWithLogo ? "bg-teal-600 text-white" : "text-slate-600"
                            }`}
                          >
                            Without Logo
                          </button>
                        </div>
                        <Button
                          size="sm"
                          disabled={!activeQrImg}
                          onClick={() => openCleanPrint("only_qr")}
                          className="rounded-lg text-[11px] font-bold bg-teal-700 hover:bg-teal-600 text-white gap-1.5 h-7"
                        >
                          <Printer className="w-3 h-3" />
                          <span>Print Only QR</span>
                        </Button>
                      </div>
                    </div>
                  </>
                )
              })()}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 3. Merchant's Dynamic QR Library (Table / Manager) */}
      <Card className="border-slate-200 shadow-sm rounded-2xl bg-white overflow-hidden">
        <CardHeader className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div>
            <CardTitle className="text-base font-bold text-slate-900">Your Dynamic QR Library</CardTitle>
            <CardDescription className="text-xs text-slate-500 mt-0.5">
              All permanent dynamic QR codes created for your business. Update destinations in real-time.
            </CardDescription>
          </div>
          <Badge variant="outline" className="border-slate-300 text-slate-700 text-xs">
            {qrCodes.length} {qrCodes.length === 1 ? "QR Code" : "QR Codes"}
          </Badge>
        </CardHeader>

        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-500">Loading dynamic QR codes...</div>
          ) : qrCodes.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <QrIcon className="w-10 h-10 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-800">No Dynamic QR Codes Yet</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Use the console above to create your first dynamic QR code for any website, review link, or menu.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 overflow-x-auto">
              {qrCodes.map((qr) => {
                const isSelected = selectedQr?.id === qr.id
                const isEditing = editingId === qr.id
                const isNoLogo = qr.label?.startsWith("[NO_LOGO]") || false
                const cleanLabel = qr.label?.replace(/^\[NO_LOGO\]\s*/, "") || "Dynamic QR"

                return (
                  <div
                    key={qr.id}
                    className={`p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors ${
                      isSelected ? "bg-teal-50/30" : "hover:bg-slate-50/50"
                    }`}
                  >
                    {/* Left: Thumbnail + Info */}
                    <div className="flex items-center gap-4 min-w-[280px]">
                      {(customQrImages[qr.id] || qr.qrDataUrl) ? (
                        <img
                          src={customQrImages[qr.id] || qr.qrDataUrl}
                          alt={cleanLabel}
                          onClick={() => setSelectedQr(qr)}
                          className="w-14 h-14 rounded-xl border border-slate-200 p-1 bg-white cursor-pointer hover:shadow-sm shrink-0"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                          <QrIcon className="w-6 h-6 text-slate-400" />
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900 cursor-pointer" onClick={() => setSelectedQr(qr)}>
                            {cleanLabel}
                          </span>
                          {isNoLogo ? (
                            <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-slate-300 text-slate-500">
                              Clean QR
                            </Badge>
                          ) : (
                            <Badge className="bg-teal-100 text-teal-800 text-[9px] px-1.5 py-0">
                              With Logo
                            </Badge>
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-teal-700 flex items-center gap-1">
                          <span>{qr.publicUrl || `/api/wg/${qr.slug}`}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Scans: <strong>{qr._count?.scanEvents || qr.totalScans || 0}</strong> • Created: {new Date(qr.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </div>
                      </div>
                    </div>

                    {/* Middle: Destination URL Editor */}
                    <div className="flex-1 max-w-xl">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <Input
                            value={editUrl}
                            onChange={(e) => setEditUrl(e.target.value)}
                            placeholder="Enter new destination URL"
                            className="text-xs rounded-xl font-mono border-teal-500"
                          />
                          <Button
                            size="sm"
                            disabled={savingEdit}
                            onClick={() => handleSaveDestination(qr.id, editUrl)}
                            className="rounded-xl text-xs bg-teal-600 hover:bg-teal-500 text-white shrink-0"
                          >
                            <Save className="w-3.5 h-3.5 mr-1" />
                            {savingEdit ? "Saving..." : "Save"}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingId(null)}
                            className="rounded-xl text-xs text-slate-500 shrink-0"
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2 border border-slate-200">
                          <div className="flex items-center gap-2 truncate">
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Target:</span>
                            <span className="text-xs text-slate-700 font-mono truncate">{qr.currentDest}</span>
                          </div>
                          <button
                            onClick={() => {
                              setEditingId(qr.id)
                              setEditUrl(qr.currentDest)
                            }}
                            className="text-xs text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1 shrink-0 ml-2"
                          >
                            <Edit3 className="w-3 h-3" /> Change
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedQr(qr)}
                        className={`rounded-xl text-xs ${isSelected ? "border-teal-500 text-teal-700 bg-teal-50" : "border-slate-200 text-slate-700"}`}
                      >
                        <Eye className="w-3.5 h-3.5 mr-1" /> Preview
                      </Button>

                      {qr.qrDataUrl && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => downloadDataUrl(qr.qrDataUrl, `${qr.slug}.png`)}
                          className="rounded-xl text-xs text-slate-600 hover:text-slate-900"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </Button>
                      )}

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteQr(qr.id)}
                        className="rounded-xl text-xs text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
