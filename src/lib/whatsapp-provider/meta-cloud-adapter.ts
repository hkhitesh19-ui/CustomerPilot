import type {
  NormalizedInboundEvent,
  ProviderStatusResult,
  SendMediaInput,
  SendResult,
  SendTextInput,
  WhatsAppProvider,
} from "./types";

/**
 * Adapter for Official Meta WhatsApp Cloud API (Graph API v21.0).
 * `instance` = Meta Phone Number ID.
 */
export class MetaCloudAdapter implements WhatsAppProvider {
  readonly kind = "meta_cloud" as const;

  constructor(
    private readonly accessToken = process.env.META_WA_ACCESS_TOKEN || "",
    private readonly apiVersion = process.env.META_WA_API_VERSION || "v21.0"
  ) {}

  async sendText(input: SendTextInput): Promise<SendResult> {
    if (!this.accessToken) {
      return { ok: false, error: "META_WA_ACCESS_TOKEN not configured" };
    }
    const res = await fetch(`https://graph.facebook.com/${this.apiVersion}/${input.instance}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.accessToken}`,
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: input.toPhone.replace(/[^0-9]/g, ""),
        type: "text",
        text: { body: input.text },
      }),
    });
    const data = await res.json().catch(() => ({}));
    const messageId = data?.messages?.[0]?.id;
    return {
      ok: res.ok && Boolean(messageId),
      messageId,
      statusCode: res.status,
      raw: data,
      error: res.ok ? undefined : JSON.stringify(data),
    };
  }

  async sendMedia(input: SendMediaInput): Promise<SendResult> {
    if (!this.accessToken) {
      return { ok: false, error: "META_WA_ACCESS_TOKEN not configured" };
    }
    const mediaPayload: Record<string, string> = { link: input.media };
    if (input.caption && input.mediaType !== "audio") mediaPayload.caption = input.caption;
    if (input.fileName && input.mediaType === "document") mediaPayload.filename = input.fileName;

    const res = await fetch(`https://graph.facebook.com/${this.apiVersion}/${input.instance}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.accessToken}`,
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: input.toPhone.replace(/[^0-9]/g, ""),
        type: input.mediaType,
        [input.mediaType]: mediaPayload,
      }),
    });
    const data = await res.json().catch(() => ({}));
    const messageId = data?.messages?.[0]?.id;
    return {
      ok: res.ok && Boolean(messageId),
      messageId,
      statusCode: res.status,
      raw: data,
      error: res.ok ? undefined : JSON.stringify(data),
    };
  }

  async getStatus(instance: string): Promise<ProviderStatusResult> {
    if (!this.accessToken) {
      return { ok: false, state: "unknown" };
    }
    const res = await fetch(`https://graph.facebook.com/${this.apiVersion}/${instance}?fields=verified_name,status`, {
      headers: { Authorization: `Bearer ${this.accessToken}` },
    });
    const data = await res.json().catch(() => ({}));
    const state = res.ok && (data?.status === "CONNECTED" || data?.verified_name) ? "open" : "unknown";
    return { ok: res.ok, state, raw: data };
  }

  onInbound(payload: unknown): NormalizedInboundEvent {
    const p = (payload || {}) as any;
    const change = p.entry?.[0]?.changes?.[0]?.value;
    const msg = change?.messages?.[0];
    if (!msg) {
      return { provider: "meta_cloud", eventType: "ignored", raw: payload };
    }
    const contact = change?.contacts?.[0];
    return {
      provider: "meta_cloud",
      eventType: "message",
      instance: change?.metadata?.phone_number_id,
      fromPhone: String(msg.from || "").replace(/[^0-9]/g, "") || undefined,
      pushName: contact?.profile?.name,
      text: msg.text?.body || msg.button?.text || "",
      messageId: msg.id,
      fromMe: false,
      raw: payload,
    };
  }
}
