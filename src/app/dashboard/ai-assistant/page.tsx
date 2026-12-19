"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bot,
  CheckCircle2,
  MessageCircle,
  Package,
  Send,
  Sparkles,
  UserCheck,
  UtensilsCrossed,
  ExternalLink,
} from "lucide-react";

type ModeId = "order_status" | "menu" | "handoff";

interface AssistantOverview {
  merchant: { id: string; name: string; whatsappConnected: boolean };
  stats: {
    totalOrders: number;
    totalInvoices: number;
    menuItemsCount: number;
    recentOrders: Array<{ orderNo: string; status: string; totalAmount: number }>;
  };
}

interface ChatMsg {
  role: "customer" | "assistant";
  text: string;
  meta?: string;
}

const MODES: Array<{
  id: ModeId;
  title: string;
  desc: string;
  sample: string;
  icon: typeof Package;
}> = [
  {
    id: "order_status",
    title: "Order Status Assistant",
    desc: "Customers ko live Order & POS bill status WhatsApp par turant batata hai.",
    sample: "Where is my order 1001?",
    icon: Package,
  },
  {
    id: "menu",
    title: "Menu & Price Assistant",
    desc: "Aapke Online Menu se prices aur available items check karke reply deta hai.",
    sample: "Aaj menu me kya available hai aur price kya hai?",
    icon: UtensilsCrossed,
  },
  {
    id: "handoff",
    title: "Smart Owner Handoff",
    desc: "Complaint ya special request aane par politely team/owner ko forward karta hai.",
    sample: "My cake arrived slightly damaged, please help",
    icon: UserCheck,
  },
];

export default function AiAssistantPage() {
  const [enabled, setEnabled] = useState(true);
  const [mode, setMode] = useState<ModeId>("order_status");
  const [overview, setOverview] = useState<AssistantOverview | null>(null);
  const [input, setInput] = useState("Where is my order 1001?");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Namaste! Main aapka 24x7 AI Shop Assistant hun. Neeche koi bhi customer sawaal likh kar live test karein.",
      meta: "Gemini 3.5 Flash Lite Ready",
    },
  ]);

  useEffect(() => {
    fetch("/api/ai-assistant")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.merchant) setOverview(d);
      })
      .catch(() => null);
  }, []);

  async function handleSend(customPrompt?: string) {
    const q = (customPrompt ?? input).trim();
    if (!q || sending) return;
    setMessages((prev) => [...prev, { role: "customer", text: q }]);
    if (!customPrompt) setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, mode }),
      });
      const data = (await res.json()) as { reply?: string; source?: string; error?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.error || "Reply generate nahi ho saka.",
          meta: data.source ? `Source: ${data.source}` : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Network error — kripya dobara try karein." },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Hero Header */}
      <div className="flex flex-col gap-4 rounded-2xl border border-emerald-500/20 bg-card/80 p-6 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-500">
              <Sparkles className="h-3.5 w-3.5" /> 24x7 WhatsApp AI Assistant
            </span>
            <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
              Gemini AI Powered
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            {overview?.merchant.name ? `${overview.merchant.name} — ` : ""}AI Order &amp; Support Assistant
          </h1>
          <p className="text-sm text-muted-foreground">
            Customers ke WhatsApp sawaalon (&ldquo;Mera order kahan hai?&rdquo;, menu price, complaint) ka automatic aur sahi jawab — bina kisi coding ke.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-center">
          <button
            type="button"
            onClick={() => setEnabled((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              enabled
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "border border-border bg-muted text-muted-foreground"
            }`}
          >
            <Bot className="h-4 w-4" />
            {enabled ? "Assistant ON" : "Assistant OFF"}
          </button>
          <Link
            href="/agent-builder"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2.5 text-xs font-medium text-muted-foreground hover:bg-muted"
          >
            Pro Studio <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 3 Simple Business Modes */}
      <div className="grid gap-4 md:grid-cols-3">
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setInput(m.sample);
              }}
              className={`flex flex-col items-start gap-2 rounded-2xl border p-5 text-left transition ${
                active
                  ? "border-emerald-500 bg-emerald-500/10 shadow-sm"
                  : "border-border bg-card/60 hover:border-emerald-500/40"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <div className="rounded-xl bg-emerald-500/15 p-2 text-emerald-500">
                  <Icon className="h-5 w-5" />
                </div>
                {active && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Active
                  </span>
                )}
              </div>
              <h2 className="text-base font-semibold">{m.title}</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">{m.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split: Store Readiness + WhatsApp Preview Chat */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: Store Data & Quick Test Prompts */}
        <div className="space-y-4 rounded-2xl border border-border bg-card/70 p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Connected Store Data
          </h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-border bg-background/60 p-3">
              <div className="text-xl font-bold">{overview?.stats.totalOrders ?? 0}</div>
              <div className="text-[11px] text-muted-foreground">Live Orders</div>
            </div>
            <div className="rounded-xl border border-border bg-background/60 p-3">
              <div className="text-xl font-bold">{overview?.stats.totalInvoices ?? 0}</div>
              <div className="text-[11px] text-muted-foreground">POS Bills</div>
            </div>
            <div className="rounded-xl border border-border bg-background/60 p-3">
              <div className="text-xl font-bold">{overview?.stats.menuItemsCount ?? 0}</div>
              <div className="text-[11px] text-muted-foreground">Menu Items</div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="text-xs font-semibold text-muted-foreground">1-Click Test Prompts:</div>
            <button
              type="button"
              onClick={() => {
                setMode("order_status");
                handleSend("Where is my order 1001?");
              }}
              className="w-full rounded-xl border border-border bg-background/70 px-3 py-2 text-left text-xs hover:border-emerald-500/50"
            >
              📦 &ldquo;Where is my order 1001?&rdquo; (Demo Courier Order)
            </button>
            {overview?.stats.recentOrders.map((o) => (
              <button
                key={o.orderNo}
                type="button"
                onClick={() => {
                  setMode("order_status");
                  handleSend(`Order #${o.orderNo} ka status kya hai?`);
                }}
                className="w-full rounded-xl border border-border bg-background/70 px-3 py-2 text-left text-xs hover:border-emerald-500/50"
              >
                🛍️ &ldquo;Order #{o.orderNo} ka status?&rdquo; ({o.status} · ₹{o.totalAmount})
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMode("handoff");
                handleSend("My cake arrived slightly damaged, please help");
              }}
              className="w-full rounded-xl border border-border bg-background/70 px-3 py-2 text-left text-xs hover:border-emerald-500/50"
            >
              🔔 &ldquo;My cake arrived damaged&rdquo; (Human Handoff)
            </button>
          </div>
        </div>

        {/* Right: WhatsApp-Style Live Test Chat */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:col-span-3">
          <div className="flex items-center justify-between border-b border-border bg-emerald-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="h-5 w-5" />
              <div>
                <div className="text-sm font-semibold">WhatsApp Live Test Preview</div>
                <div className="text-[11px] text-emerald-100">
                  {enabled ? "Online · Real Gemini AI Reply" : "Paused (Turn ON to auto-reply)"}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4" style={{ minHeight: 280, maxHeight: 360 }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "customer" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap ${
                    m.role === "customer"
                      ? "bg-emerald-600 text-white rounded-br-sm"
                      : "border border-border bg-card text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
                {m.meta && <span className="mt-1 px-1 text-[10px] text-muted-foreground">{m.meta}</span>}
              </div>
            ))}
            {sending && (
              <div className="text-xs italic text-muted-foreground">AI typing reply...</div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t border-border bg-card p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Customer ki tarah message likhein (e.g. Where is my order 1001?)..."
              className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" /> Test
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
