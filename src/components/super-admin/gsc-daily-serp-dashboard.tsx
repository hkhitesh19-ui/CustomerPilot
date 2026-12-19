"use client"

import React, { useEffect, useMemo, useState } from "react"
import {
  Search,
  RefreshCw,
  Download,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
} from "lucide-react"

interface GscKeywordItem {
  id: string
  serviceId: number
  serviceName: string
  targetUrl: string
  keyword: string
  position: number | null
  previousPosition: number | null
  clicks: number
  impressions: number
  ctr: number
  windowDays: number
  gscDate: string | null
  snapshotDate: string | null
}

interface GscServiceSummary {
  serviceId: number
  serviceName: string
  targetUrl: string
}

interface GscPayload {
  ok: boolean
  gscConfigured: boolean
  siteUrl: string
  snapshotDate: string | null
  gscDate: string | null
  windowDays: number
  lastCapturedAt: string | null
  availableDates: string[]
  services: GscServiceSummary[]
  summary: {
    totalTracked: number
    rankedCount: number
    top3Count: number
    top10Count: number
    nearPage1Count: number
    zeroImpressionsCount: number
    totalClicks: number
    totalImpressions: number
  }
  items: GscKeywordItem[]
}

type RankBucket = "all" | "top3" | "top10" | "near1" | "zero"

export function GscDailySerpDashboard() {
  const [data, setData] = useState<GscPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [syncMessage, setSyncMessage] = useState<string | null>(null)
  const [selectedService, setSelectedService] = useState<number | "all">("all")
  const [rankBucket, setRankBucket] = useState<RankBucket>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [windowDays, setWindowDays] = useState<number>(7)

  // Add Keyword State
  const [showAddForm, setShowAddForm] = useState(false)
  const [newServiceId, setNewServiceId] = useState<number>(1)
  const [newKeyword, setNewKeyword] = useState("")
  const [newTargetUrl, setNewTargetUrl] = useState("")
  const [savingCrud, setSavingCrud] = useState(false)

  // Edit Keyword State
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editKeyword, setEditKeyword] = useState("")
  const [editTargetUrl, setEditTargetUrl] = useState("")
  const [editServiceId, setEditServiceId] = useState<number>(1)

  const loadData = async (dateOverride?: string) => {
    setLoading(true)
    try {
      const q = dateOverride ? `?date=${encodeURIComponent(dateOverride)}` : ""
      const res = await fetch(`/api/admin/gsc-daily-serp${q}`, { cache: "no-store" })
      const json = (await res.json()) as GscPayload
      if (json.ok) {
        setData(json)
        if (!dateOverride && json.snapshotDate) setSelectedDate(json.snapshotDate)
        if (json.windowDays) setWindowDays(json.windowDays)
      }
    } catch (e) {
      console.error("Failed to fetch GSC SERP data:", e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleSyncNow = async () => {
    setSyncing(true)
    setSyncMessage(null)
    try {
      const res = await fetch(`/api/cron/gsc-daily-serp?days=${windowDays}`, { method: "POST" })
      const json = await res.json()
      if (json.ok) {
        setSyncMessage(
          `Synced ${json.totalTracked} keywords (${json.rankedCount} ranked, ${json.top3Count} in Top 3) for ${json.windowDays}-day GSC window (${json.gscWindow}).`
        )
        await loadData()
      } else {
        setSyncMessage(json.error || "Sync failed")
      }
    } catch {
      setSyncMessage("Network error while syncing GSC.")
    } finally {
      setSyncing(false)
    }
  }

  const handleAddKeyword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newKeyword.trim()) return
    setSavingCrud(true)
    setSyncMessage(null)
    try {
      const res = await fetch("/api/admin/gsc-daily-serp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: newServiceId,
          keyword: newKeyword.trim(),
          targetUrl: newTargetUrl.trim() || undefined,
        }),
      })
      const json = await res.json()
      if (json.ok) {
        setNewKeyword("")
        setNewTargetUrl("")
        setShowAddForm(false)
        setSyncMessage(`Added keyword "${json.item.keyword}". Click "Sync GSC Now" to fetch its rank.`)
        await loadData(selectedDate || undefined)
      } else {
        setSyncMessage(json.error || "Failed to add keyword")
      }
    } finally {
      setSavingCrud(false)
    }
  }

  const startEdit = (row: GscKeywordItem) => {
    setEditingId(row.id)
    setEditKeyword(row.keyword)
    setEditTargetUrl(row.targetUrl)
    setEditServiceId(row.serviceId)
  }

  const handleSaveEdit = async (id: string) => {
    setSavingCrud(true)
    setSyncMessage(null)
    try {
      const res = await fetch("/api/admin/gsc-daily-serp", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          serviceId: editServiceId,
          keyword: editKeyword.trim(),
          targetUrl: editTargetUrl.trim(),
        }),
      })
      const json = await res.json()
      if (json.ok) {
        setEditingId(null)
        await loadData(selectedDate || undefined)
      } else {
        setSyncMessage(json.error || "Failed to update keyword")
      }
    } finally {
      setSavingCrud(false)
    }
  }

  const handleDeleteKeyword = async (row: GscKeywordItem) => {
    if (!window.confirm(`Delete keyword "${row.keyword}"?`)) return
    setSavingCrud(true)
    setSyncMessage(null)
    try {
      const res = await fetch(`/api/admin/gsc-daily-serp?id=${encodeURIComponent(row.id)}`, {
        method: "DELETE",
      })
      const json = await res.json()
      if (json.ok) {
        await loadData(selectedDate || undefined)
      } else {
        setSyncMessage(json.error || "Failed to delete keyword")
      }
    } finally {
      setSavingCrud(false)
    }
  }

  const filteredItems = useMemo(() => {
    if (!data) return []
    return data.items.filter((item) => {
      if (selectedService !== "all" && item.serviceId !== selectedService) return false
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase()
        if (!item.keyword.toLowerCase().includes(q) && !item.serviceName.toLowerCase().includes(q)) {
          return false
        }
      }
      if (rankBucket === "top3") return item.position !== null && item.position <= 3.5
      if (rankBucket === "top10") return item.position !== null && item.position <= 10.5
      if (rankBucket === "near1") return item.position !== null && item.position > 10.5 && item.position <= 20.5
      if (rankBucket === "zero") return item.position === null
      return true
    })
  }, [data, selectedService, rankBucket, searchTerm])

  if (loading && !data) {
    return (
      <div className="p-8 text-center text-sm text-slate-400">
        Loading 12-Service GSC Daily SERP Tracker...
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            12-Service Google Search Console SERP Tracker
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Daily 09:00 AM IST sync · {data?.siteUrl || "sc-domain:customerpilot.in"} ·{" "}
            {data?.gscDate
              ? `GSC Data Through: ${data.gscDate} (${data.windowDays}d window, 1-2d official lag)`
              : "Not synced yet"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Time Duration Selector */}
          <select
            value={windowDays}
            onChange={(e) => setWindowDays(Number(e.target.value))}
            aria-label="GSC Time Duration"
            className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2"
          >
            <option value={7}>Duration: Last 7 Days</option>
            <option value={14}>Duration: Last 14 Days</option>
            <option value={28}>Duration: Last 28 Days</option>
            <option value={90}>Duration: Last 90 Days</option>
          </select>

          {data?.availableDates && data.availableDates.length > 0 && (
            <select
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value)
                loadData(e.target.value)
              }}
              className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2"
            >
              {data.availableDates.map((d) => (
                <option key={d} value={d}>
                  Snapshot: {d}
                </option>
              ))}
            </select>
          )}

          <button
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Keyword
          </button>

          <button
            onClick={handleSyncNow}
            disabled={syncing}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded-lg transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing GSC..." : "Sync GSC Now"}
          </button>

          <a
            href={`/api/admin/gsc-daily-serp?format=csv${selectedDate ? `&date=${encodeURIComponent(selectedDate)}` : ""}`}
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold px-4 py-2 rounded-lg transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </a>
        </div>
      </div>

      {/* Add Keyword Inline Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddKeyword}
          className="bg-slate-900/90 border border-indigo-500/40 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Service (1–12)</label>
            <select
              value={newServiceId}
              onChange={(e) => setNewServiceId(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2"
            >
              {data?.services.map((s) => (
                <option key={s.serviceId} value={s.serviceId}>
                  #{s.serviceId} {s.serviceName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Target Keyword</label>
            <input
              type="text"
              required
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="e.g. best bakery loyalty app india"
              className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Target URL (optional)</label>
            <input
              type="text"
              value={newTargetUrl}
              onChange={(e) => setNewTargetUrl(e.target.value)}
              placeholder="/whatsapp-digital-loyalty-card"
              className="w-full bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={savingCrud}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
            >
              {savingCrud ? "Saving..." : "Save Keyword"}
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold px-3 py-2 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* GSC Configuration Status Banner */}
      {data && !data.gscConfigured && (
        <div className="bg-amber-950/50 border border-amber-500/40 rounded-2xl p-4 text-xs text-amber-200 space-y-1">
          <div className="font-bold flex items-center gap-2 text-amber-300">
            <AlertTriangle className="w-4 h-4" />
            Google Search Console Service Account Not Connected Yet
          </div>
          <p>
            Add <code className="bg-slate-900 px-1.5 py-0.5 rounded">GSC_CLIENT_EMAIL</code> and{" "}
            <code className="bg-slate-900 px-1.5 py-0.5 rounded">GSC_PRIVATE_KEY</code> (plus optional{" "}
            <code className="bg-slate-900 px-1.5 py-0.5 rounded">GSC_SITE_URL=sc-domain:customerpilot.in</code>) to{" "}
            <code>.env</code>, and grant that service account email <strong>Restricted</strong> access inside Google
            Search Console → Settings → Users and permissions.
          </p>
        </div>
      )}

      {data?.gscConfigured && (
        <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          GSC Service Account Connected — Auto-syncs daily at 09:00 AM IST via <code>customerpilot-cron</code>.
        </div>
      )}

      {syncMessage && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-200">
          {syncMessage}
        </div>
      )}

      {/* KPI Cards */}
      {data && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: "Master Keywords", val: data.summary.totalTracked, color: "text-white" },
            { label: "Top 3 (Pos <= 3.5)", val: data.summary.top3Count, color: "text-emerald-400" },
            { label: "Top 10 (Page 1)", val: data.summary.top10Count, color: "text-cyan-400" },
            { label: "Near Page 1 (11-20)", val: data.summary.nearPage1Count, color: "text-amber-400" },
            { label: `Total Clicks (${windowDays}d)`, val: data.summary.totalClicks, color: "text-blue-400" },
            { label: `Impressions (${windowDays}d)`, val: data.summary.totalImpressions, color: "text-purple-400" },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
              <div className="text-[11px] text-slate-400 font-medium">{kpi.label}</div>
              <div className={`text-2xl font-black mt-1 ${kpi.color}`}>{kpi.val}</div>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: `All (${data?.summary.totalTracked ?? 120})` },
              { id: "top3", label: `Top 3 (${data?.summary.top3Count ?? 0})` },
              { id: "top10", label: `Top 10 (${data?.summary.top10Count ?? 0})` },
              { id: "near1", label: `Pos 11-20 (${data?.summary.nearPage1Count ?? 0})` },
              { id: "zero", label: `No Impressions (${data?.summary.zeroImpressionsCount ?? 120})` },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              onClick={() => setRankBucket(b.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                rankBucket === b.id
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={selectedService === "all" ? "all" : String(selectedService)}
            onChange={(e) => setSelectedService(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2"
          >
            <option value="all">All 12 Services</option>
            {data?.services.map((s) => (
              <option key={s.serviceId} value={s.serviceId}>
                #{s.serviceId} {s.serviceName}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search keyword..."
              className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg pl-8 pr-3 py-2 w-full sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-slate-900/70 border border-slate-800 rounded-2xl">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-950/60 text-slate-400 uppercase text-[11px] border-b border-slate-800">
            <tr>
              <th className="p-3">Service</th>
              <th className="p-3">Target Keyword</th>
              <th className="p-3">Landing Page</th>
              <th className="p-3 text-right">Position</th>
              <th className="p-3 text-right">Delta</th>
              <th className="p-3 text-right">Clicks</th>
              <th className="p-3 text-right">Impressions</th>
              <th className="p-3 text-right">CTR</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {filteredItems.map((row) => {
              const isEditing = editingId === row.id
              const delta =
                row.position !== null && row.previousPosition !== null
                  ? Number((row.previousPosition - row.position).toFixed(1))
                  : null

              return (
                <tr key={row.id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-semibold text-slate-300 whitespace-nowrap">
                    {isEditing ? (
                      <select
                        value={editServiceId}
                        onChange={(e) => setEditServiceId(Number(e.target.value))}
                        className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded px-2 py-1"
                      >
                        {data?.services.map((s) => (
                          <option key={s.serviceId} value={s.serviceId}>
                            #{s.serviceId} {s.serviceName}
                          </option>
                        ))}
                      </select>
                    ) : (
                      `#${row.serviceId} ${row.serviceName}`
                    )}
                  </td>
                  <td className="p-3 font-medium text-white">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editKeyword}
                        onChange={(e) => setEditKeyword(e.target.value)}
                        className="bg-slate-800 border border-slate-700 text-xs text-white rounded px-2 py-1 w-full min-w-[200px]"
                      />
                    ) : (
                      row.keyword
                    )}
                  </td>
                  <td className="p-3">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editTargetUrl}
                        onChange={(e) => setEditTargetUrl(e.target.value)}
                        className="bg-slate-800 border border-slate-700 text-xs text-cyan-300 rounded px-2 py-1 w-full min-w-[160px]"
                      />
                    ) : (
                      <a
                        href={`https://customerpilot.in${row.targetUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:underline"
                      >
                        {row.targetUrl}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </td>
                  <td className="p-3 text-right font-black">
                    {row.position === null ? (
                      <span className="text-slate-500 font-normal">No Impr.</span>
                    ) : row.position <= 3.5 ? (
                      <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                        #{row.position}
                      </span>
                    ) : row.position <= 10.5 ? (
                      <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full">
                        #{row.position}
                      </span>
                    ) : (
                      <span className="text-amber-300">#{row.position}</span>
                    )}
                  </td>
                  <td className="p-3 text-right">
                    {delta === null || delta === 0 ? (
                      <span className="text-slate-500">—</span>
                    ) : delta > 0 ? (
                      <span className="inline-flex items-center gap-0.5 text-emerald-400 font-bold">
                        <TrendingUp className="w-3 h-3" /> +{delta}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 text-rose-400 font-bold">
                        <TrendingDown className="w-3 h-3" /> {delta}
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-right text-slate-200">{row.clicks}</td>
                  <td className="p-3 text-right text-slate-300">{row.impressions}</td>
                  <td className="p-3 text-right text-slate-400">{row.ctr}%</td>
                  <td className="p-3 text-right whitespace-nowrap">
                    {isEditing ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => handleSaveEdit(row.id)}
                          disabled={savingCrud}
                          title="Save"
                          className="p-1 text-emerald-400 hover:bg-slate-800 rounded cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          title="Cancel"
                          className="p-1 text-slate-400 hover:bg-slate-800 rounded cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => startEdit(row)}
                          title="Edit keyword"
                          className="p-1 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteKeyword(row)}
                          disabled={savingCrud}
                          title="Delete keyword"
                          className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
