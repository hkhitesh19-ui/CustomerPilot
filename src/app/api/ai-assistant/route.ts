import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAuthenticatedMerchant } from "@/lib/api";
import { runShopOrderAgent } from "@/lib/agent-bridge";

let cachedWorkflowId: string | null = process.env.AGENT_BUILDER_WORKFLOW_ID || null;

async function resolveShopOrderWorkflowId(): Promise<string | null> {
  if (cachedWorkflowId) return cachedWorkflowId;
  const baseUrl = (process.env.AGENT_BUILDER_API_URL || "http://127.0.0.1:8010").replace(/\/$/, "");
  try {
    const res = await fetch(`${baseUrl}/api/v1/workflows`, { cache: "no-store" });
    if (!res.ok) return null;
    const list = (await res.json()) as Array<{ id: string; name?: string; publishedVersion?: number | null }>;
    const match =
      list.find((w) => (w.name || "").toLowerCase().includes("shop order") && w.publishedVersion) ||
      list.find((w) => Boolean(w.publishedVersion));
    if (match?.id) {
      cachedWorkflowId = match.id;
      return match.id;
    }
  } catch {
    return null;
  }
  return null;
}

export async function GET() {
  const merchant = await getAuthenticatedMerchant();
  if (!merchant) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [totalOrders, totalInvoices, menuItemsCount, recentOrders] = await Promise.all([
    db.order.count({ where: { merchantId: merchant.id } }),
    db.invoice.count({ where: { merchantId: merchant.id } }),
    db.menuItem.count({ where: { merchantId: merchant.id, isAvailable: true } }),
    db.order.findMany({
      where: { merchantId: merchant.id },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { orderNo: true, status: true, totalAmount: true },
    }),
  ]);

  return NextResponse.json({
    merchant: {
      id: merchant.id,
      name: merchant.name,
      whatsappConnected: Boolean(merchant.whatsappPhone),
    },
    stats: {
      totalOrders,
      totalInvoices,
      menuItemsCount,
      recentOrders,
    },
  });
}

export async function POST(req: NextRequest) {
  const merchant = await getAuthenticatedMerchant();
  if (!merchant) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    question?: string;
    mode?: "order_status" | "menu" | "handoff";
    orderId?: string;
  };

  const question = (body.question || "").trim();
  if (!question) {
    return NextResponse.json({ error: "Please enter a message to test." }, { status: 400 });
  }

  const mode = body.mode || "order_status";
  const extractedOrderId =
    body.orderId?.trim() ||
    question.match(/\b([A-Z]{1,4}-\d{2,6}|\d{3,6})\b/i)?.[1] ||
    "";

  // 1. Check merchant's own real CustomerPilot Orders / Invoices first (tenant-isolated)
  if (mode === "order_status" && extractedOrderId) {
    const order = await db.order.findFirst({
      where: {
        merchantId: merchant.id,
        OR: [{ orderNo: extractedOrderId }, { id: extractedOrderId }],
      },
    });
    if (order) {
      return NextResponse.json({
        reply: `Namaste! Aapka ${merchant.name} order #${order.orderNo} abhi "${order.status}" hai (${order.deliveryType}, Total ₹${order.totalAmount}).`,
        source: "customerpilot_orders",
        orderId: order.orderNo,
      });
    }

    const invoice = await db.invoice.findFirst({
      where: {
        merchantId: merchant.id,
        OR: [{ invoiceNumber: extractedOrderId }, { id: extractedOrderId }],
      },
    });
    if (invoice) {
      return NextResponse.json({
        reply: `Namaste! Aapka ${merchant.name} bill #${invoice.invoiceNumber} (${invoice.paymentStatus}) total ₹${invoice.grandTotal} hai.`,
        source: "customerpilot_pos",
        orderId: invoice.invoiceNumber,
      });
    }
  }

  // 2. Check merchant's real Menu items when in menu mode
  if (mode === "menu") {
    const items = await db.menuItem.findMany({
      where: { merchantId: merchant.id, isAvailable: true },
      take: 5,
      select: { name: true, price: true },
    });
    if (items.length > 0) {
      const list = items.map((i) => `${i.name} (₹${i.price})`).join(", ");
      return NextResponse.json({
        reply: `${merchant.name} me abhi ye items available hain: ${list}. Order karne ke liye item ka naam aur quantity bhejein!`,
        source: "customerpilot_menu",
      });
    }
  }

  // 3. Route through live AgentForge + Gemini 3.5 Flash Lite
  const workflowId = await resolveShopOrderWorkflowId();
  if (workflowId) {
    try {
      const intent = mode === "handoff" ? "complaint" : "order_status";
      const result = await runShopOrderAgent({
        workflowId,
        orderId: extractedOrderId || "1001",
        question,
        intent,
      });
      if (result.text) {
        return NextResponse.json({
          reply: result.text,
          source: "agentforge_gemini",
          runId: result.runId,
          status: result.status,
        });
      }
    } catch {
      // Fall through to safe merchant-friendly fallback below
    }
  }

  return NextResponse.json({
    reply: `Dhanyavaad ${merchant.name} se sampark karne ke liye! Hamari team aapke message par turant madad karegi.`,
    source: "fallback",
  });
}
