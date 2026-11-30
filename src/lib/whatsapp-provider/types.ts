/**
 * Unified WhatsAppProvider interface & types.
 * Decouples CustomerPilot from any single WhatsApp gateway
 * (Evolution API v2, Evolution Go, Official Meta Cloud API).
 */

export type WhatsAppProviderKind = "evolution" | "evolution_go" | "meta_cloud";

export interface SendTextInput {
  /** Merchant's instance name (Evolution) / instance token (Evolution Go) / Phone Number ID (Meta Cloud) */
  instance: string;
  /** Recipient phone number (digits with country code, e.g. 919999900001) */
  toPhone: string;
  text: string;
}

export interface SendMediaInput {
  instance: string;
  toPhone: string;
  mediaType: "image" | "document" | "video" | "audio";
  /** Public URL or base64 data */
  media: string;
  caption?: string;
  fileName?: string;
  mimeType?: string;
}

export interface SendResult {
  ok: boolean;
  messageId?: string;
  statusCode?: number;
  raw?: unknown;
  error?: string;
}

export interface ProviderStatusResult {
  ok: boolean;
  state: "open" | "connecting" | "close" | "unknown";
  raw?: unknown;
}

export interface NormalizedInboundEvent {
  provider: WhatsAppProviderKind;
  eventType: "message" | "connection_update" | "ignored";
  instance?: string;
  fromPhone?: string;
  pushName?: string;
  text?: string;
  messageId?: string;
  fromMe?: boolean;
  connectionState?: string;
  raw: unknown;
}

export interface WhatsAppProvider {
  readonly kind: WhatsAppProviderKind;
  sendText(input: SendTextInput): Promise<SendResult>;
  sendMedia(input: SendMediaInput): Promise<SendResult>;
  getStatus(instance: string): Promise<ProviderStatusResult>;
  onInbound(payload: unknown): NormalizedInboundEvent;
}
