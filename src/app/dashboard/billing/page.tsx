"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  Printer, Smartphone, Plus, Trash2, Search, CheckCircle2,
  RefreshCw, FileText, Send, Sparkles, AlertCircle, ShoppingBag,
  CreditCard, MessageCircle, DollarSign, QrCode, Eye, Download, X,
  Clock, Check, Layers, Store, ArrowRight, Camera, UploadCloud, Loader2, Settings
} from "lucide-react"
import { INDIAN_STATES, isValidGstin, calcGstPaise } from "@/lib/billing-gst"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"

interface LineItem {
  id: string
  name: string
  category?: string
  quantity: number
  unitPrice: number
  total: number
}

export default function SmartBillingPage() {
  const { toast } = useToast()

  // POS State
  const [docType, setDocType] = useState<"GST_TAX_INVOICE" | "BILL_OF_SUPPLY" | "NON_GST_RECEIPT">("GST_TAX_INVOICE")
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [items, setItems] = useState<LineItem[]>([])
  const [newItemName, setNewItemName] = useState("")
  const [newItemPrice, setNewItemPrice] = useState("")
  const [newItemQty, setNewItemQty] = useState("1")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [itemSearch, setItemSearch] = useState<string>("")
  const [catalogItems, setCatalogItems] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>(["All"])
  const [loadingMenu, setLoadingMenu] = useState(true)

  // AI Photo Menu Scanner State
  const [scanModalOpen, setScanModalOpen] = useState(false)
  const [scannedImage, setScannedImage] = useState<string | null>(null)
  const [scanningImage, setScanningImage] = useState(false)
  const [extractedItems, setExtractedItems] = useState<Array<{
    category: string
    name: string
    variation?: string | null
    price: number
    originalPrice?: number | null
    selected: boolean
  }>>([])
  const [importingMenu, setImportingMenu] = useState(false)

  // Payment State
  const [paymentMode, setPaymentMode] = useState<"CASH" | "UPI" | "CARD" | "SPLIT">("CASH")
  const [amountReceived, setAmountReceived] = useState<string>("")
  const [upiUtrRef, setUpiUtrRef] = useState<string>("")
  const [discountAmount, setDiscountAmount] = useState<number>(0)
  const [gstRate, setGstRate] = useState<number>(5)
  const [creating, setCreating] = useState(false)

  // Hybrid GST & Series Settings State
  const [buyerGstin, setBuyerGstin] = useState("")
  const [placeOfSupply, setPlaceOfSupply] = useState("24")
  const [inclusiveGst, setInclusiveGst] = useState(false)
  const [nextInvoicePreview, setNextInvoicePreview] = useState<string | null>(null)
  const [settingsModalOpen, setSettingsModalOpen] = useState(false)
  const [savingSettings, setSavingSettings] = useState(false)
  const [billingSettings, setBillingSettings] = useState({
    legalName: "",
    address: "",
    phone: "",
    email: "",
    gstin: "",
    stateCode: "24",
    gstSeriesPrefix: "CP-G",
    nonGstSeriesPrefix: "CP-N",
    defaultHsn: "2106 90 99",
    upiId: "",
    paymentQrUrl: "",
    bankDetails: "",
    terms: "Thank you for your business!",
  })

  // Monthly / Quarterly Sales Summary & ZIP Export State
  const nowDate = new Date()
  const initMonth = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, "0")}`
  const initFyStart = nowDate.getMonth() >= 3 ? nowDate.getFullYear() : nowDate.getFullYear() - 1
  const [periodMode, setPeriodMode] = useState<"monthly" | "quarterly" | "custom">("monthly")
  const [fromMonth, setFromMonth] = useState(initMonth)
  const [toMonth, setToMonth] = useState(initMonth)
  const [selectedQuarter, setSelectedQuarter] = useState<"Q1" | "Q2" | "Q3" | "Q4">(
    nowDate.getMonth() >= 3 && nowDate.getMonth() <= 5 ? "Q1"
      : nowDate.getMonth() >= 6 && nowDate.getMonth() <= 8 ? "Q2"
      : nowDate.getMonth() >= 9 && nowDate.getMonth() <= 11 ? "Q3"
      : "Q4"
  )
  const [selectedFyStart, setSelectedFyStart] = useState(initFyStart)
  const [customFrom, setCustomFrom] = useState(`${initMonth}-01`)
  const [customTo, setCustomTo] = useState(nowDate.toISOString().slice(0, 10))
  const [salesSummary, setSalesSummary] = useState<{
    from: string
    to: string
    gst: { count: number; subtotal: number; discount: number; taxable: number; cgst: number; sgst: number; igst: number; roundOff: number; grandTotal: number }
    nonGst: { count: number; subtotal: number; discount: number; netTotal: number }
    combinedTotal: number
  } | null>(null)
  const [loadingSummary, setLoadingSummary] = useState(false)
  const [downloadingZip, setDownloadingZip] = useState<string | null>(null)

  // Invoices History & Thermal Modal State
  const [invoices, setInvoices] = useState<any[]>([])
  const [loadingInvoices, setLoadingInvoices] = useState(true)
  const [resendingId, setResendingId] = useState<string | null>(null)
  const [thermalModalOpen, setThermalModalOpen] = useState(false)
  const [activeThermalBill, setActiveThermalBill] = useState<any>(null)
  const [thermalWidth, setThermalWidth] = useState<"58mm" | "80mm">("58mm")

  const fetchInvoices = async () => {
    setLoadingInvoices(true)
    try {
      const res = await fetch("/api/invoices")
      const data = await res.json()
      if (data.success && data.invoices) {
        setInvoices(data.invoices)
      }
    } catch {
      console.warn("Failed to load invoice history")
    } finally {
      setLoadingInvoices(false)
    }
  }

  const fetchBillingSettings = async () => {
    try {
      const res = await fetch("/api/billing/settings")
      const data = await res.json()
      if (data.success && data.settings) {
        setBillingSettings({
          legalName: data.settings.legalName || "",
          address: data.settings.address || "",
          phone: data.settings.phone || "",
          email: data.settings.email || "",
          gstin: data.settings.gstin || "",
          stateCode: data.settings.stateCode || "24",
          gstSeriesPrefix: data.settings.gstSeriesPrefix || "CP-G",
          nonGstSeriesPrefix: data.settings.nonGstSeriesPrefix || "CP-N",
          defaultHsn: data.settings.defaultHsn || "2106 90 99",
          upiId: data.settings.upiId || "",
          paymentQrUrl: data.settings.paymentQrUrl || "",
          bankDetails: data.settings.bankDetails || "",
          terms: data.settings.terms || "Thank you for your business!",
        })
        if (data.settings.stateCode) {
          setPlaceOfSupply(data.settings.stateCode)
        }
      }
    } catch {
      console.warn("Failed to load billing settings")
    }
  }

  const fetchNextPreview = async (series: "GST" | "NON") => {
    try {
      const res = await fetch(`/api/invoices?peek=${series}`)
      const data = await res.json()
      if (data.success && data.next) {
        setNextInvoicePreview(data.next)
      }
    } catch {
      setNextInvoicePreview(null)
    }
  }

  const handlePaymentQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid File", description: "Please upload a QR image (PNG, JPG, WebP).", variant: "destructive" })
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const size = 320
        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.fillStyle = "#ffffff"
          ctx.fillRect(0, 0, size, size)
          const scale = Math.min(size / img.width, size / img.height)
          const w = img.width * scale
          const h = img.height * scale
          ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
          const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.92)
          setBillingSettings((s) => ({ ...s, paymentQrUrl: jpegDataUrl }))
        }
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleSaveBillingSettings = async () => {
    if (billingSettings.gstin.trim() && !isValidGstin(billingSettings.gstin.trim())) {
      toast({
        title: "Invalid GSTIN",
        description: "Please enter a valid 15-character GSTIN (checksum mismatch).",
        variant: "destructive",
      })
      return
    }
    setSavingSettings(true)
    try {
      const res = await fetch("/api/billing/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(billingSettings),
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "Billing Settings Saved", description: "GSTIN, series prefixes & terms updated." })
        setSettingsModalOpen(false)
        fetchNextPreview(docType === "GST_TAX_INVOICE" ? "GST" : "NON")
      } else {
        toast({ title: "Save Failed", description: data.error || "Could not save settings.", variant: "destructive" })
      }
    } catch {
      toast({ title: "Network Error", description: "Failed to save billing settings.", variant: "destructive" })
    } finally {
      setSavingSettings(false)
    }
  }

  const fetchMenuItems = async () => {
    setLoadingMenu(true)
    try {
      const res = await fetch("/api/menu/items")
      const raw = await res.json()
      const data = raw?.data || raw
      if (data?.items && Array.isArray(data.items) && data.items.length > 0) {
        setCatalogItems(data.items)
        const cats = Array.from(new Set(data.items.map((i: any) => i.category || "General")))
        setCategories(["All", ...(cats as string[])])
      } else {
        setCatalogItems([])
        setCategories(["All"])
      }
    } catch {
      console.warn("Using default catalog presets")
    } finally {
      setLoadingMenu(false)
    }
  }

  const getActiveDateRange = () => {
    if (periodMode === "monthly") {
      const startM = fromMonth <= toMonth ? fromMonth : toMonth
      const endM = fromMonth <= toMonth ? toMonth : fromMonth
      const [y1, m1] = startM.split("-")
      const [y2, m2] = endM.split("-")
      const lastDay = new Date(parseInt(y2, 10), parseInt(m2, 10), 0).getDate()
      return { from: `${y1}-${m1}-01`, to: `${y2}-${m2}-${String(lastDay).padStart(2, "0")}` }
    }
    if (periodMode === "quarterly") {
      const y = selectedFyStart
      if (selectedQuarter === "Q1") return { from: `${y}-04-01`, to: `${y}-06-30` }
      if (selectedQuarter === "Q2") return { from: `${y}-07-01`, to: `${y}-09-30` }
      if (selectedQuarter === "Q3") return { from: `${y}-10-01`, to: `${y}-12-31` }
      return { from: `${y + 1}-01-01`, to: `${y + 1}-03-31` }
    }
    return { from: customFrom, to: customTo }
  }

  const fetchSalesSummary = async () => {
    const { from, to } = getActiveDateRange()
    setLoadingSummary(true)
    try {
      const res = await fetch(`/api/invoices/summary?from=${from}&to=${to}`)
      const data = await res.json()
      if (data.success) {
        setSalesSummary(data)
      }
    } catch {
      console.warn("Failed to load sales summary")
    } finally {
      setLoadingSummary(false)
    }
  }

  const handleDownloadZip = async (series: "GST" | "NON" | "ALL") => {
    const { from, to } = getActiveDateRange()
    setDownloadingZip(series)
    try {
      const res = await fetch(`/api/invoices/export-zip?from=${from}&to=${to}&series=${series}`)
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        toast({
          title: "No Bills Found",
          description: err.error || `No ${series} bills found for ${from} to ${to}.`,
          variant: "destructive",
        })
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `CustomerPilot_${series}_Bills_${from}_to_${to}.zip`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      toast({ title: "ZIP Downloaded! 📦", description: `${series} bills & CSV register saved.` })
    } catch {
      toast({ title: "Export Failed", description: "Could not download ZIP archive.", variant: "destructive" })
    } finally {
      setDownloadingZip(null)
    }
  }

  useEffect(() => {
    fetchInvoices()
    fetchMenuItems()
    fetchBillingSettings()
  }, [])

  useEffect(() => {
    fetchSalesSummary()
  }, [periodMode, fromMonth, toMonth, selectedQuarter, selectedFyStart, customFrom, customTo])

  useEffect(() => {
    fetchNextPreview(docType === "GST_TAX_INVOICE" ? "GST" : "NON")
  }, [docType])

  // AI Menu Photo Upload & Extraction Handlers
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid File", description: "Please upload an image file (PNG, JPG, WebP).", variant: "destructive" })
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const rawUrl = reader.result as string
      // Compress large camera photos to max 1400px JPEG for reliable fast AI Vision scanning
      const img = new Image()
      img.onload = () => {
        const maxDim = 1400
        let w = img.width
        let h = img.height
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h)
          w = Math.round(w * ratio)
          h = Math.round(h * ratio)
        }
        const canvas = document.createElement("canvas")
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h)
          setScannedImage(canvas.toDataURL("image/jpeg", 0.88))
        } else {
          setScannedImage(rawUrl)
        }
        setExtractedItems([])
      }
      img.onerror = () => {
        setScannedImage(rawUrl)
        setExtractedItems([])
      }
      img.src = rawUrl
    }
    reader.readAsDataURL(file)
  }

  const handleScanMenuPhoto = async () => {
    if (!scannedImage) {
      toast({ title: "No Photo Selected", description: "Please choose or capture a photo first.", variant: "destructive" })
      return
    }

    setScanningImage(true)
    try {
      const res = await fetch("/api/menu/extract-from-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: scannedImage })
      })
      const raw = await res.json()
      const data = raw?.data || raw
      if (data?.success && Array.isArray(data.items) && data.items.length > 0) {
        setExtractedItems(data.items.map((it: any) => ({
          category: it.category || "General",
          name: it.name || "Product",
          variation: it.variation || null,
          price: Number(it.price) || 0,
          originalPrice: it.originalPrice ? Number(it.originalPrice) : null,
          selected: true
        })))
        toast({
          title: "Menu Scanned Successfully! ✨",
          description: `Extracted ${data.items.length} products with rates from photo.`
        })
      } else {
        toast({
          title: "Scan Incomplete",
          description: data.error || "Could not detect products in photo. Try another clearer angle.",
          variant: "destructive"
        })
      }
    } catch {
      toast({ title: "Scan Failed", description: "Network error while processing photo.", variant: "destructive" })
    } finally {
      setScanningImage(false)
    }
  }

  const handleImportToStoreMenu = async () => {
    const selected = extractedItems.filter((i) => i.selected)
    if (selected.length === 0) {
      toast({ title: "No items selected", description: "Please select at least 1 item to import.", variant: "destructive" })
      return
    }

    setImportingMenu(true)
    try {
      const res = await fetch("/api/menu/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: selected.map((it) => ({
            name: it.name,
            category: it.category,
            price: it.price,
            originalPrice: it.originalPrice,
            variation: it.variation
          })),
          mode: "append"
        })
      })
      const raw = await res.json()
      const data = raw?.data || raw
      if (raw?.ok || data?.success || data?.importedCount !== undefined || data?.imported !== undefined) {
        toast({
          title: "Menu Items Saved! 🧁",
          description: `Imported ${data?.importedCount ?? selected.length} items to your POS catalogue.`
        })
        await fetchMenuItems()
        setScanModalOpen(false)
        setScannedImage(null)
        setExtractedItems([])
      } else {
        toast({ title: "Import Error", description: raw?.error || data?.error || "Failed to save items.", variant: "destructive" })
      }
    } catch {
      toast({ title: "Network Error", description: "Could not save items to menu.", variant: "destructive" })
    } finally {
      setImportingMenu(false)
    }
  }

  const handleAddSelectedToBill = () => {
    const selected = extractedItems.filter((i) => i.selected)
    if (selected.length === 0) return

    const newLines: LineItem[] = selected.map((it) => ({
      id: Date.now().toString() + Math.random().toString().slice(2, 6),
      name: it.name,
      category: it.category,
      quantity: 1,
      unitPrice: it.price,
      total: it.price
    }))

    setItems((prev) => [...prev, ...newLines])
    toast({
      title: "Added to Current Bill! 🧾",
      description: `Added ${selected.length} items directly to your active invoice.`
    })
    setScanModalOpen(false)
  }

  // Line item handlers
  const handleAddItem = (nameOverride?: string, priceOverride?: number) => {
    const nameToAdd = nameOverride || newItemName
    const priceToAdd = priceOverride !== undefined ? priceOverride : parseFloat(newItemPrice) || 0

    if (!nameToAdd.trim() || priceToAdd <= 0) {
      toast({ title: "Incomplete item", description: "Enter product name and valid price.", variant: "destructive" })
      return
    }

    const q = Math.max(1, parseInt(newItemQty) || 1)
    const line: LineItem = {
      id: Date.now().toString() + Math.random().toString().slice(2, 6),
      name: nameToAdd.trim(),
      quantity: q,
      unitPrice: priceToAdd,
      total: priceToAdd * q
    }
    setItems((prev) => [...prev, line])
    if (!nameOverride) {
      setNewItemName("")
      setNewItemPrice("")
      setNewItemQty("1")
    }
  }

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  // Calculation (Integer paise precision via calcGstPaise)
  const subtotal = items.reduce((sum, it) => sum + it.total, 0)
  const effectiveGstRate = docType === "NON_GST_RECEIPT" || docType === "BILL_OF_SUPPLY" ? 0 : gstRate
  const isGstDoc = docType === "GST_TAX_INVOICE"
  const isIntraState = placeOfSupply === (billingSettings.stateCode || "24")
  const gstCalc = calcGstPaise(
    items.map((it) => ({
      desc: it.name,
      hsn: billingSettings.defaultHsn || null,
      qty: it.quantity,
      unit: "PCS",
      ratePaise: Math.round(it.unitPrice * 100),
      gstPct: effectiveGstRate,
    })),
    {
      gst: isGstDoc,
      intra: isIntraState,
      inclusive: isGstDoc && inclusiveGst,
      billDiscountPaise: Math.round(Math.max(0, discountAmount) * 100),
    }
  )
  const taxable = Number((gstCalc.taxable / 100).toFixed(2))
  const tax = Number(((gstCalc.cgst + gstCalc.sgst + gstCalc.igst) / 100).toFixed(2))
  const grandTotal = Number((gstCalc.total / 100).toFixed(2))

  // Cash Change Calculation
  const cashNum = parseFloat(amountReceived) || 0
  const changeToReturn = Math.max(0, cashNum - grandTotal)
  const balanceDue = Math.max(0, grandTotal - cashNum)

  // Dual Action: Print + WhatsApp
  const handleCreateAndFinalize = async (triggerWhatsApp = true) => {
    if (items.length === 0) {
      toast({ title: "Cart is Empty", description: "Please add at least 1 item before generating a bill.", variant: "destructive" })
      return
    }
    setCreating(true)

    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentType: docType,
          customerName: customerName.trim() || undefined,
          customerPhone: customerPhone.trim() || undefined,
          paymentMode,
          items: items.map((it) => ({
            name: it.name,
            quantity: it.quantity,
            unitPrice: it.unitPrice,
            hsn: billingSettings.defaultHsn || undefined,
          })),
          discountAmount,
          gstRate: effectiveGstRate,
          gstType: isIntraState ? "CGST_SGST" : "IGST",
          buyerGstin: isGstDoc && buyerGstin.trim() ? buyerGstin.trim().toUpperCase() : undefined,
          buyerStateCode: placeOfSupply,
          placeOfSupply,
          inclusive: isGstDoc && inclusiveGst,
          notes: upiUtrRef ? `UPI UTR: ${upiUtrRef}` : undefined
        })
      })

      const data = await res.json()
      if (data.success && data.invoice) {
        toast({
          title: "Bill Created Successfully! 🧾",
          description: `Invoice #${data.invoice.invoiceNumber} generated.`
        })

        // Set active for thermal preview
        setActiveThermalBill({
          ...data.invoice,
          items,
          customerName: customerName || "Valued Customer",
          customerPhone,
          grandTotal,
          subtotal,
          tax,
          changeToReturn,
          amountReceived: cashNum
        })

        // Reset form completely for next fresh bill
        setItems([])
        setDiscountAmount(0)
        setCustomerName("")
        setCustomerPhone("")
        setBuyerGstin("")
        setAmountReceived("")
        setUpiUtrRef("")
        fetchInvoices()
        fetchSalesSummary()
        fetchNextPreview(docType === "GST_TAX_INVOICE" ? "GST" : "NON")

        // Open thermal modal automatically
        setThermalModalOpen(true)
      } else {
        toast({
          title: "Billing Error",
          description: data.error || "Failed to finalize invoice.",
          variant: "destructive"
        })
      }
    } catch {
      toast({
        title: "Network Error",
        description: "Could not create invoice. Check server.",
        variant: "destructive"
      })
    } finally {
      setCreating(false)
    }
  }

  // Resend WhatsApp Bill
  const handleResendWhatsApp = async (invoiceId: string) => {
    setResendingId(invoiceId)
    try {
      const res = await fetch(`/api/invoices/${invoiceId}/send-whatsapp`, {
        method: "POST"
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "WhatsApp Sent! 📲", description: "Official PDF bill delivered to customer." })
        fetchInvoices()
      } else {
        toast({ title: "Delivery Error", description: data.error || "WhatsApp sending failed", variant: "destructive" })
      }
    } catch {
      toast({ title: "Error", description: "Failed to resend WhatsApp bill", variant: "destructive" })
    } finally {
      setResendingId(null)
    }
  }

  const activeCatalog = catalogItems || []
  const filteredPresets = activeCatalog.filter((p) => {
    const catMatch =
      selectedCategory === "All" ||
      (p.category || "General").toLowerCase() === selectedCategory.toLowerCase()
    const searchMatch =
      !itemSearch.trim() ||
      (p.name || "").toLowerCase().includes(itemSearch.trim().toLowerCase())
    return catMatch && searchMatch
  })

  return (
    <div className="min-h-screen w-full bg-slate-50/70 px-4 sm:px-6 lg:px-8 py-5 space-y-5 font-sans">
      {/* 1. Sleek Top Command Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white shadow-sm shrink-0">
            <Printer className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                Smart POS Billing
              </h1>
              <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 border-emerald-200 bg-emerald-50">
                GST &amp; Non-GST
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Instant counter billing, thermal receipt printing, UPI QR &amp; automated WhatsApp PDF delivery.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {nextInvoicePreview && (
            <div className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-mono font-bold tracking-wide shadow-xs">
              Next: {nextInvoicePreview}
            </div>
          )}
          <Button onClick={() => setSettingsModalOpen(true)} variant="outline" size="sm" className="rounded-xl gap-1.5 text-xs font-semibold border-slate-200 hover:bg-slate-100">
            <Settings className="w-3.5 h-3.5 text-slate-600" /> GST &amp; Series Settings
          </Button>
          <Button onClick={fetchInvoices} variant="outline" size="sm" className="rounded-xl gap-1.5 text-xs font-semibold border-slate-200 hover:bg-slate-100">
            <RefreshCw className="w-3.5 h-3.5 text-slate-600" /> Refresh
          </Button>
        </div>
      </div>

      {/* 2. Document Type Selector (PRD Section 8) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => { setDocType("GST_TAX_INVOICE"); setGstRate(5); }}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            docType === "GST_TAX_INVOICE"
              ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
              : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">1. Regular GST Tax Invoice</span>
            {docType === "GST_TAX_INVOICE" && <Badge className="bg-indigo-600 text-white text-[9px]">ACTIVE</Badge>}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Official Tax Invoice with GSTIN, CGST+SGST / IGST breakup &amp; taxable amount.
          </p>
        </button>

        <button
          type="button"
          onClick={() => { setDocType("BILL_OF_SUPPLY"); setGstRate(0); }}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            docType === "BILL_OF_SUPPLY"
              ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
              : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">2. Bill of Supply</span>
            {docType === "BILL_OF_SUPPLY" && <Badge className="bg-indigo-600 text-white text-[9px]">ACTIVE</Badge>}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Composition Scheme registered dealers. No separate tax collection.
          </p>
        </button>

        <button
          type="button"
          onClick={() => { setDocType("NON_GST_RECEIPT"); setGstRate(0); }}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            docType === "NON_GST_RECEIPT"
              ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
              : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">3. Non-GST Sales Receipt</span>
            {docType === "NON_GST_RECEIPT" && <Badge className="bg-indigo-600 text-white text-[9px]">ACTIVE</Badge>}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            For unregistered merchants. Pure sales receipt without fictitious GSTIN.
          </p>
        </button>
      </div>

      {/* 3. Main Console: Left POS Cart (8 cols) + Right Sticky Payment & Summary (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Customer + Quick Presets + Items (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Customer Identification */}
          <Card className="border-slate-200 shadow-sm rounded-2xl bg-white">
            <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-900">1. Customer Identification</CardTitle>
              <span className="text-[11px] text-slate-400">Optional for Walk-ins</span>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold text-slate-600">WhatsApp Mobile Number</Label>
                  <Input
                    placeholder="e.g. 9876543210"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="rounded-xl border-slate-200 font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold text-slate-600">Customer Name</Label>
                  <Input
                    placeholder="e.g. Rahul Sharma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="rounded-xl border-slate-200 text-xs"
                  />
                </div>
              </div>
              {docType === "GST_TAX_INVOICE" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 pt-3 border-t border-slate-100 items-end">
                  <div className="space-y-1">
                    <Label className="text-xs font-semibold text-slate-600">Buyer GSTIN (Optional)</Label>
                    <Input
                      placeholder="15-digit B2B GSTIN"
                      maxLength={15}
                      value={buyerGstin}
                      onChange={(e) => setBuyerGstin(e.target.value.toUpperCase())}
                      className="rounded-xl border-slate-200 font-mono text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-semibold text-slate-600">Place of Supply</Label>
                    <select
                      value={placeOfSupply}
                      onChange={(e) => setPlaceOfSupply(e.target.value)}
                      className="w-full h-9 rounded-xl border border-slate-200 bg-white px-2.5 text-xs text-slate-800"
                    >
                      {Object.entries(INDIAN_STATES).map(([code, name]) => (
                        <option key={code} value={code}>
                          {name} ({code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 pb-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inclusiveGst}
                      onChange={(e) => setInclusiveGst(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    <span>Rates Include GST ({placeOfSupply === billingSettings.stateCode ? "CGST+SGST" : "IGST"})</span>
                  </label>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Catalogue Presets (1-Tap Add) */}
          <Card className="border-slate-200 shadow-sm rounded-2xl bg-white overflow-hidden">
            <CardHeader className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-bold text-slate-900">2. Quick Item Presets (1-Tap Add)</CardTitle>
                  <Badge variant="outline" className="text-[10px] text-slate-500 font-normal">
                    {activeCatalog.length} Products Online
                  </Badge>
                </div>
                <CardDescription className="text-[11px] text-slate-500">
                  Tap any product to add immediately to current bill, or scan physical menu photo with AI.
                </CardDescription>
              </div>

              {/* Action: AI Photo Scan Button */}
              <Button
                type="button"
                onClick={() => setScanModalOpen(true)}
                size="sm"
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl shadow-sm text-xs gap-1.5 font-bold h-9 px-3 self-start sm:self-auto"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>📸 Photo Se Menu Scan Karo</span>
                <Badge className="bg-emerald-950/40 text-emerald-200 text-[9px] px-1.5 py-0 border-0">AI Vision</Badge>
              </Button>
            </CardHeader>

            {/* Category pills + Search */}
            <div className="px-4 py-2.5 bg-slate-50/80 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <span className="text-[11px] font-semibold text-slate-400 mr-1 shrink-0">Filter:</span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition shrink-0 ${
                      selectedCategory.toLowerCase() === cat.toLowerCase()
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-52 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <Input
                  placeholder="Search item..."
                  value={itemSearch}
                  onChange={(e) => setItemSearch(e.target.value)}
                  className="h-8 pl-8 rounded-xl text-xs bg-white border-slate-200"
                />
              </div>
            </div>

            <CardContent className="p-4">
              {loadingMenu ? (
                <div className="py-8 text-center text-xs text-slate-400">Loading your store catalog...</div>
              ) : filteredPresets.length === 0 ? (
                <div className="py-8 px-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 text-center space-y-1.5">
                  <p className="text-xs font-semibold text-slate-700">
                    {activeCatalog.length === 0
                      ? "No products in your store catalog yet."
                      : "No matching products found."}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {activeCatalog.length === 0
                      ? "Click 📸 Photo Se Menu Scan Karo above to import your rate card, or add custom items in Section 3 below."
                      : "Try clearing the search box or switching category."}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {filteredPresets.map((preset: any) => (
                    <button
                      key={preset.id || preset.name}
                      onClick={() => handleAddItem(preset.name, preset.price)}
                      className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50/60 hover:border-indigo-300 text-left transition flex flex-col justify-between shadow-xs group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">{preset.category || "General"}</span>
                          <span className="opacity-0 group-hover:opacity-100 transition text-indigo-600 text-[10px] font-bold">+Add</span>
                        </div>
                        <span className="text-xs font-bold text-slate-800 line-clamp-2 group-hover:text-indigo-900 transition">{preset.name}</span>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 mt-2">₹{preset.price}</span>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Cart Line Items */}
          <Card className="border-slate-200 shadow-sm rounded-2xl bg-white">
            <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-900">3. Current Bill Items</CardTitle>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => { setItems([]); setDiscountAmount(0) }}
                    className="text-[11px] font-semibold text-rose-600 hover:underline"
                  >
                    Clear All
                  </button>
                )}
                <Badge variant="outline" className="text-xs">{items.length} Items</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              {/* Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Item Name</th>
                      <th className="p-2.5 w-16 text-center">Qty</th>
                      <th className="p-2.5 w-24 text-right">Rate</th>
                      <th className="p-2.5 w-24 text-right">Total</th>
                      <th className="p-2.5 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-xs text-slate-400">
                          No items added yet — tap any product above or add a custom item below.
                        </td>
                      </tr>
                    ) : (
                      items.map((it) => (
                        <tr key={it.id} className="hover:bg-slate-50/50">
                          <td className="p-2.5 font-medium text-slate-800">{it.name}</td>
                          <td className="p-2.5 text-center font-mono">{it.quantity}</td>
                          <td className="p-2.5 text-right font-mono">₹{it.unitPrice}</td>
                          <td className="p-2.5 text-right font-mono font-bold text-slate-900">₹{it.total}</td>
                          <td className="p-2.5 text-center">
                            <button
                              onClick={() => handleRemoveItem(it.id)}
                              className="text-slate-400 hover:text-red-500 transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Add custom item form */}
              <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-slate-100">
                <Input
                  placeholder="Add custom item name / pastry..."
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="rounded-xl border-slate-200 text-xs flex-1"
                />
                <Input
                  placeholder="Qty"
                  type="number"
                  min="1"
                  value={newItemQty}
                  onChange={(e) => setNewItemQty(e.target.value)}
                  className="rounded-xl border-slate-200 font-mono text-xs w-20 text-center"
                />
                <Input
                  placeholder="₹ Price"
                  type="number"
                  min="0"
                  value={newItemPrice}
                  onChange={(e) => setNewItemPrice(e.target.value)}
                  className="rounded-xl border-slate-200 font-mono text-xs w-24 text-right"
                />
                <Button onClick={() => handleAddItem()} size="sm" variant="outline" className="rounded-xl gap-1 shrink-0">
                  <Plus className="w-4 h-4" /> Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Bill Summary + Cash Change + Finalize (5 cols) */}
        <div className="lg:col-span-4 lg:sticky lg:top-4 space-y-5">
          {/* Bill Summary Card */}
          <Card className="border-slate-200 shadow-md rounded-2xl bg-white overflow-hidden">
            <CardHeader className="p-4 bg-slate-900 text-white flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold text-white">Bill Summary</CardTitle>
                <div className="text-[10px] text-slate-300">
                  {docType === "GST_TAX_INVOICE" ? "TAX INVOICE" : docType === "BILL_OF_SUPPLY" ? "BILL OF SUPPLY" : "SALES RECEIPT"}
                </div>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold">
                ₹{grandTotal}
              </Badge>
            </CardHeader>

            <CardContent className="p-5 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-mono text-slate-800">₹{subtotal.toFixed(2)}</span>
                </div>

                {/* Discount */}
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Discount (₹)</span>
                  <Input
                    type="number"
                    min="0"
                    max={subtotal}
                    value={discountAmount || ""}
                    onChange={(e) => setDiscountAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                    placeholder="0"
                    className="w-20 text-right h-7 rounded-lg text-xs font-mono border-slate-200"
                  />
                </div>

                {/* Tax Rate (Only for GST Tax Invoice) */}
                {docType === "GST_TAX_INVOICE" && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">GST Rate</span>
                    <select
                      value={gstRate}
                      onChange={(e) => setGstRate(parseFloat(e.target.value) || 0)}
                      className="border border-slate-200 rounded-lg text-xs p-1 font-mono bg-white"
                    >
                      <option value="0">0% (Nil)</option>
                      <option value="5">5% (2.5% CGST + 2.5% SGST)</option>
                      <option value="12">12% (6% CGST + 6% SGST)</option>
                      <option value="18">18% (9% CGST + 9% SGST)</option>
                    </select>
                  </div>
                )}

                {docType === "GST_TAX_INVOICE" && effectiveGstRate > 0 && (
                  <div className="flex justify-between text-slate-500">
                    <span>GST ({effectiveGstRate}%)</span>
                    <span className="font-mono text-slate-800">₹{tax.toFixed(2)}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-sm font-black text-slate-900">
                  <span>Grand Total</span>
                  <span className="font-mono text-xl text-emerald-600">₹{grandTotal}</span>
                </div>
              </div>

              {/* Payment Mode Selector */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <Label className="text-xs font-bold text-slate-700">Payment Mode</Label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(["CASH", "UPI", "CARD", "SPLIT"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`py-2 text-[11px] font-bold rounded-xl border transition ${
                        paymentMode === mode
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cash Change Workflow (PRD Section 11) */}
              {paymentMode === "CASH" && (
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold text-amber-900">Amount Received from Customer</Label>
                    <span className="text-[10px] text-amber-700">Cash Counter</span>
                  </div>
                  <Input
                    placeholder="e.g. 1000"
                    type="number"
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                    className="h-9 rounded-xl border-amber-300 font-mono text-sm bg-white"
                  />
                  {cashNum > 0 && (
                    <div className="pt-1 flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-600">Change to Return:</span>
                      <span className={`font-mono text-sm ${cashNum >= grandTotal ? "text-emerald-700" : "text-red-600"}`}>
                        {cashNum >= grandTotal ? `₹${changeToReturn.toFixed(2)}` : `Short: ₹${balanceDue.toFixed(2)}`}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* UPI Reference Workflow (PRD Section 12) */}
              {paymentMode === "UPI" && (
                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold text-blue-900">UPI Transaction / UTR No.</Label>
                    <span className="text-[10px] text-blue-700 font-mono">
                      {billingSettings.upiId || "UPI ID not set"}
                    </span>
                  </div>
                  <Input
                    placeholder="Enter 12-digit UPI UTR (Optional)"
                    value={upiUtrRef}
                    onChange={(e) => setUpiUtrRef(e.target.value)}
                    className="h-9 rounded-xl border-blue-300 font-mono text-xs bg-white"
                  />
                </div>
              )}

              {/* Dual Action Buttons */}
              <div className="space-y-2 pt-2">
                <Button
                  onClick={() => handleCreateAndFinalize(true)}
                  disabled={creating || items.length === 0}
                  className="w-full h-11 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>{creating ? "Finalizing Bill..." : "PRINT THERMAL + WHATSAPP BILL"}</span>
                </Button>

                <p className="text-[10px] text-center text-slate-400">
                  Automatically generates official PDF &amp; delivers to customer's WhatsApp if mobile is provided.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 3B. Monthly / Quarterly Sales Summary (GST & Non-GST Separately) + ZIP Download */}
      <Card className="border-slate-200 shadow-sm rounded-2xl bg-white">
        <CardHeader className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-sm font-bold text-slate-900">
              Monthly &amp; Quarterly Sales Summary + Bulk ZIP Export
            </CardTitle>
            <CardDescription className="text-[11px] text-slate-500">
              Select Month, Quarter, or Custom dates to view GST vs Non-GST totals and download all PDFs + CSV in a ZIP file.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            {(["monthly", "quarterly", "custom"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setPeriodMode(m)}
                className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition ${
                  periodMode === m ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600 hover:bg-white"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          {/* Date Selector Controls */}
          <div className="flex flex-wrap items-end gap-3">
            {periodMode === "monthly" && (
              <>
                <div className="space-y-1">
                  <Label className="text-[11px] font-semibold text-slate-600">From Month</Label>
                  <Input
                    type="month"
                    value={fromMonth}
                    onChange={(e) => setFromMonth(e.target.value)}
                    className="h-9 rounded-xl text-xs w-40"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] font-semibold text-slate-600">To Month</Label>
                  <Input
                    type="month"
                    value={toMonth}
                    onChange={(e) => setToMonth(e.target.value)}
                    className="h-9 rounded-xl text-xs w-40"
                  />
                </div>
              </>
            )}
            {periodMode === "quarterly" && (
              <>
                <div className="space-y-1">
                  <Label className="text-[11px] font-semibold text-slate-600">Financial Year</Label>
                  <select
                    value={selectedFyStart}
                    onChange={(e) => setSelectedFyStart(parseInt(e.target.value, 10))}
                    className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold"
                  >
                    {[initFyStart - 1, initFyStart, initFyStart + 1].map((yr) => (
                      <option key={yr} value={yr}>
                        FY {String(yr).slice(2)}-{String(yr + 1).slice(2)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] font-semibold text-slate-600">Quarter</Label>
                  <select
                    value={selectedQuarter}
                    onChange={(e) => setSelectedQuarter(e.target.value as "Q1" | "Q2" | "Q3" | "Q4")}
                    className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold"
                  >
                    <option value="Q1">Q1 (Apr - Jun)</option>
                    <option value="Q2">Q2 (Jul - Sep)</option>
                    <option value="Q3">Q3 (Oct - Dec)</option>
                    <option value="Q4">Q4 (Jan - Mar)</option>
                  </select>
                </div>
              </>
            )}
            {periodMode === "custom" && (
              <>
                <div className="space-y-1">
                  <Label className="text-[11px] font-semibold text-slate-600">From Date</Label>
                  <Input type="date" value={customFrom} onChange={(e) => setCustomFrom(e.target.value)} className="h-9 rounded-xl text-xs w-40" />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] font-semibold text-slate-600">To Date</Label>
                  <Input type="date" value={customTo} onChange={(e) => setCustomTo(e.target.value)} className="h-9 rounded-xl text-xs w-40" />
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center gap-2 ml-auto">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={downloadingZip !== null}
                onClick={() => handleDownloadZip("GST")}
                className="rounded-xl text-xs font-bold border-indigo-200 text-indigo-700 hover:bg-indigo-50 gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                {downloadingZip === "GST" ? "Zipping..." : "Download GST Bills (ZIP)"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={downloadingZip !== null}
                onClick={() => handleDownloadZip("NON")}
                className="rounded-xl text-xs font-bold border-emerald-200 text-emerald-700 hover:bg-emerald-50 gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                {downloadingZip === "NON" ? "Zipping..." : "Download Non-GST Bills (ZIP)"}
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={downloadingZip !== null}
                onClick={() => handleDownloadZip("ALL")}
                className="rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                {downloadingZip === "ALL" ? "Zipping..." : "All Bills + CSV (ZIP)"}
              </Button>
            </div>
          </div>

          {/* GST vs Non-GST Separate Summary Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-indigo-900 uppercase tracking-wide">
                  GST Sales Summary
                </span>
                <Badge className="bg-indigo-600 text-white text-[10px]">
                  {salesSummary?.gst.count ?? 0} Bills
                </Badge>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1">
                <div>
                  <p className="text-[10px] text-slate-500">Taxable</p>
                  <p className="font-mono font-bold text-slate-900">
                    ₹{(salesSummary?.gst.taxable ?? 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">CGST + SGST</p>
                  <p className="font-mono font-bold text-slate-900">
                    ₹{((salesSummary?.gst.cgst ?? 0) + (salesSummary?.gst.sgst ?? 0)).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">IGST</p>
                  <p className="font-mono font-bold text-slate-900">
                    ₹{(salesSummary?.gst.igst ?? 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">GST Total</p>
                  <p className="font-mono font-extrabold text-indigo-700">
                    ₹{(salesSummary?.gst.grandTotal ?? 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-900 uppercase tracking-wide">
                  Non-GST Sales Summary
                </span>
                <Badge className="bg-emerald-600 text-white text-[10px]">
                  {salesSummary?.nonGst.count ?? 0} Bills
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs pt-1">
                <div>
                  <p className="text-[10px] text-slate-500">Subtotal</p>
                  <p className="font-mono font-bold text-slate-900">
                    ₹{(salesSummary?.nonGst.subtotal ?? 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Discount</p>
                  <p className="font-mono font-bold text-rose-600">
                    -₹{(salesSummary?.nonGst.discount ?? 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Non-GST Net</p>
                  <p className="font-mono font-extrabold text-emerald-700">
                    ₹{(salesSummary?.nonGst.netTotal ?? 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {loadingSummary && (
            <p className="text-[11px] text-slate-400">Refreshing sales summary...</p>
          )}
        </CardContent>
      </Card>

      {/* 4. Thermal Receipt Modal (58mm / 80mm Preview & Direct Print) */}
      {thermalModalOpen && activeThermalBill && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-sm">Thermal Receipt Console</span>
              </div>
              <div className="flex items-center gap-2">
                {/* 58mm vs 80mm toggle */}
                <div className="bg-slate-800 rounded-lg p-0.5 flex text-[10px] font-bold">
                  <button
                    onClick={() => setThermalWidth("58mm")}
                    className={`px-2 py-0.5 rounded ${thermalWidth === "58mm" ? "bg-emerald-600 text-white" : "text-slate-400"}`}
                  >
                    58mm
                  </button>
                  <button
                    onClick={() => setThermalWidth("80mm")}
                    className={`px-2 py-0.5 rounded ${thermalWidth === "80mm" ? "bg-emerald-600 text-white" : "text-slate-400"}`}
                  >
                    80mm
                  </button>
                </div>
                <button onClick={() => setThermalModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Thermal Bill Content (Rendered exactly like thermal roll) */}
            <div className="p-6 bg-slate-100 flex justify-center max-h-[60vh] overflow-y-auto">
              <div
                className={`bg-white p-5 rounded shadow text-slate-900 font-mono text-[11px] leading-tight space-y-3 ${
                  thermalWidth === "58mm" ? "w-[260px]" : "w-[340px]"
                }`}
              >
                {/* Store Header */}
                {(() => {
                  const thermalDocType = activeThermalBill.documentType || docType
                  const thermalDate = activeThermalBill.createdAt
                    ? new Date(activeThermalBill.createdAt).toLocaleDateString("en-IN")
                    : new Date().toLocaleDateString("en-IN")
                  const thermalTax = Number(
                    activeThermalBill.tax ??
                      (Number(activeThermalBill.cgst || 0) +
                        Number(activeThermalBill.sgst || 0) +
                        Number(activeThermalBill.igst || 0))
                  )
                  return (
                    <>
                      <div className="text-center space-y-0.5 border-b border-dashed border-slate-300 pb-2">
                        <div className="font-black text-xs uppercase">
                          {billingSettings.legalName || "Store Receipt"}
                        </div>
                        {billingSettings.address && (
                          <div className="text-[10px] text-slate-600">{billingSettings.address}</div>
                        )}
                        {billingSettings.phone && (
                          <div className="text-[10px] text-slate-600">Ph: {billingSettings.phone}</div>
                        )}
                        <div className="text-[10px] font-bold mt-1">
                          {thermalDocType === "GST_TAX_INVOICE"
                            ? "TAX INVOICE"
                            : thermalDocType === "BILL_OF_SUPPLY"
                              ? "BILL OF SUPPLY"
                              : "SALES RECEIPT"}
                        </div>
                        {thermalDocType === "GST_TAX_INVOICE" && billingSettings.gstin && (
                          <div className="text-[9px]">GSTIN: {billingSettings.gstin}</div>
                        )}
                      </div>

                      {/* Metadata */}
                      <div className="text-[10px] space-y-0.5 border-b border-dashed border-slate-300 pb-2">
                        <div className="flex justify-between">
                          <span>Inv: #{activeThermalBill.invoiceNumber}</span>
                          <span>{thermalDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Cust: {activeThermalBill.customerName || "Walk-in"}</span>
                          <span>{activeThermalBill.customerPhone || ""}</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span>Pay Mode:</span>
                          <span>{activeThermalBill.paymentMode}</span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="border-b border-dashed border-slate-300 pb-2 space-y-1">
                        {activeThermalBill.items?.map((it: any, idx: number) => (
                          <div key={idx} className="flex justify-between text-[10px]">
                            <span className="truncate pr-2">{it.quantity}x {it.name}</span>
                            <span className="shrink-0 font-bold">₹{it.unitPrice * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Totals */}
                      <div className="space-y-1 text-[11px] border-b border-dashed border-slate-300 pb-2">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span>₹{activeThermalBill.subtotal}</span>
                        </div>
                        {Number(activeThermalBill.discountAmount || 0) > 0 && (
                          <div className="flex justify-between text-[10px] text-emerald-700">
                            <span>Discount:</span>
                            <span>-₹{activeThermalBill.discountAmount}</span>
                          </div>
                        )}
                        {thermalTax > 0 && (
                          <div className="flex justify-between text-[10px] text-slate-600">
                            <span>GST:</span>
                            <span>₹{thermalTax.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between font-black text-xs pt-1">
                          <span>TOTAL:</span>
                          <span>₹{activeThermalBill.grandTotal}</span>
                        </div>
                        {activeThermalBill.amountReceived > 0 && (
                          <div className="flex justify-between text-[10px] pt-1">
                            <span>Cash Tendered:</span>
                            <span>₹{activeThermalBill.amountReceived}</span>
                          </div>
                        )}
                        {activeThermalBill.changeToReturn > 0 && (
                          <div className="flex justify-between text-[10px] font-bold text-emerald-700">
                            <span>Change Due:</span>
                            <span>₹{activeThermalBill.changeToReturn}</span>
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="text-center text-[9px] text-slate-500 pt-1 space-y-0.5">
                        <div>{billingSettings.terms || "Thank You for Your Business!"}</div>
                        <div className="text-[8px] text-slate-400">Powered by CustomerPilot</div>
                      </div>
                    </>
                  )
                })()}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setThermalModalOpen(false)}
                className="rounded-xl text-xs"
              >
                Close
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  onClick={() => window.print()}
                  className="rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt ({thermalWidth})</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Invoices History Table */}
      <Card className="border-slate-200 shadow-sm rounded-2xl bg-white overflow-hidden">
        <CardHeader className="p-5 border-b border-slate-100 flex flex-row items-center justify-between bg-slate-50/50">
          <div>
            <CardTitle className="text-base font-bold text-slate-900">Recent Invoices &amp; Delivery Status</CardTitle>
            <CardDescription className="text-xs text-slate-500 mt-0.5">
              Real-time delivery receipts for bills dispatched to customer WhatsApp numbers.
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">{invoices.length} Invoices</Badge>
        </CardHeader>

        <CardContent className="p-0">
          {loadingInvoices ? (
            <div className="p-8 text-center text-xs text-slate-500">Loading invoice records...</div>
          ) : invoices.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-300 mx-auto" />
              <div className="text-xs font-bold text-slate-700">No Invoices Found</div>
              <p className="text-[11px] text-slate-400">Bills created from the POS console above will appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3.5 pl-6">Invoice No</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Phone</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Payment</th>
                    <th className="p-3.5">WhatsApp Delivery</th>
                    <th className="p-3.5 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/50 transition">
                      <td className="p-3.5 pl-6 font-mono font-bold text-indigo-700">
                        {inv.invoiceNumber}
                      </td>
                      <td className="p-3.5 font-medium text-slate-800">
                        {inv.customerName || "Walk-in Guest"}
                      </td>
                      <td className="p-3.5 font-mono text-slate-600">
                        {inv.customerPhone || "—"}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-slate-900">
                        ₹{inv.grandTotal}
                      </td>
                      <td className="p-3.5">
                        <Badge variant="outline" className="text-[10px] font-mono uppercase border-slate-300">
                          {inv.paymentMode}
                        </Badge>
                      </td>
                      <td className="p-3.5">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          inv.waStatus === "DELIVERED" || inv.waStatus === "SENT"
                            ? "bg-emerald-100 text-emerald-800"
                            : inv.waStatus === "FAILED"
                            ? "bg-red-100 text-red-800"
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          {inv.waStatus}
                        </span>
                      </td>
                      <td className="p-3.5 pr-6 text-right space-x-1.5">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setActiveThermalBill(inv)
                            setThermalModalOpen(true)
                          }}
                          className="h-7 px-2 text-[11px] text-slate-600 hover:text-slate-900"
                        >
                          <Printer className="w-3.5 h-3.5 mr-1" /> Thermal
                        </Button>

                        {inv.customerPhone && (
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={resendingId === inv.id}
                            onClick={() => handleResendWhatsApp(inv.id)}
                            className="h-7 px-2 text-[11px] text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                          >
                            <Send className="w-3.5 h-3.5 mr-1" />
                            {resendingId === inv.id ? "Sending..." : "Resend WA"}
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 5B. Smart POS Billing — Complete SOP & User Instructions */}
      <Card className="border-slate-200 shadow-sm rounded-2xl bg-white">
        <CardHeader className="p-5 border-b border-slate-100">
          <CardTitle className="text-base font-bold text-slate-900">
            Smart POS Billing — Complete SOP &amp; User Instructions
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Step-by-step Standard Operating Procedure (SOP) for store owners &amp; counter staff.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-slate-600">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">1. One-Time Store, GST &amp; Payment QR Setup</h3>
            <p>Click <strong>GST &amp; Series Settings</strong> at the top-right to save Legal Name, Address, State, GSTIN (leave blank for Non-GST), April-reset Series Prefixes (e.g. <code>CA-G</code> / <code>CA-N</code>), Bank Details, UPI ID, and upload your GPay/PhonePe QR Code image. Store Logo is picked from <strong>Complete Setup / Settings</strong>.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">2. AI Photo Menu Scanner &amp; Catalog Edit</h3>
            <p>Click <strong>Photo Se Menu Scan Karo</strong>, upload a photo of your menu/rate card, and click <strong>Extract</strong>. Review prices and click <strong>Save to Store Catalog &amp; POS</strong> (appends new items). To edit/delete single items or replace old menu via Excel, open <strong>Online Menu</strong> in the left sidebar.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Fast Counter Billing (GST &amp; Non-GST)</h3>
            <p>Select <strong>GST Tax Invoice</strong>, <strong>Bill of Supply</strong>, or <strong>Non-GST Sales Receipt</strong>. Enter Customer WhatsApp number (optional for walk-ins), tap items (or search by name), select <strong>CASH / UPI / CARD / SPLIT</strong>, and click <strong>PRINT THERMAL + WHATSAPP BILL</strong>. Cart auto-clears for the next bill.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">4. Thermal Print &amp; Instant WhatsApp PDF</h3>
            <p>A 58mm/80mm Thermal Print popup opens immediately after checkout. Simultaneously, an A4 branded PDF (with your Logo, HSN/GST breakup or Cash workflow, and Scan &amp; Pay UPI QR) is sent automatically to the customer&apos;s WhatsApp.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">5. Create Bills Directly from WhatsApp</h3>
            <p>From the merchant&apos;s registered WhatsApp, send: <code>BILL 9824092759 Ekta | Black Forest Cake 380, Pastry 90 x2</code> (or <code>GSTBILL ...</code> for GST). CustomerPilot creates an atomic invoice and sends the PDF directly to the customer.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h3 className="font-bold text-slate-900">6. Monthly / Quarterly Summary &amp; ZIP Export</h3>
            <p>Use <strong>Monthly (From–To)</strong>, <strong>Quarterly (Q1–Q4)</strong>, or <strong>Custom</strong> date filters to view GST and Non-GST totals separately. Click <strong>Download GST Bills (ZIP)</strong>, <strong>Non-GST Bills (ZIP)</strong>, or <strong>All Bills + CSV (ZIP)</strong> for your CA.</p>
          </div>
        </CardContent>
      </Card>

      {/* 6. AI Photo Menu Scanner Modal */}
      <Dialog open={scanModalOpen} onOpenChange={setScanModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 bg-white border border-slate-200">
          <DialogHeader>
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-base font-bold text-slate-900">
                  AI Menu &amp; Product Photo Scanner
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500">
                  Dukaan ke physical menu card, rate board, ya product list ki photo upload karein — AI turant sabhi items, weight, aur prices online load kar dega.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 my-2">
            {/* Upload Area */}
            {!scannedImage ? (
              <label className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 bg-emerald-50/40 hover:bg-emerald-50/70 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition text-center space-y-2">
                <div className="p-3.5 bg-white rounded-2xl shadow-sm text-emerald-600">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Menu Card ya Rate Board ki Photo Upload Karein</p>
                  <p className="text-xs text-slate-500 mt-1">Mobile Camera se direct photo khinchein ya file chunein (JPG, PNG)</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            ) : (
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 flex items-center justify-center max-h-56">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={scannedImage}
                    alt="Menu Preview"
                    className="max-h-56 object-contain"
                  />
                  <button
                    onClick={() => { setScannedImage(null); setExtractedItems([]); }}
                    className="absolute top-2 right-2 p-1.5 bg-black/70 hover:bg-black text-white rounded-full transition"
                    title="Change Photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {extractedItems.length === 0 && (
                  <Button
                    onClick={handleScanMenuPhoto}
                    disabled={scanningImage}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold gap-2 py-5 text-xs shadow-md"
                  >
                    {scanningImage ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        AI Menu Card Scan Kar Raha Hai (Extracting Items &amp; Prices)...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        ✨ Photo Se Products &amp; Prices Extract Karein (AI Scan)
                      </>
                    )}
                  </Button>
                )}
              </div>
            )}

            {/* Extracted Items Review Table */}
            {extractedItems.length > 0 && (
              <div className="space-y-3 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">Extracted Products ({extractedItems.length})</span>
                    <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">
                      {extractedItems.filter((i) => i.selected).length} Selected
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setExtractedItems((prev) => prev.map((i) => ({ ...i, selected: true })))}
                      className="text-indigo-600 hover:underline font-semibold"
                    >
                      Select All
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={() => setExtractedItems((prev) => prev.map((i) => ({ ...i, selected: false })))}
                      className="text-slate-500 hover:underline"
                    >
                      Deselect
                    </button>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-60 overflow-y-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 sticky top-0">
                      <tr>
                        <th className="p-2 w-8 text-center">✓</th>
                        <th className="p-2">Category</th>
                        <th className="p-2">Product Name</th>
                        <th className="p-2 w-20 text-right">Price (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {extractedItems.map((item, idx) => (
                        <tr key={idx} className={item.selected ? "bg-white" : "bg-slate-50/60 opacity-60"}>
                          <td className="p-2 text-center">
                            <input
                              type="checkbox"
                              checked={item.selected}
                              onChange={(e) => {
                                const checked = e.target.checked
                                setExtractedItems((prev) => prev.map((it, i) => (i === idx ? { ...it, selected: checked } : it)))
                              }}
                              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              value={item.category}
                              onChange={(e) => {
                                const val = e.target.value
                                setExtractedItems((prev) => prev.map((it, i) => (i === idx ? { ...it, category: val } : it)))
                              }}
                              className="w-24 text-[11px] px-2 py-1 border border-slate-200 rounded-lg font-medium"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              value={item.name}
                              onChange={(e) => {
                                const val = e.target.value
                                setExtractedItems((prev) => prev.map((it, i) => (i === idx ? { ...it, name: val } : it)))
                              }}
                              className="w-full text-xs px-2 py-1 border border-slate-200 rounded-lg font-semibold text-slate-800"
                            />
                          </td>
                          <td className="p-2 text-right">
                            <input
                              type="number"
                              value={item.price}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0
                                setExtractedItems((prev) => prev.map((it, i) => (i === idx ? { ...it, price: val } : it)))
                              }}
                              className="w-20 text-xs text-right px-2 py-1 border border-slate-200 rounded-lg font-mono font-bold text-emerald-700"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  <Button
                    type="button"
                    onClick={handleImportToStoreMenu}
                    disabled={importingMenu}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold gap-1.5 text-xs py-4"
                  >
                    {importingMenu ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Store className="w-3.5 h-3.5" />
                    )}
                    <span>💾 Save to Store Catalog &amp; POS</span>
                  </Button>

                  <Button
                    type="button"
                    onClick={handleAddSelectedToBill}
                    variant="outline"
                    className="border-emerald-600 text-emerald-700 hover:bg-emerald-50 rounded-xl font-bold gap-1.5 text-xs py-4"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>🧾 Add Selected to Active Bill</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Billing & GST Series Settings Modal */}
      <Dialog open={settingsModalOpen} onOpenChange={setSettingsModalOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-slate-900">GST &amp; Invoice Series Settings</DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Configure your legal business name, GSTIN, state code, and April-reset FY invoice prefixes.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Legal Business Name *</Label>
                <Input
                  value={billingSettings.legalName}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, legalName: e.target.value }))}
                  className="rounded-xl text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">GSTIN (Leave blank for Non-GST)</Label>
                <Input
                  maxLength={15}
                  placeholder="24XXXXX0000X1Z5"
                  value={billingSettings.gstin}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, gstin: e.target.value.toUpperCase() }))}
                  className="rounded-xl font-mono text-xs"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Registered Address *</Label>
              <Input
                value={billingSettings.address}
                onChange={(e) => setBillingSettings((s) => ({ ...s, address: e.target.value }))}
                className="rounded-xl text-xs"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Merchant State</Label>
                <select
                  value={billingSettings.stateCode}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, stateCode: e.target.value }))}
                  className="w-full h-9 rounded-xl border border-slate-200 bg-white px-2 text-xs"
                >
                  {Object.entries(INDIAN_STATES).map(([code, name]) => (
                    <option key={code} value={code}>
                      {name} ({code})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">GST Prefix (max 6)</Label>
                <Input
                  maxLength={6}
                  value={billingSettings.gstSeriesPrefix}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, gstSeriesPrefix: e.target.value.toUpperCase() }))}
                  className="rounded-xl font-mono text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Non-GST Prefix</Label>
                <Input
                  maxLength={6}
                  value={billingSettings.nonGstSeriesPrefix}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, nonGstSeriesPrefix: e.target.value.toUpperCase() }))}
                  className="rounded-xl font-mono text-xs"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Default HSN/SAC</Label>
                <Input
                  value={billingSettings.defaultHsn}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, defaultHsn: e.target.value }))}
                  className="rounded-xl font-mono text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Merchant UPI ID (For Bill QR Code)</Label>
                <Input
                  placeholder="e.g. cakeconnection@upi"
                  value={billingSettings.upiId}
                  onChange={(e) => setBillingSettings((s) => ({ ...s, upiId: e.target.value }))}
                  className="rounded-xl font-mono text-xs"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Payment QR Code Image (Optional — GPay / PhonePe / Paytm QR)</Label>
              <div className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50">
                {billingSettings.paymentQrUrl ? (
                  <img
                    src={billingSettings.paymentQrUrl}
                    alt="Payment QR"
                    className="w-16 h-16 rounded-lg border border-slate-200 object-contain bg-white shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg border border-dashed border-slate-300 bg-white flex items-center justify-center text-[10px] text-slate-400 text-center shrink-0">
                    No QR
                  </div>
                )}
                <div className="flex-1 space-y-1.5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePaymentQrUpload}
                    className="block w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                  />
                  {billingSettings.paymentQrUrl && (
                    <button
                      type="button"
                      onClick={() => setBillingSettings((s) => ({ ...s, paymentQrUrl: "" }))}
                      className="text-[11px] text-rose-600 font-semibold hover:underline"
                    >
                      Remove Uploaded QR
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Bank Details (on GST PDF)</Label>
              <Input
                placeholder="HDFC Bank • A/c ... • IFSC ..."
                value={billingSettings.bankDetails}
                onChange={(e) => setBillingSettings((s) => ({ ...s, bankDetails: e.target.value }))}
                className="rounded-xl text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-semibold">Invoice Terms &amp; Footer Note</Label>
              <Input
                value={billingSettings.terms}
                onChange={(e) => setBillingSettings((s) => ({ ...s, terms: e.target.value }))}
                className="rounded-xl text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setSettingsModalOpen(false)} className="rounded-xl text-xs">
                Cancel
              </Button>
              <Button size="sm" onClick={handleSaveBillingSettings} disabled={savingSettings} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs">
                {savingSettings ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
