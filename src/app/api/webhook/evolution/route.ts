import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { joinQueue } from "@/lib/queue-engine"
import { normalizePhone } from "@/lib/utils"
import { getCompiledTemplate } from "@/lib/template-engine"
import { isOrderTriggerMessage, isOrderStatusInquiry, processIncomingWhatsAppOrder } from "@/lib/order-bot"
import { isGbpPostApprovalCommand, handleMerchantGbpPostWhatsAppReply } from "@/lib/gbp/whatsapp-post-approval"
import { isWhatsAppBillingCommand, handleWhatsAppBillingCommand } from "@/lib/billing-wa-bot"

const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY

/**
 * GAP 1 FIX: sendEvolutionMessage now uses the merchant's DEDICATED instance (CP_M919033304707)
 * instead of the hardcoded default "CustomerPilot_Main" which does NOT exist on Evolution server.
 */
async function sendEvolutionMessage(
  toPhone: string,
  text: string,
  instanceName: string
) {
  try {
    if (!EVOLUTION_API_URL || !EVOLUTION_API_KEY) {
      console.error("[Webhook] EVOLUTION_API_URL or EVOLUTION_API_KEY not configured — skipping outbound WhatsApp dispatch")
      return { ok: false, data: null }
    }
    const res = await fetch(`${EVOLUTION_API_URL}/message/sendText/${instanceName}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "apikey": EVOLUTION_API_KEY },
      body: JSON.stringify({
        number: toPhone,
        text: text
      })
    })
    const data = await res.json().catch(() => ({}))
    console.log(`[Webhook] ✉️ Sent to +${toPhone} via ${instanceName} | HTTP: ${res.status}`)
    return { ok: res.ok, data }
  } catch (e: any) {
    console.error(`[Webhook] ❌ Failed to send to ${toPhone}:`, e.message)
    return { ok: false, data: null }
  }
}

/**
 * Save outgoing message to CustomerPilot DB for full message log tracking
 */
async function saveOutgoingMessage(
  merchantId: string,
  toPhone: string,
  template: string,
  body: string,
  messageId?: string
) {
  try {
    await db.whatsAppMessage.create({
      data: {
        merchantId,
        toPhone,
        template,
        body: body.substring(0, 500),
        status: "sent",
        metaMessageId: messageId || `out_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        sentAt: new Date()
      }
    })
  } catch (e: any) {
    if (!e.message?.includes("Unique constraint")) {
      console.error("[Webhook] DB save outgoing error:", e.message)
    }
  }
}

/**
 * GAP 5 FIX: Smart name detection from WhatsApp pushName
 * Returns: null if pushName looks like a business/invalid name
 */
function extractPersonName(pushName: string | null | undefined): string | null {
  if (!pushName) return null
  const cleaned = pushName.trim()
  // Skip if looks like a business name (contains numbers, all-caps, or common business words)
  const businessWords = /\d|Ltd|Pvt|Inc|360|Tax|Fintax|Solutions|Services|Enterprises|Trading|Agency|Group|Associates/i
  if (businessWords.test(cleaned)) return null
  // Skip if too long (likely a business name)
  if (cleaned.split(" ").length > 3) return null
  // Skip if all uppercase (looks like abbreviation/brand)
  if (cleaned === cleaned.toUpperCase() && cleaned.length > 3) return null
  return cleaned
}

/**
 * SECURITY FIX: Sanitize inbound WhatsApp text before any DB write or LLM call.
 * - Trims whitespace
 * - Limits to 500 characters (prevents oversized payloads)
 * - Strips dangerous characters that could cause XSS or prompt injection
 */
function sanitizeInboundText(raw: string): string {
  if (!raw || typeof raw !== "string") return ""
  return raw
    .trim()
    .slice(0, 500)
    .replace(/[<>"'`]/g, "")  // Strip HTML/injection chars
    .replace(/\0/g, "")        // Strip null bytes
}

export async function POST(req: NextRequest) {
  try {
    // SECURITY: Validate webhook secret on ALL environments — no dev bypass
    const secret = req.headers.get("x-webhook-secret") || req.nextUrl.searchParams.get("secret")
    const expectedSecret = process.env.EVOLUTION_WEBHOOK_SECRET
    if (!expectedSecret) {
      console.error("[Webhook] EVOLUTION_WEBHOOK_SECRET env var not set — rejecting all requests")
      return NextResponse.json({ error: "Webhook not configured" }, { status: 500 })
    }
    if (secret !== expectedSecret) {
      return NextResponse.json({ error: "Unauthorized webhook payload" }, { status: 401 })
    }

    const body = await req.json().catch(() => null)
    if (!body) return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })

    // Normalize event name
    const event = body.event?.toLowerCase().replace(/\./g, "_")
    const webhookInstance: string = body.instance || ""
    console.log(`[Evolution Webhook] Event: ${event} | Instance: ${webhookInstance}`)

    // ──────────────────────────────────────────────────────────────────
    // HANDLE: MESSAGES_UPSERT — incoming customer message
    // ──────────────────────────────────────────────────────────────────
    if (event === "messages_upsert") {
      const messages = Array.isArray(body.data)
        ? body.data
        : (body.data?.messages ? body.data.messages : [body.data])

      for (const msg of messages) {
        if (!msg || typeof msg !== "object") continue

        // Only process INCOMING messages (not our own outgoing)
        if (msg.key?.fromMe) continue

        // Skip group messages
        const fromJid: string = msg.key?.remoteJid || ""
        if (fromJid.includes("@g.us")) continue
        if (fromJid === "status@broadcast") continue

        // Extract customer phone (handle both @s.whatsapp.net and @lid formats)
        const customerPhone = (msg.key?.remoteJidAlt || fromJid)
          .replace("@s.whatsapp.net", "")
          .replace(/@[^@]+$/, "")
          .replace(/\D/g, "")

        if (!customerPhone || customerPhone.length < 10) continue

        // Extract and sanitize message text (SECURITY: sanitize before DB/LLM use)
        const rawText = (
          msg.message?.conversation ||
          msg.message?.extendedTextMessage?.text ||
          msg.message?.buttonsResponseMessage?.selectedDisplayText ||
          ""
        )
        const text = sanitizeInboundText(rawText)

        // Extract WhatsApp display name (sanitized)
        const pushName: string = sanitizeInboundText(msg.pushName || msg.key?.pushName || "")

        console.log(`[Webhook] 📥 Incoming from: +${customerPhone} (${pushName}) | Text: ${text.substring(0, 80)}`)

        // ── Find merchant by instance name or phone (Prioritized matching) ─────────
        const phoneMatch = webhookInstance.match(/CP_(\d+)/)
        const instancePhone = phoneMatch ? phoneMatch[1] : ""
        const mIdMatch = webhookInstance.match(/CP_\d+_([a-z0-9]+)/)
        const instanceMerchantPrefix = mIdMatch ? mIdMatch[1] : ""
        const genericAdminNumber = (process.env.EVOLUTION_ADMIN_NUMBER || "919033304707").replace(/\D/g, "")

        let merchant: import("@prisma/client").Merchant | null = null

        // 1. Exact match on active whatsappInstanceName
        if (webhookInstance) {
          merchant = await db.merchant.findFirst({
            where: { whatsappInstanceName: webhookInstance }
          })
        }

        // 2. Strict match by merchant ID prefix from instance string (e.g. CP_xxx_cmvaruyb_xxx)
        if (!merchant && instanceMerchantPrefix && instanceMerchantPrefix !== "anon" && instanceMerchantPrefix.length >= 6) {
          merchant = await db.merchant.findFirst({
            where: { id: { startsWith: instanceMerchantPrefix } }
          })
        }

        // 3. Match by instancePhone ONLY if it is not the shared generic admin number
        if (!merchant && instancePhone && instancePhone !== genericAdminNumber) {
          merchant = await db.merchant.findFirst({
            where: { whatsappPhone: instancePhone }
          })
        }

        // 4. Match legacy CP_M format if applicable
        if (!merchant && webhookInstance.startsWith("CP_M")) {
          const rawPhone = webhookInstance.replace("CP_M", "")
          if (rawPhone && rawPhone !== genericAdminNumber) {
            merchant = await db.merchant.findFirst({
              where: { whatsappPhone: rawPhone }
            })
          }
        }

        if (!merchant) {
          console.warn(`[Webhook] ⚠️ No merchant resolved for instance: "${webhookInstance}". Dropping message to prevent cross-merchant contamination.`)
          continue
        }

        // Auto-sync instance name in merchant DB if different
        if (webhookInstance && merchant.whatsappInstanceName !== webhookInstance) {
          db.merchant.update({
            where: { id: merchant.id },
            data: { whatsappInstanceName: webhookInstance }
          }).catch(() => {})
        }

        // ── Subscription Gatekeeper ───────────────────────────────────────
        if (merchant.trialEndsAt && new Date(merchant.trialEndsAt) < new Date()) {
          console.warn(`[Webhook] 🚫 Merchant ${merchant.id} subscription expired. Dropping message.`);
          continue;
        }

        // Use incoming instance directly to ensure reply is dispatched from the exact connected socket
        const merchantInstance = webhookInstance || merchant.whatsappInstanceName || ""
        if (!merchantInstance) {
          console.warn("[Webhook] ⚠️ No active WhatsApp instance configured. Skipping outbound response.");
          continue;
        }

        // ── Idempotency check ───────────────────────────────────────────
        const existing = await db.whatsAppMessage.findFirst({
          where: { metaMessageId: msg.key?.id }
        })
        if (existing) {
          console.log(`[Webhook] Duplicate message skipped: ${msg.key?.id}`)
          continue
        }

        // ── GAP 4 FIX: Save EVERY incoming message to CustomerPilot DB ──
        await db.whatsAppMessage.create({
          data: {
            merchantId: merchant.id,
            toPhone: customerPhone,
            template: "INCOMING",
            body: text.substring(0, 500),
            status: "received",
            metaMessageId: msg.key?.id || `in_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
          }
        }).catch(() => {})

        const last10Phone = customerPhone.slice(-10)

        // ── RankLocal AI: Two-Way Merchant WhatsApp GBP Post Approval / Edit Handler ──
        const merchantOwnerPhone = (merchant.whatsappPhone || "").replace(/\D/g, "")
        const isMerchantOrAdminSender =
          (merchantOwnerPhone.length >= 10 && merchantOwnerPhone.slice(-10) === last10Phone) ||
          (genericAdminNumber.length >= 10 && genericAdminNumber.slice(-10) === last10Phone)

        if (isMerchantOrAdminSender && isGbpPostApprovalCommand(text)) {
          const gbpReply = await handleMerchantGbpPostWhatsAppReply({
            merchantId: merchant.id,
            senderPhone: customerPhone,
            text,
          })
          if (gbpReply.handled && gbpReply.replyText) {
            const sendRes = await sendEvolutionMessage(customerPhone, gbpReply.replyText, merchantInstance)
            await saveOutgoingMessage(
              merchant.id,
              customerPhone,
              "gbp_post_approval_ack",
              gbpReply.replyText,
              sendRes.data?.key?.id
            )
            console.log(`[Webhook] ✅ Handled RankLocal AI GBP Post command from +${customerPhone}`)
            continue
          }
        }

        if (isMerchantOrAdminSender && isWhatsAppBillingCommand(text)) {
          const billReply = await handleWhatsAppBillingCommand({
            merchantId: merchant.id,
            senderPhone: customerPhone,
            text,
          })
          if (billReply.handled && billReply.replyText) {
            const sendRes = await sendEvolutionMessage(customerPhone, billReply.replyText, merchantInstance)
            await saveOutgoingMessage(
              merchant.id,
              customerPhone,
              "whatsapp_pos_bill_ack",
              billReply.replyText,
              sendRes.data?.key?.id
            )
            console.log(`[Webhook] 🧾 Handled WhatsApp Billing command from +${customerPhone}`)
            continue
          }
        }

        const existingCustomer = await db.customer.findFirst({
          where: {
            merchantId: merchant.id,
            phone: { contains: last10Phone },
            deletedAt: null  // Ignore soft-deleted customers
          }
        })

        // RESILIENT MATCH: Matches exact QR text or common customer message variations
        const isTriggerMsg = 
          /Checking in for.*stamps/i.test(text) ||
          /VIP Club stamps/i.test(text) ||
          /VIP.*stamps?/i.test(text) ||
          /(get|claim|need|add|give).*stamps?/i.test(text) ||
          /loyalty.*stamps?/i.test(text) ||
          text.toLowerCase().includes("vip club stamps") ||
          text.toLowerCase().includes("checking in for");

        // Determine public base URL — Priority: env NEXT_PUBLIC_APP_URL > x-forwarded-host
        // autoPinggySync.js keeps NEXT_PUBLIC_APP_URL always in sync with current Pinggy session
        const requestHost = req.headers.get("x-forwarded-host") || req.headers.get("host")
        const requestProto = req.headers.get("x-forwarded-proto") || "https"
        const publicBaseUrl = process.env.NEXT_PUBLIC_APP_URL
          || ((requestHost && !requestHost.includes("localhost"))
            ? `${requestProto}://${requestHost}`
            : "https://customerpilot.in")

        // ── 1. CONTEXT AWARE REPLIES (Review & Name) ──────────────────────
        if (!isTriggerMsg && existingCustomer && text.length > 0 && text.length < 50) {
          let botState = existingCustomer.botState || "IDLE";
          
          // Handle 24-hour state expiration
          if (existingCustomer.botStateUpdatedAt) {
            const hoursSinceUpdate = (new Date().getTime() - new Date(existingCustomer.botStateUpdatedAt).getTime()) / (1000 * 60 * 60);
            if (hoursSinceUpdate > 24 && botState !== "IDLE") {
              botState = "IDLE";
              // Non-blocking state reset
              db.customer.update({ where: { id: existingCustomer.id }, data: { botState: "IDLE" } }).catch(()=>{});
            }
          }

          if (botState !== "IDLE") {
            const cleanText = text.trim().toLowerCase()
            const isAffirmative = ["yes", "y", "sure", "yeah", "ok", "okay", "yep", "yes please", "yes!"].includes(cleanText) || cleanText.includes("yes")

            // A. Google Review Flow
            if (botState === "AWAITING_REVIEW_CONSENT") {
               // Reset state immediately
               await db.customer.update({ where: { id: existingCustomer.id }, data: { botState: "IDLE" } })
               
               if (isAffirmative) {
                 console.log(`[Webhook] Google Review AI Draft triggered for ${customerPhone}`)
                 const reviewUrl = `${publicBaseUrl}/review?c=${existingCustomer.id}&m=${merchant.id}`
                 const draftMsg = await getCompiledTemplate(merchant.id, "REVIEW_DRAFT", { reviewUrl })
                 
                 const res = await sendEvolutionMessage(customerPhone, draftMsg, merchantInstance)
                 if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "REVIEW_DRAFT", draftMsg, res.data?.key?.id)
                 continue
               }
            }

            // B. Name Confirmation Flow
            if (botState === "AWAITING_NAME_CONFIRMATION") {
               // Reset state immediately
               await db.customer.update({ where: { id: existingCustomer.id }, data: { botState: "IDLE" } })

               let nameGuess = text
               if (isAffirmative) {
                  nameGuess = existingCustomer.name || extractPersonName(pushName) || "VIP Member"
               } else {
                  nameGuess = text.split(" ").slice(0, 2).join(" ")
                  // Ignore common non-name conversational words
                  const genericWords = ["hi", "hello", "hey", "thanks", "thank you", "no", "what", "how", "please", "sir", "madam", "okay", "ok", "yep"]
                  if (genericWords.includes(nameGuess.toLowerCase())) {
                     nameGuess = extractPersonName(pushName) || "VIP Member"
                  }
               }

               await db.customer.update({
                 where: { id: existingCustomer.id },
                 data: { name: nameGuess }
               })
               console.log(`[Webhook] ✏️ Name captured for ${customerPhone}: "${nameGuess}"`)

                const walletUrl = `${publicBaseUrl}/q/wallet/${existingCustomer.id}`
                const nameConfirmMsg = await getCompiledTemplate(merchant.id, "NAME_CONFIRMED", {
                  customerName: nameGuess,
                  merchantName: merchant.name || "our store",
                  walletUrl
                })
                const finalNameConfirmMsg = nameConfirmMsg.includes(walletUrl) 
                  ? nameConfirmMsg 
                  : `${nameConfirmMsg}\n\n📱 *Your Digital VIP Card:*\n${walletUrl}`

                const res = await sendEvolutionMessage(customerPhone, finalNameConfirmMsg, merchantInstance)
                if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "NAME_CONFIRMED", finalNameConfirmMsg, res.data?.key?.id)
                continue
            }
          }
        }

        // ── 1.5 SMART INQUIRY: Wallet & Stamp Balance Keywords ────────────
        const lowerText = text.trim().toLowerCase();
        const isWalletInquiry = [
          "wallet", "stamp", "stamps", "balance", "card", "points", "status", 
          "my stamps", "check stamps", "rewards", "passbook", "score"
        ].some(kw => lowerText === kw || lowerText.includes(kw));

        if (!isTriggerMsg && existingCustomer && isWalletInquiry) {
          const activeCard = await db.customerStampCard.findFirst({
            where: { customerId: existingCustomer.id, completed: false, redeemed: false },
            include: { stampCard: true },
            orderBy: { createdAt: "desc" }
          });
          const rule = activeCard?.stampCard || await db.stampCard.findFirst({ where: { merchantId: merchant.id, active: true } });
          const collected = activeCard?.stampsCollected ?? existingCustomer.lifetimeStamps ?? 0;
          const required = rule?.stampsRequired || 10;
          const remaining = Math.max(0, required - collected);
          const walletUrl = `${publicBaseUrl}/q/wallet/${existingCustomer.id}`;

          const walletReply = `⭐ *Hi ${existingCustomer.name || "VIP"}!* ❤️\n\n` +
            `Here is your live VIP Stamp balance at *${merchant.name}*:\n\n` +
            `📊 *Wallet:* ${collected} / ${required} Stamps\n` +
            `🎁 *Goal:* ${rule?.rewardName || "FREE Reward"}${remaining === 0 ? " — 🏆 *REWARD READY!*" : ` (${remaining} more stamp(s) needed)`}\n\n` +
            `📱 *View Your Real-Time Digital Stamp Card:*\n${walletUrl}`;

          console.log(`[Webhook] 💳 Sent real-time wallet link to ${customerPhone}`);
          const res = await sendEvolutionMessage(customerPhone, walletReply, merchantInstance);
          if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "WALLET_INQUIRY", walletReply, res.data?.key?.id);
          continue;
        }

                // ── 1.6 WHATSAPP ONLINE ORDERING FLOW ────────────────────────────
        if (isOrderTriggerMessage(text)) {
          console.log(`[Webhook] 🛒 New Order received from ${customerPhone}`);
          try {
            await processIncomingWhatsAppOrder({
              merchantId: merchant.id,
              phone: customerPhone,
              text,
              waMessageId: msg.key?.id,
              pushName: extractPersonName(pushName) || undefined,
            });
          } catch (orderErr: any) {
            console.error("[Webhook] ❌ Order processing failed:", orderErr.message);
          }
          continue;
        }

        if (isOrderStatusInquiry(text)) {
          const latestOrder = await db.order.findFirst({
            where: { merchantId: merchant.id, customerPhone: customerPhone },
            orderBy: { createdAt: "desc" },
            include: { items: { include: { menuItem: true } } },
          });
          if (latestOrder) {
            const statusMap: Record<string, string> = {
              PENDING: "⏳ PENDING (Store verify kar raha hai)",
              CONFIRMED: "✅ CONFIRMED (Kitchen me accept ho gaya)",
              PREPARING: "🍳 PREPARING (Ban raha hai)",
              READY: "🎁 READY (Collect karne ke liye ready hai)",
              DELIVERED: "🎉 DELIVERED (Complete ho gaya)",
              CANCELLED: `❌ CANCELLED (${latestOrder.cancelReason || "Store dwara cancel"})`,
            };
            const itemsList = latestOrder.items.map(i => `• ${i.menuItem.name} × ${i.quantity}`).join("\n") || "Items";
            const statusMsg =
              `📦 *Order Status #${latestOrder.orderNo}*\n\n` +
              `📊 *Status:* ${statusMap[latestOrder.status] || latestOrder.status}\n` +
              `💰 *Total:* ₹${latestOrder.totalAmount}\n` +
              `📦 *Type:* ${latestOrder.deliveryType === "delivery" ? "Home Delivery" : "Self Pickup"}\n\n` +
              `📋 *Items:*\n${itemsList}\n\n` +
              `Koi aur sawaal ho to batayein! ❤️`;
            const res = await sendEvolutionMessage(customerPhone, statusMsg, merchantInstance);
            if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "ORDER_STATUS", statusMsg, res.data?.key?.id);
            continue;
          }
        }

        // ── 1.7 REFERRAL VIP PASS CLAIM VIA WHATSAPP ─────────────────────
        const referralCodeMatch = text.match(/(?:claim.*pass.*|ref[:\s]+|referral[:\s]+|code[:\s]+|^ref\s+)(CP-[A-Z0-9]+)/i)
          || (text.trim().toUpperCase().startsWith("CP-") && text.trim().length <= 14 ? [null, text.trim().toUpperCase()] : null)

        if (referralCodeMatch && referralCodeMatch[1]) {
          const rawCode = referralCodeMatch[1].trim().toUpperCase()
          const referrer = await db.customer.findFirst({
            where: { merchantId: merchant.id, referralCode: rawCode, deletedAt: null }
          })

          if (referrer) {
            const referrerPhone = normalizePhone(referrer.phone) || referrer.phone
            const normCustomerPhone = normalizePhone(customerPhone) || customerPhone
            const last10 = normCustomerPhone.slice(-10)

            if (referrerPhone === normCustomerPhone || referrerPhone.slice(-10) === last10) {
              const selfMsg = `⚠️ *Notice:* Aap apna hi referral code use nahi kar sakte. Ye pass apne friends ke sath share karein! 🎁`
              const res = await sendEvolutionMessage(customerPhone, selfMsg, merchantInstance)
              if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "REFERRAL_SELF", selfMsg, res.data?.key?.id)
              continue
            }

            const existingRef = await db.referral.findFirst({
              where: {
                merchantId: merchant.id,
                OR: [
                  { friendPhone: normCustomerPhone },
                  { friendPhone: last10 },
                  { friendPhone: `+${normCustomerPhone}` },
                  { friendPhone: `91${last10}` }
                ]
              }
            })

            if (!existingRef) {
              await db.referral.create({
                data: {
                  merchantId: merchant.id,
                  referrerId: referrer.id,
                  friendPhone: normCustomerPhone,
                  status: "pending",
                  rewardType: "stamps",
                  rewardAmount: 1
                }
              })
            }

            const welcomeRefMsg = `🎉 *VIP Pass Activated!* 🎂\n\n` +
              `Hi! Aapka VIP Welcome Pass *${merchant.name}* ke liye successfully activate ho gaya hai (Gifted by *${referrer.name}*)! 🎁\n\n` +
              `⭐ *Aapko kya milega:*\n` +
              `• 1st visit par *+1 Extra Free Bonus Stamp* bilkul Free 🎁\n` +
              `• Digital VIP Stamp Card & Birthday Perks 🎂\n\n` +
              `🏪 *Shop Par Kaise Use Karein:*\n` +
              `Store visit karke counter par laga Loyalty QR scan karein — aapka Free Bonus Stamp automatic aapke account me add ho jayega! ✨`

            console.log(`[Webhook] 🎁 Referral claimed via WhatsApp by +${customerPhone} for code ${rawCode}`)
            const res = await sendEvolutionMessage(customerPhone, welcomeRefMsg, merchantInstance)
            if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "REFERRAL_ACTIVATED", welcomeRefMsg, res.data?.key?.id)
            continue
          }
        }

        // If the message is NOT from a QR scan and NOT a reply to a pending bot message, skip queue join!
        if (!isTriggerMsg) {
          console.log(`[Webhook] ℹ️ Non-QR chat received from ${customerPhone}: "${text}". Skipping queue auto-join.`)
          continue
        }

        // ── 2. Check if customer is already in queue (Active, non-expired only) ───
        const alreadyWaiting = await db.waitingCustomer.findFirst({
          where: {
            merchantId: merchant.id,
            customer: { phone: customerPhone },
            status: "waiting",
            expiresAt: { gt: new Date() }
          },
          include: { customer: true }
        })

        if (alreadyWaiting) {
          console.log(`[Webhook] ⚠️ Duplicate QR Scan from +${customerPhone}: Customer already waiting in queue (ID: ${alreadyWaiting.id}, ScannedAt: ${alreadyWaiting.scannedAt}). Dispatched QUEUE_DUPLICATE notification.`)
          const alreadyMsg = await getCompiledTemplate(merchant.id, "QUEUE_DUPLICATE", {
            merchantName: merchant.name || "our store"
          })
          const res = await sendEvolutionMessage(customerPhone, alreadyMsg, merchantInstance)
          if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "QUEUE_DUPLICATE", alreadyMsg, res.data?.key?.id)
          continue
        }

        // ── Determine scan type & embedded referral ─────────────────────
        const scanTypeMatch = text.match(/\(ref:([^)]+)\)/)
        const scanType = scanTypeMatch ? `qr_${scanTypeMatch[1]}_whatsapp` : "qr_counter_whatsapp"
        const inlineRefMatch = text.match(/\b(CP-[A-Z0-9]+)\b/i)
        const detectedReferralCode = inlineRefMatch ? inlineRefMatch[1].toUpperCase() : undefined

        // ── JOIN: Add customer to Live Queue (Only for QR Code Scans) ────
        try {
          // GAP 5 FIX: Smart name detection from pushName
          const detectedName = extractPersonName(pushName)

          const result = await joinQueue({
            merchantId: merchant.id,
            phone: customerPhone,
            name: detectedName || undefined,
            scanSource: scanType,
            referralCode: detectedReferralCode
          })

          // Get stamp card info
          const stampCard = await db.stampCard.findFirst({
            where: { merchantId: merchant.id, active: true }
          })

          const bizName = merchant.name || "our store"
          const rewardName = stampCard?.rewardName || "FREE special treat"
          const stampsRequired = stampCard?.stampsRequired || 10
          const stampValue = stampCard?.stampValue || 500

          let welcomeMsg: string

          if (result.isNewCustomer) {
            if (detectedName) {
              // CASE A from Requirements.txt: Display name detected — confirm it
              welcomeMsg = await getCompiledTemplate(merchant.id, "QR_WELCOME_NEW_DETECTED", {
                businessName: bizName,
                rewardPoints: stampValue,
                requiredStamp: stampsRequired,
                rewardName,
                detectedName
              })
            } else {
              // CASE B from Requirements.txt: No usable name — ask for it
              welcomeMsg = await getCompiledTemplate(merchant.id, "QR_WELCOME_NEW_UNKNOWN", {
                businessName: bizName,
                rewardPoints: stampValue,
                requiredStamp: stampsRequired,
                rewardName
              })
            }
          } else {
            const customerName = existingCustomer?.name || "there"
            welcomeMsg = await getCompiledTemplate(merchant.id, "QR_WELCOME_RETURNING", {
              customerName,
              businessName: bizName
            })
          }

          // GAP 1 FIX: Send via MERCHANT'S dedicated instance (not hardcoded default)
          const sendRes = await sendEvolutionMessage(customerPhone, welcomeMsg, merchantInstance)

          // GAP 4 FIX: Save outgoing message to CustomerPilot DB
          if (sendRes.ok) {
            await saveOutgoingMessage(
              merchant.id, customerPhone,
              result.isNewCustomer ? "qr_welcome" : "stamp_earned",
              welcomeMsg,
              sendRes.data?.key?.id
            )
          }

          // If name was detected, pre-save it on customer record
          if (detectedName && result.isNewCustomer) {
            await db.customer.updateMany({
              where: { merchantId: merchant.id, phone: customerPhone },
              data: { name: detectedName }
            })
          }

          console.log(`[Webhook] ✅ Customer +${customerPhone} → Queue. isNew: ${result.isNewCustomer} | Instance: ${merchantInstance}`)

        } catch (queueErr: any) {
          console.error("[Webhook] Queue join error:", queueErr.message)
          const fallbackMsg = `👋 Welcome to *${merchant.name}*! You're connected. Please show this message to our staff — they'll add your VIP stamp! 🌟`
          const res = await sendEvolutionMessage(customerPhone, fallbackMsg, merchantInstance)
          if (res.ok) await saveOutgoingMessage(merchant.id, customerPhone, "FALLBACK_WELCOME", fallbackMsg, res.data?.key?.id)
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────
    // HANDLE: MESSAGES_UPDATE — delivery/read receipts
    // ──────────────────────────────────────────────────────────────────
    if (event === "messages_update") {
      const updates = Array.isArray(body.data) ? body.data : (body.data ? [body.data] : [])
      for (const update of updates) {
        const messageId = update.key?.id
        const statusEnum = update.update?.status

        let dbStatus = "sent"
        let deliveredAt: Date | undefined
        let readAt: Date | undefined

        if (statusEnum === 4) { dbStatus = "delivered"; deliveredAt = new Date() }
        else if (statusEnum === 5) { dbStatus = "read"; readAt = new Date() }

        if (dbStatus !== "sent" && messageId) {
          await db.whatsAppMessage.updateMany({
            where: { metaMessageId: messageId },
            data: { status: dbStatus, deliveredAt, readAt }
          })
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────
    // HANDLE: CONNECTION_UPDATE — instance state changes
    // ──────────────────────────────────────────────────────────────────
    if (event === "connection_update") {
      const state = body.data?.state || body.data?.connection
      const instanceName = body.instance
      console.log(`[Webhook] 🔗 Connection update for ${instanceName}: ${state}`)

      if (state === "open" && instanceName) {
        // Mark merchant WhatsApp as connected
        await db.merchant.updateMany({
          where: {
            OR: [
              { whatsappInstanceName: instanceName },
              { whatsappPhone: instanceName.replace("CP_M", "") }
            ]
          },
          data: { status: "active" }
        }).catch(() => {})
      } else if (state === "close" && instanceName) {
        console.warn(`[Webhook] ⚠️ WhatsApp connection state changed to close for ${instanceName}`)
        // DO NOT wipe whatsappInstanceName on transient socket closure.
        // Baileys routinely cycles connection state during QR refresh and prekey negotiation.
        // Wiping whatsappInstanceName orphaned new merchant QR pairings mid-scan.
      }
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("[Evolution Webhook Error]", error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
