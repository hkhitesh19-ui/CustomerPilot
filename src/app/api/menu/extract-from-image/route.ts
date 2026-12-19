import { NextRequest, NextResponse } from "next/server"
import { getAuthenticatedMerchant } from "@/lib/api"
import { GoogleGenerativeAI } from "@google/generative-ai"

export const dynamic = "force-dynamic"

export interface ExtractedMenuItem {
  category: string
  name: string
  variation?: string | null
  price: number
  originalPrice?: number | null
  isVeg: boolean
  description?: string | null
}

const VISION_PROMPT = `You are an expert menu & rate-list extraction AI for Indian retail shops, bakeries, cafes, restaurants, salons, and boutiques.
Scan this photo of a menu card, price board, or product list and extract ALL visible items into a valid JSON object.

Rules:
1. Extract every dish/product with clean Category, Item Name, Variation/Weight (e.g. 250g, 500g, 1kg, 1 pc, Regular, Large, etc.), Selling Price, and Strike-through MRP (if shown).
2. Clean item names: remove random bullet numbers, asterisks, or noise.
3. Detect vegetarian vs non-vegetarian:
   - If green veg dot or bakery/veg dish/service: isVeg = true
   - If red/brown dot or egg/chicken/mutton/meat: isVeg = false
4. Always return positive numbers for price.
5. If variation is found (e.g. 500g or 1kg), include it in variation and optionally in name.

Return ONLY a valid JSON object strictly matching this schema:
{
  "items": [
    {
      "category": "Cakes",
      "name": "Dutch Chocolate Truffle Cake (500g)",
      "variation": "500g",
      "price": 550,
      "originalPrice": 650,
      "isVeg": true,
      "description": "Rich dark chocolate ganache"
    }
  ]
}`

export async function POST(req: NextRequest) {
  try {
    const merchant = await getAuthenticatedMerchant()
    const headerId = req.headers.get("x-merchant-id")
    const merchantId = headerId || merchant?.id

    if (!merchantId) {
      return NextResponse.json({ success: false, error: "Unauthorized merchant session" }, { status: 401 })
    }

    let imageBase64: string | null = null
    let mimeType = "image/jpeg"

    const contentType = req.headers.get("content-type") || ""

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData()
      const file = (formData.get("file") || formData.get("image")) as File | null

      if (!file) {
        return NextResponse.json({ success: false, error: "No image file provided in form data" }, { status: 400 })
      }

      mimeType = file.type || "image/jpeg"
      const arrayBuffer = await file.arrayBuffer()
      imageBase64 = Buffer.from(arrayBuffer).toString("base64")
    } else {
      const body = await req.json().catch(() => ({}))
      if (body.imageBase64 && typeof body.imageBase64 === "string") {
        const match = body.imageBase64.match(/^data:([^;]+);base64,(.+)$/i)
        if (match) {
          mimeType = match[1] || "image/jpeg"
          imageBase64 = match[2]
        } else {
          imageBase64 = body.imageBase64
          mimeType = body.mimeType || "image/jpeg"
        }
      }
    }

    if (!imageBase64) {
      return NextResponse.json({ success: false, error: "Please provide a valid menu image to scan" }, { status: 400 })
    }

    const geminiApiKey = process.env.GEMINI_API_KEY
    if (!geminiApiKey || geminiApiKey.startsWith("mock_")) {
      return NextResponse.json(
        { success: false, error: "GEMINI_API_KEY is not configured on the server." },
        { status: 503 }
      )
    }

    const genAI = new GoogleGenerativeAI(geminiApiKey)
    const candidateModels = ["gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-flash-latest"]
    let lastError = "AI could not read items from this image."

    for (const modelName of candidateModels) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: { responseMimeType: "application/json" },
        })

        const result = await model.generateContent([
          VISION_PROMPT,
          { inlineData: { data: imageBase64, mimeType } },
        ])
        const responseText = result.response.text()
        const cleanedJson = responseText
          .replace(/^```json\s*/i, "")
          .replace(/^```\s*/i, "")
          .replace(/```$/i, "")
          .trim()

        const parsed = JSON.parse(cleanedJson)
        if (parsed?.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
          const items: ExtractedMenuItem[] = parsed.items.map((it: any) => ({
            category: String(it.category || "General").trim(),
            name: String(it.name || "Special Item").trim(),
            variation: it.variation ? String(it.variation).trim() : null,
            price: Math.max(0, Number(it.price || 0)),
            originalPrice: it.originalPrice ? Number(it.originalPrice) : null,
            isVeg: it.isVeg !== undefined ? Boolean(it.isVeg) : true,
            description: it.description ? String(it.description).trim() : null,
          }))

          return NextResponse.json({
            success: true,
            source: modelName,
            count: items.length,
            items,
          })
        }
        lastError = "No menu items with prices were detected in this image."
      } catch (err: any) {
        lastError = err?.message || lastError
        console.warn(`[Menu AI Vision] ${modelName} failed:`, lastError)
      }
    }

    return NextResponse.json(
      { success: false, error: `Menu scan failed: ${lastError}` },
      { status: 422 }
    )
  } catch (error: any) {
    console.error("[Menu Extract Error]:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to extract menu from image" },
      { status: 500 }
    )
  }
}
