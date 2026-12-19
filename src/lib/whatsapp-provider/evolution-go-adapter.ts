import type {
  NormalizedInboundEvent,
  ProviderStatusResult,
  SendMediaInput,
  SendResult,
  SendTextInput,
  WhatsAppProvider,
} from "./types";

/**
 * Adapter for evolution-foundation/evolution-go (Whatsmeow Go engine).
 * Note: Evolution Go uses /send/text, /send/media, and instance token in apikey header.
 */
export class EvolutionGoAdapter implements WhatsAppProvider {
  readonly kind = "evolution_go" as const;

  constructor(
    private readonly baseUrl = process.env.EVOLUTION_GO_URL || "http://127.0.0.1:8081",
    private readonly globalApiKey = process.env.EVOLUTION_GO_API_KEY || ""
  ) {}

  async sendText(input: SendTextInput): Promise<SendResult> {
    const res = await fetch(`${this.baseUrl}/send/text`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: input.instance || this.globalApiKey,
      },
      body: JSON.stringify({ number: input.toPhone, text: input.text }),
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: res.ok,
      messageId: data?.data?.Id || data?.key?.id || data?.id,
      statusCode: res.status,
      raw: data,
      error: res.ok ? undefined : JSON.stringify(data),
    };
  }

  async sendMedia(input: SendMediaInput): Promise<SendResult> {
    const res = await fetch(`${this.baseUrl}/send/media`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: input.instance || this.globalApiKey,
      },
      body: JSON.stringify({
        number: input.toPhone,
        type: input.mediaType,
        url: input.media,
        caption: input.caption || "",
        filename: input.fileName,
        mimetype: input.mimeType,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: res.ok,
      messageId: data?.data?.Id || data?.key?.id || data?.id,
      statusCode: res.status,
      raw: data,
      error: res.ok ? undefined : JSON.stringify(data),
    };
  }

  async getStatus(instance: string): Promise<ProviderStatusResult> {
    const res = await fetch(`${this.baseUrl}/instance/status`, {
      headers: { apikey: instance || this.globalApiKey },
    });
    const data = await res.json().catch(() => ({}));
    const rawState = String(data?.data?.state || data?.state || (data?.data?.Connected ? "open" : "close")).toLowerCase();
    const state = rawState === "open" || rawState === "connecting" || rawState === "close" ? rawState : "unknown";
    return { ok: res.ok, state, raw: data };
  }

  onInbound(payload: unknown): NormalizedInboundEvent {
    const p = (payload || {}) as any;
    const event = String(p.event || p.type || "").toLowerCase();
    if (!event.includes("message") && !p.data?.Message && !p.data?.message) {
      return { provider: "evolution_go", eventType: "ignored", instance: p.instance || p.instanceName, raw: payload };
    }
    const data = p.data || {};
    const info = data.Info || data.key || {};
    const primary = String(info.Sender || info.remoteJid || "");
    const alt = String(info.SenderAlt || info.remoteJidAlt || "");
    const phoneSource = primary.endsWith("@s.whatsapp.net") ? primary : (alt.endsWith("@s.whatsapp.net") ? alt : primary);
    const fromPhone = phoneSource.split("@")[0].split(":")[0].replace(/[^0-9]/g, "");
    const msg = data.Message || data.message || {};
    const text =
      msg.conversation ||
      msg.extendedTextMessage?.text ||
      msg.Conversation ||
      msg.ExtendedTextMessage?.Text ||
      "";
    return {
      provider: "evolution_go",
      eventType: "message",
      instance: p.instance || p.instanceName,
      fromPhone: fromPhone || undefined,
      pushName: info.PushName || data.pushName,
      text,
      messageId: info.ID || info.id,
      fromMe: Boolean(info.IsFromMe ?? info.fromMe),
      raw: payload,
    };
  }
}
