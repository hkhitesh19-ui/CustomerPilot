import type {
  NormalizedInboundEvent,
  ProviderStatusResult,
  SendMediaInput,
  SendResult,
  SendTextInput,
  WhatsAppProvider,
} from "./types";

export class EvolutionAdapter implements WhatsAppProvider {
  readonly kind = "evolution" as const;

  constructor(
    private readonly baseUrl = process.env.EVOLUTION_API_URL || "",
    private readonly apiKey = process.env.EVOLUTION_API_KEY || ""
  ) {}

  async sendText(input: SendTextInput): Promise<SendResult> {
    if (!this.baseUrl || !this.apiKey) {
      return { ok: false, error: "EVOLUTION_API_URL or EVOLUTION_API_KEY not configured" };
    }
    const res = await fetch(`${this.baseUrl}/message/sendText/${input.instance}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: this.apiKey },
      body: JSON.stringify({ number: input.toPhone, text: input.text }),
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: res.ok && Boolean(data?.key?.id),
      messageId: data?.key?.id,
      statusCode: res.status,
      raw: data,
      error: res.ok ? undefined : JSON.stringify(data),
    };
  }

  async sendMedia(input: SendMediaInput): Promise<SendResult> {
    if (!this.baseUrl || !this.apiKey) {
      return { ok: false, error: "EVOLUTION_API_URL or EVOLUTION_API_KEY not configured" };
    }
    const res = await fetch(`${this.baseUrl}/message/sendMedia/${input.instance}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: this.apiKey },
      body: JSON.stringify({
        number: input.toPhone,
        mediatype: input.mediaType,
        media: input.media,
        caption: input.caption || "",
        fileName: input.fileName,
        mimetype: input.mimeType,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return {
      ok: res.ok && Boolean(data?.key?.id),
      messageId: data?.key?.id,
      statusCode: res.status,
      raw: data,
      error: res.ok ? undefined : JSON.stringify(data),
    };
  }

  async getStatus(instance: string): Promise<ProviderStatusResult> {
    if (!this.baseUrl || !this.apiKey) {
      return { ok: false, state: "unknown" };
    }
    const res = await fetch(`${this.baseUrl}/instance/connectionState/${instance}`, {
      headers: { apikey: this.apiKey },
    });
    const data = await res.json().catch(() => ({}));
    const rawState = data?.instance?.state || data?.state || "unknown";
    const state = rawState === "open" || rawState === "connecting" || rawState === "close" ? rawState : "unknown";
    return { ok: res.ok, state, raw: data };
  }

  onInbound(payload: unknown): NormalizedInboundEvent {
    const p = (payload || {}) as any;
    const event = String(p.event || "").toLowerCase().replace(".", "_");
    if (event === "connection_update") {
      return {
        provider: "evolution",
        eventType: "connection_update",
        instance: p.instance,
        connectionState: p.data?.state || p.state,
        raw: payload,
      };
    }
    if (event !== "messages_upsert") {
      return { provider: "evolution", eventType: "ignored", instance: p.instance, raw: payload };
    }
    const msg = p.data || {};
    const key = msg.key || {};
    const jid = String(key.remoteJid || "");
    const altJid = String(key.remoteJidAlt || "");
    const phoneSource = jid.endsWith("@s.whatsapp.net") ? jid : altJid;
    const fromPhone = phoneSource.split("@")[0].replace(/[^0-9]/g, "");
    const text =
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      msg.message?.imageMessage?.caption ||
      "";
    return {
      provider: "evolution",
      eventType: "message",
      instance: p.instance,
      fromPhone: fromPhone || undefined,
      pushName: msg.pushName,
      text,
      messageId: key.id,
      fromMe: Boolean(key.fromMe),
      raw: payload,
    };
  }
}
