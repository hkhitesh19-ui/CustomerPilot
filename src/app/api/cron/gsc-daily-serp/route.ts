import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { GSC_MASTER_KEYWORDS } from "@/lib/seo/gsc-keywords-catalog"
import { fetchGscSearchAnalytics, isGscConfigured } from "@/lib/seo/gsc-client"

export const dynamic = "force-dynamic"
export const maxDuration = 120

function getIstDateStr(): string {
  const istOffsetMs = 5.5 * 60 * 60 * 1000
  return new Date(Date.now() + istOffsetMs).toISOString().slice(0, 10)
}

/**
 * Daily 09:00 AM IST Google Search Console SERP Sync
 * Fetches live GSC Search Analytics for all 120 master keywords (12 services x 10 keywords)
 * and persists daily snapshots to GscKeywordDailyRank without fabricating missing metrics.
 */
async function handleSync() {
  try {
    const snapshotDate = getIstDateStr()

    if (!isGscConfigured()) {
      return NextResponse.json({
        ok: false,
        configured: false,
        snapshotDate,
        error: "GSC_CLIENT_EMAIL and GSC_PRIVATE_KEY are not configured. Set them in .env to enable live GSC sync.",
      })
    }

    const gscResult = await fetchGscSearchAnalytics()
    if (gscResult.error) {
      return NextResponse.json(
        {
          ok: false,
          configured: gscResult.configured,
          snapshotDate,
          error: gscResult.error,
        },
        { status: 502 }
      )
    }

    // Load most recent prior snapshot per keyword for delta calculation
    const previousRows = await db.gscKeywordDailyRank.findMany({
      where: { snapshotDate: { lt: snapshotDate } },
      orderBy: { snapshotDate: "desc" },
      select: { keyword: true, position: true },
    })
    const prevPosMap = new Map<string, number | null>()
    for (const row of previousRows) {
      if (!prevPosMap.has(row.keyword)) {
        prevPosMap.set(row.keyword, row.position)
      }
    }

    let rankedCount = 0
    let top3Count = 0
    let top10Count = 0

    await db.$transaction(
      GSC_MASTER_KEYWORDS.map((item) => {
        const match = gscResult.rows.get(item.keyword.toLowerCase())
        const position = match && match.position > 0 ? Number(match.position.toFixed(1)) : null
        const previousPosition = prevPosMap.get(item.keyword) ?? null
        const clicks = match?.clicks ?? 0
        const impressions = match?.impressions ?? 0
        const ctr = match ? Number((match.ctr * 100).toFixed(2)) : 0

        if (position !== null) {
          rankedCount++
          if (position <= 3.5) top3Count++
          if (position <= 10.5) top10Count++
        }

        return db.gscKeywordDailyRank.upsert({
          where: {
            keyword_snapshotDate: {
              keyword: item.keyword,
              snapshotDate,
            },
          },
          update: {
            serviceId: item.serviceId,
            serviceName: item.serviceName,
            targetUrl: item.targetUrl,
            position,
            previousPosition,
            clicks,
            impressions,
            ctr,
            gscDate: gscResult.endDate,
            capturedAt: new Date(),
          },
          create: {
            serviceId: item.serviceId,
            serviceName: item.serviceName,
            targetUrl: item.targetUrl,
            keyword: item.keyword,
            position,
            previousPosition,
            clicks,
            impressions,
            ctr,
            gscDate: gscResult.endDate,
            snapshotDate,
          },
        })
      })
    )

    return NextResponse.json({
      ok: true,
      configured: true,
      snapshotDate,
      gscWindow: `${gscResult.startDate} to ${gscResult.endDate}`,
      totalTracked: GSC_MASTER_KEYWORDS.length,
      rankedCount,
      top3Count,
      top10Count,
      zeroImpressionsCount: GSC_MASTER_KEYWORDS.length - rankedCount,
    })
  } catch (err) {
    console.error("[gsc-daily-serp] Sync error:", err)
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to sync GSC daily SERP" },
      { status: 500 }
    )
  }
}

export async function GET() {
  return handleSync()
}

export async function POST() {
  return handleSync()
}
