import { describe, it, expect } from "vitest";
import {
  createWhatsAppProvider,
  EvolutionAdapter,
  EvolutionGoAdapter,
  MetaCloudAdapter,
} from "@/lib/whatsapp-provider";

describe("WhatsAppProvider interface & adapters", () => {
  it("factory returns the requested provider adapter", () => {
    expect(createWhatsAppProvider("evolution")).toBeInstanceOf(EvolutionAdapter);
    expect(createWhatsAppProvider("evolution_go")).toBeInstanceOf(EvolutionGoAdapter);
    expect(createWhatsAppProvider("meta_cloud")).toBeInstanceOf(MetaCloudAdapter);
  });

  it("EvolutionAdapter.onInbound normalizes messages.upsert", () => {
    const adapter = new EvolutionAdapter("http://127.0.0.1:8080", "key");
    const ev = adapter.onInbound({
      event: "messages.upsert",
      instance: "CP_M_123",
      data: {
        key: { remoteJid: "919999900001@s.whatsapp.net", id: "MSG1", fromMe: false },
        pushName: "Test User",
        message: { conversation: "Hi Cake Connection!" },
      },
    });
    expect(ev.eventType).toBe("message");
    expect(ev.fromPhone).toBe("919999900001");
    expect(ev.pushName).toBe("Test User");
    expect(ev.text).toBe("Hi Cake Connection!");
    expect(ev.fromMe).toBe(false);
  });

  it("EvolutionGoAdapter.onInbound normalizes whatsmeow message payload", () => {
    const adapter = new EvolutionGoAdapter("http://127.0.0.1:8081", "key");
    const ev = adapter.onInbound({
      event: "Message",
      instanceName: "cp_evogo_test",
      data: {
        Info: { Sender: "919999900001:1@s.whatsapp.net", PushName: "TestUser", ID: "G1", IsFromMe: false },
        Message: { conversation: "VIP Checkin" },
      },
    });
    expect(ev.eventType).toBe("message");
    expect(ev.instance).toBe("cp_evogo_test");
    expect(ev.fromPhone).toBe("919999900001");
    expect(ev.text).toBe("VIP Checkin");
  });

  it("handles @lid JIDs with remoteJidAlt / SenderAlt and 91 Indian prefix", () => {
    const evo = new EvolutionAdapter("http://127.0.0.1:8080", "key");
    const ev1 = evo.onInbound({
      event: "messages.upsert",
      instance: "CP_M_123",
      data: {
        key: {
          remoteJid: "78503546454242@lid",
          remoteJidAlt: "919999900001@s.whatsapp.net",
          id: "LID1",
          fromMe: false,
        },
        message: { conversation: "Yes" },
      },
    });
    expect(ev1.fromPhone).toBe("919999900001");
    expect(ev1.text).toBe("Yes");

    const evoGo = new EvolutionGoAdapter("http://127.0.0.1:8081", "key");
    const ev2 = evoGo.onInbound({
      event: "Message",
      instanceName: "cp_evogo_test",
      data: {
        Info: {
          Sender: "78503546454242@lid",
          SenderAlt: "919999900002@s.whatsapp.net",
          ID: "LID2",
          IsFromMe: false,
        },
        Message: { conversation: "Hi Cake Connection!" },
      },
    });
    expect(ev2.fromPhone).toBe("919999900002");
  });

  it("MetaCloudAdapter.onInbound normalizes Meta Graph API webhook", () => {
    const adapter = new MetaCloudAdapter("token");
    const ev = adapter.onInbound({
      entry: [
        {
          changes: [
            {
              value: {
                metadata: { phone_number_id: "123456789" },
                contacts: [{ profile: { name: "TestContact" } }],
                messages: [{ id: "wamid.1", from: "919999900002", text: { body: "Hello" } }],
              },
            },
          ],
        },
      ],
    });
    expect(ev.eventType).toBe("message");
    expect(ev.instance).toBe("123456789");
    expect(ev.fromPhone).toBe("919999900002");
    expect(ev.pushName).toBe("TestContact");
    expect(ev.text).toBe("Hello");
  });
});
