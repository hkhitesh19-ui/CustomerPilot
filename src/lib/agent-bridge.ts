/**
 * Server-side bridge client for invoking the local/VPS AgentForge
 * ShopOrder_Assistant_Agent API from CustomerPilot workflows.
 */

export interface AgentRunResult {
  runId: string;
  status: string;
  text: string | null;
  error: unknown;
}

export async function runShopOrderAgent(params: {
  workflowId: string;
  orderId: string;
  question: string;
  intent?: string;
}): Promise<AgentRunResult> {
  const baseUrl = (process.env.AGENT_BUILDER_API_URL || "http://127.0.0.1:8010").replace(/\/$/, "");

  const startRes = await fetch(`${baseUrl}/api/v1/runs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      workflowId: params.workflowId,
      provider: process.env.AGENT_BUILDER_PROVIDER || "openai",
      model: process.env.AGENT_BUILDER_MODEL || "gemini-3.5-flash-lite",
      input: {
        intent: params.intent || "order_status",
        orderId: params.orderId,
        question: params.question,
      },
    }),
  });

  if (!startRes.ok) {
    const errText = await startRes.text().catch(() => "");
    throw new Error(`AgentForge start failed (${startRes.status}): ${errText}`);
  }

  const started = (await startRes.json()) as { runId?: string; id?: string; status?: string };
  const runId = started.runId || started.id || "";
  if (!runId) {
    throw new Error("AgentForge did not return runId");
  }

  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 750));
    const pollRes = await fetch(`${baseUrl}/api/v1/runs/${runId}`, { cache: "no-store" });
    if (!pollRes.ok) continue;
    const data = (await pollRes.json()) as {
      status: string;
      output?: { text?: string } | null;
      error?: unknown;
    };
    if (["succeeded", "completed", "failed", "cancelled"].includes(data.status)) {
      return {
        runId,
        status: data.status,
        text: data.output?.text ?? null,
        error: data.error ?? null,
      };
    }
  }

  return { runId, status: "timeout", text: null, error: "Timed out waiting for agent run" };
}
