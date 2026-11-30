import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { GSC_MASTER_KEYWORDS, GSC_SERVICE_SUMMARIES } from "@/lib/seo/gsc-keywords-catalog"
import { isGscConfigured } from "@/lib/seo/gsc-client"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const requestedDate = searchParams.get("date")
    const format = searchParams.get("format")

    const latestRecord = await db.gscKeywordDailyRank.findFirst({
      orderBy: { snapshotDate: "desc" },
      select: { snapshotDate: true, gscDate: true, capturedAt: true },
    })

    const activeDate = requestedDate || latestRecord?.snapshotDate || null

    const dbRows = activeDate
      ? await db.gscKeywordDailyRank.findMany({
          where: { snapshotDate: activeDate },
          orderBy: [{ serviceId: "asc" }, { keyword: "asc" }],
        })
      : []

    const rowByKeyword = new Map(dbRows.map((r) => [r.keyword, r]))

    const items = GSC_MASTER_KEYWORDS.map((kw) => {
      const saved = rowByKeyword.get(kw.keyword)
      return {
        serviceId: kw.serviceId,
        serviceName: kw.serviceName,
        targetUrl: kw.targetUrl,
        keyword: kw.keyword,
        position: saved?.position ?? null,
        previousPosition: saved?.previousPosition ?? null,
        clicks: saved?.clicks ?? 0,
        impressions: saved?.impressions ?? 0,
        ctr: saved?.ctr ?? 0,
        gscDate: saved?.gscDate ?? null,
        snapshotDate: saved?.snapshotDate ?? null,
      }
    })

    if (format === "csv") {
      const header = "Service ID,Service Name,Target URL,Keyword,Position,Previous Position,Clicks,Impressions,CTR %,GSC Date,Snapshot Date"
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
          r.gscDate ?? "",
          r.snapshotDate ?? "",
        ].join(",")
      )
      return new NextResponse([header, ...csvLines].join("\n"), {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="customerpilot-gsc-120-serp-${activeDate || "un-synced"}.csv"`,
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
