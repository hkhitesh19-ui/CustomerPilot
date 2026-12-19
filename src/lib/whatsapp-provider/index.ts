export * from "./types";
export { EvolutionAdapter } from "./evolution-adapter";
export { EvolutionGoAdapter } from "./evolution-go-adapter";
export { MetaCloudAdapter } from "./meta-cloud-adapter";

import { EvolutionAdapter } from "./evolution-adapter";
import { EvolutionGoAdapter } from "./evolution-go-adapter";
import { MetaCloudAdapter } from "./meta-cloud-adapter";
import type { WhatsAppProvider, WhatsAppProviderKind } from "./types";

export function createWhatsAppProvider(
  kind: WhatsAppProviderKind = (process.env.WHATSAPP_PROVIDER as WhatsAppProviderKind) || "evolution"
): WhatsAppProvider {
  switch (kind) {
    case "evolution_go":
      return new EvolutionGoAdapter();
    case "meta_cloud":
      return new MetaCloudAdapter();
    case "evolution":
    default:
      return new EvolutionAdapter();
  }
}
