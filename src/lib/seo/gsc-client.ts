import { SignJWT, importPKCS8 } from "jose"

export interface GscQueryMetrics {
  query: string
  clicks: number
  impressions: number
  ctr: number
  position: number
}

export interface GscFetchResult {
  configured: boolean
  siteUrl: string
  startDate: string
  endDate: string
  rows: Map<string, GscQueryMetrics>
  error?: string
}

const GSC_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly"
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"

export function isGscConfigured(): boolean {
  return Boolean(process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY)
}

function getGscDateWindow(windowDays = 7): { startDate: string; endDate: string; windowDays: number } {
  const safeDays = [7, 14, 28, 90].includes(windowDays) ? windowDays : 7
  // Google Search Console Search Analytics has an official 1-2 day processing lag.
  // Querying a window ending 2 days ago returns reliable finalized rankings.
  const now = new Date()
  const end = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)
  const start = new Date(end.getTime() - (safeDays - 1) * 24 * 60 * 60 * 1000)
  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
    windowDays: safeDays,
  }
}

async function getGscAccessToken(clientEmail: string, privateKeyRaw: string): Promise<string> {
  const privateKeyPem = privateKeyRaw.replace(/\\n/g, "\n").trim()
  const key = await importPKCS8(privateKeyPem, "RS256")
  const nowSec = Math.floor(Date.now() / 1000)

  const assertion = await new SignJWT({ scope: GSC_SCOPE })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(clientEmail)
    .setSubject(clientEmail)
    .setAudience(GOOGLE_TOKEN_URL)
    .setIssuedAt(nowSec)
    .setExpirationTime(nowSec + 3600)
    .sign(key)

  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  })

  const res = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    cache: "no-store",
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Google OAuth token exchange failed (${res.status}): ${errText.slice(0, 200)}`)
  }

  const data = (await res.json()) as { access_token?: string }
  if (!data.access_token) {
    throw new Error("Google OAuth token response missing access_token")
  }
  return data.access_token
}

/**
 * Fetches Search Analytics query rows from Google Search Console API v3.
 * Never fabricates metrics when credentials are missing or API fails.
 */
export async function fetchGscSearchAnalytics(requestedDays = 7): Promise<GscFetchResult> {
  const siteUrl = process.env.GSC_SITE_URL || "sc-domain:customerpilot.in"
  const { startDate, endDate } = getGscDateWindow(requestedDays)
  const rows = new Map<string, GscQueryMetrics>()

  const clientEmail = process.env.GSC_CLIENT_EMAIL
  const privateKey = process.env.GSC_PRIVATE_KEY
  if (!clientEmail || !privateKey) {
    return {
      configured: false,
      siteUrl,
      startDate,
      endDate,
      rows,
      error: "GSC_CLIENT_EMAIL and GSC_PRIVATE_KEY are not configured in environment variables.",
    }
  }

  try {
    const token = await getGscAccessToken(clientEmail, privateKey)
    const encodedSite = encodeURIComponent(siteUrl)
    const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["query"],
        rowLimit: 5000,
      }),
      cache: "no-store",
    })

    if (!res.ok) {
      const errText = await res.text()
      return {
        configured: true,
        siteUrl,
        startDate,
        endDate,
        rows,
        error: `GSC API error (${res.status}): ${errText.slice(0, 250)}`,
      }
    }

    const payload = (await res.json()) as {
      rows?: Array<{
        keys?: string[]
        clicks?: number
        impressions?: number
        ctr?: number
        position?: number
      }>
    }

    for (const r of payload.rows || []) {
      const q = (r.keys?.[0] || "").trim().toLowerCase()
      if (!q) continue
      rows.set(q, {
        query: q,
        clicks: Number(r.clicks || 0),
        impressions: Number(r.impressions || 0),
        ctr: Number(r.ctr || 0),
        position: Number(r.position || 0),
      })
    }

    return { configured: true, siteUrl, startDate, endDate, rows }
  } catch (err) {
    return {
      configured: true,
      siteUrl,
      startDate,
      endDate,
      rows,
      error: err instanceof Error ? err.message : "Unknown GSC API error",
    }
  }
}
