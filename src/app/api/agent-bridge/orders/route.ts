import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

function verifyBridgeToken(authHeader: string | null): boolean {
  const expected = process.env.AGENT_BRIDGE_TOKEN || process.env.ORDER_API_TOKEN || "";
  if (!expected || !authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const provided = authHeader.slice(7).trim();
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Tenant-scoped bridge endpoint for ShopOrder_Assistant_Agent to look up
 * real CustomerPilot Orders and POS Invoices.
 */
export async function GET(req: NextRequest) {
  if (!verifyBridgeToken(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orderNo = req.nextUrl.searchParams.get("orderId")?.trim();
  const merchantId = req.nextUrl.searchParams.get("merchantId")?.trim();

  if (!orderNo) {
    return NextResponse.json({ error: "orderId query param is required" }, { status: 400 });
  }

  const order = await db.order.findFirst({
    where: {
      OR: [{ orderNo }, { id: orderNo }],
      ...(merchantId ? { merchantId } : {}),
    },
    include: {
      merchant: { select: { name: true, whatsappPhone: true } },
    },
  });

  if (order) {
    return NextResponse.json({
      orderId: order.orderNo,
      source: "order",
      status: order.status,
      deliveryType: order.deliveryType,
      totalAmount: order.totalAmount,
      customerName: order.customerName,
      merchantName: order.merchant.name,
      createdAt: order.createdAt.toISOString(),
    });
  }

  const invoice = await db.invoice.findFirst({
    where: {
      OR: [{ invoiceNumber: orderNo }, { id: orderNo }],
      ...(merchantId ? { merchantId } : {}),
    },
    include: {
      merchant: { select: { name: true, whatsappPhone: true } },
    },
  });

  if (invoice) {
    return NextResponse.json({
      orderId: invoice.invoiceNumber,
      source: "invoice",
      status: invoice.paymentStatus,
      waStatus: invoice.waStatus,
      totalAmount: invoice.grandTotal,
      customerName: invoice.customerName,
      merchantName: invoice.merchant.name,
      createdAt: invoice.createdAt.toISOString(),
    });
  }

  return NextResponse.json({ error: "Order or invoice not found" }, { status: 404 });
}
