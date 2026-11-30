import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { GSC_SERVICE_SUMMARIES } from "@/lib/seo/gsc-keywords-catalog"
import { getActiveGscTrackedKeywords } from "@/lib/seo/gsc-keywords-seed"
import { isGscConfigured } from "@/lib/seo/gsc-client"

export const dynamic = "force-dynamic"

const SERVICE_MAP = new Map(GSC_SERVICE_SUMMARIES.map((s) => [s.serviceId, s]))

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const requestedDate = searchParams.get("date")
    const format = searchParams.get("format")

    const trackedKeywords = await getActiveGscTrackedKeywords()

    const latestRecord = await db.gscKeywordDailyRank.findFirst({
      orderBy: { snapshotDate: "desc" },
      select: { snapshotDate: true, gscDate: true, capturedAt: true, windowDays: true },
    })

    const activeDate = requestedDate || latestRecord?.snapshotDate || null

    const dbRows = activeDate
      ? await db.gscKeywordDailyRank.findMany({
          where: { snapshotDate: activeDate },
          orderBy: [{ serviceId: "asc" }, { keyword: "asc" }],
        })
      : []

    const rowByKeyword = new Map(dbRows.map((r) => [r.keyword, r]))

    const items = trackedKeywords.map((kw) => {
      const saved = rowByKeyword.get(kw.keyword)
      return {
        id: kw.id,
        serviceId: kw.serviceId,
        serviceName: kw.serviceName,
        targetUrl: kw.targetUrl,
        keyword: kw.keyword,
        position: saved?.position ?? null,
        previousPosition: saved?.previousPosition ?? null,
        clicks: saved?.clicks ?? 0,
        impressions: saved?.impressions ?? 0,
        ctr: saved?.ctr ?? 0,
        windowDays: saved?.windowDays ?? latestRecord?.windowDays ?? 7,
        gscDate: saved?.gscDate ?? null,
        snapshotDate: saved?.snapshotDate ?? null,
      }
    })

    if (format === "csv") {
      const header = "Service ID,Service Name,Target URL,Keyword,Position,Previous Position,Clicks,Impressions,CTR %,Window Days,GSC Date,Snapshot Date"
      const csvLines = items.map((r) =>
        [
          r.serviceId,
          `"${r.serviceName.replace(/"/g, '""')}"`,
          r.targetUrl,
          `"${r.keyword.replace(/"/g, '""')}"`,
          r.position ?? "No Impressions",
          r.previousPosition ?? "",
          r.clicks,
          r.impressions,
          r.ctr,
          r.windowDays,
          r.gscDate ?? "",
          r.snapshotDate ?? "",
        ].join(",")
      )
      return new NextResponse([header, ...csvLines].join("\n"), {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="customerpilot-gsc-serp-${activeDate || "un-synced"}.csv"`,
        },
      })
    }

    const totalTracked = items.length
    const rankedItems = items.filter((i) => i.position !== null)
    const top3Count = rankedItems.filter((i) => (i.position ?? 999) <= 3.5).length
    const top10Count = rankedItems.filter((i) => (i.position ?? 999) <= 10.5).length
    const nearPage1Count = rankedItems.filter((i) => {
      const p = i.position ?? 999
      return p > 10.5 && p <= 20.5
    }).length
    const totalClicks = items.reduce((s, i) => s + i.clicks, 0)
    const totalImpressions = items.reduce((s, i) => s + i.impressions, 0)

    const availableDatesRows = await db.gscKeywordDailyRank.findMany({
      distinct: ["snapshotDate"],
      orderBy: { snapshotDate: "desc" },
      take: 30,
      select: { snapshotDate: true },
    })

    return NextResponse.json({
      ok: true,
      gscConfigured: isGscConfigured(),
      siteUrl: process.env.GSC_SITE_URL || "sc-domain:customerpilot.in",
      snapshotDate: activeDate,
      gscDate: latestRecord?.gscDate ?? null,
      windowDays: dbRows[0]?.windowDays ?? latestRecord?.windowDays ?? 7,
      lastCapturedAt: latestRecord?.capturedAt ?? null,
      availableDates: availableDatesRows.map((d) => d.snapshotDate),
      services: GSC_SERVICE_SUMMARIES,
      summary: {
        totalTracked,
        rankedCount: rankedItems.length,
        top3Count,
        top10Count,
        nearPage1Count,
        zeroImpressionsCount: totalTracked - rankedItems.length,
        totalClicks,
        totalImpressions,
      },
      items,
    })
  } catch (err) {
    console.error("[admin/gsc-daily-serp] GET error:", err)
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to load GSC SERP data" },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const serviceId = Number(body.serviceId)
    const keyword = String(body.keyword || "").trim().toLowerCase()
    const svc = SERVICE_MAP.get(serviceId)

    if (!svc) {
      return NextResponse.json({ ok: false, error: "Valid serviceId (1-12) is required" }, { status: 400 })
    }
    if (!keyword || keyword.length < 2) {
      return NextResponse.json({ ok: false, error: "Keyword must be at least 2 characters" }, { status: 400 })
    }

    const targetUrl = String(body.targetUrl || svc.targetUrl).trim() || svc.targetUrl
    const existing = await db.gscTrackedKeyword.findUnique({ where: { keyword } })
    if (existing) {
      return NextResponse.json({ ok: false, error: "Keyword already exists" }, { status: 409 })
    }

    const created = await db.gscTrackedKeyword.create({
      data: {
        serviceId: svc.serviceId,
        serviceName: svc.serviceName,
        targetUrl,
        keyword,
        isActive: true,
      },
    })
    return NextResponse.json({ ok: true, item: created }, { status: 201 })
  } catch (err) {
    console.error("[admin/gsc-daily-serp] POST error:", err)
    return NextResponse.json({ ok: false, error: "Failed to add keyword" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()
    const id = String(body.id || "").trim()
    if (!id) {
      return NextResponse.json({ ok: false, error: "Keyword id is required" }, { status: 400 })
    }

    const data: {
      serviceId?: number
      serviceName?: string
      targetUrl?: string
      keyword?: string
      isActive?: boolean
    } = {}

    if (body.serviceId !== undefined) {
      const svc = SERVICE_MAP.get(Number(body.serviceId))
      if (!svc) {
        return NextResponse.json({ ok: false, error: "Invalid serviceId" }, { status: 400 })
      }
      data.serviceId = svc.serviceId
      data.serviceName = svc.serviceName
      if (!body.targetUrl) data.targetUrl = svc.targetUrl
    }
    if (body.targetUrl !== undefined) {
      data.targetUrl = String(body.targetUrl).trim()
    }
    if (body.keyword !== undefined) {
      const kw = String(body.keyword).trim().toLowerCase()
      if (kw.length < 2) {
        return NextResponse.json({ ok: false, error: "Keyword must be at least 2 characters" }, { status: 400 })
      }
      data.keyword = kw
    }
    if (typeof body.isActive === "boolean") {
      data.isActive = body.isActive
    }

    const updated = await db.gscTrackedKeyword.update({ where: { id }, data })
    return NextResponse.json({ ok: true, item: updated })
  } catch (err) {
    console.error("[admin/gsc-daily-serp] PATCH error:", err)
    return NextResponse.json({ ok: false, error: "Failed to update keyword" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")
    if (!id) {
      return NextResponse.json({ ok: false, error: "Keyword id is required" }, { status: 400 })
    }

    await db.gscTrackedKeyword.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("[admin/gsc-daily-serp] DELETE error:", err)
    return NextResponse.json({ ok: false, error: "Failed to delete keyword" }, { status: 500 })
  }
}
