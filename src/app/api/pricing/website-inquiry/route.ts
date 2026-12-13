import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import crypto from 'crypto'

const WebsiteInquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).').max(120),
  contact: z.string().trim().min(5, 'Please enter a valid business email or WhatsApp number.').max(160),
  businessOrMapsUrl: z.string().trim().min(2, 'Please enter your business name or Google Maps link.').max(300),
  packageType: z.string().trim().min(2, 'Please select a website package or type.').max(120),
  budget: z.string().trim().max(80).optional().default('Not Sure'),
  timeline: z.string().trim().max(80).optional().default('Flexible'),
  details: z.string().trim().max(2000).optional().default(''),
  estimatedRange: z.string().trim().max(120).optional().default(''),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body.' },
        { status: 400 }
      )
    }

    const parsed = WebsiteInquirySchema.safeParse(body)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid inquiry details.'
      return NextResponse.json(
        { success: false, error: firstError, issues: parsed.error.issues.map((i) => i.message) },
        { status: 400 }
      )
    }

    const inquiryId = `WEB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
    const payload = {
      inquiryId,
      receivedAt: new Date().toISOString(),
      ...parsed.data,
    }

    // Structured server-side lead log for CRM/webhook pickup
    console.info('[WebsiteInquiry]', JSON.stringify(payload))

    return NextResponse.json(
      {
        success: true,
        inquiryId,
        message: 'Inquiry received! Your 48-hour personalized demo & custom proposal request is confirmed.',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('[WebsiteInquiry POST Error]', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json(
      { success: false, error: 'Unable to submit inquiry right now. Please try again.' },
      { status: 500 }
    )
  }
}
