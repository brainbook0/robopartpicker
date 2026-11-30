import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const origin = "https://example.com";

// Every MCP tool parameter must carry a human/agent-readable description. MCP directory
// validators (VerifyMCP, Glama) grade the input schema, and an LLM tool-caller uses these
// descriptions to fill arguments correctly — a schema with bare types is a real quality defect.
async function toolsList() {
  const res = await exports.default.fetch(
    new Request(`${origin}/mcp`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
    }),
  );
  expect(res.status).toBe(200);
  const payload = (await res.json()) as { result?: { tools?: Array<Record<string, unknown>> } };
  return payload.result?.tools ?? [];
}

describe("MCP tool schema quality", () => {
  it("describes every input property on every tool", async () => {
    const tools = await toolsList();
    expect(tools.length).toBeGreaterThanOrEqual(5);
    for (const tool of tools) {
      const schema = tool.inputSchema as { properties?: Record<string, { description?: string }> } | undefined;
      const props = schema?.properties ?? {};
      expect(Object.keys(props).length, `${tool.name} has properties`).toBeGreaterThan(0);
      for (const [name, prop] of Object.entries(props)) {
        expect(typeof prop.description, `${tool.name}.${name} description`).toBe("string");
        expect((prop.description ?? "").length, `${tool.name}.${name} description length`).toBeGreaterThan(10);
      }
    }
  });

  it("keeps the read-only annotations that directory validators check", async () => {
    const tools = await toolsList();
    for (const tool of tools) {
      const ann = tool.annotations as Record<string, unknown> | undefined;
      expect(ann?.readOnlyHint, `${tool.name} readOnlyHint`).toBe(true);
      expect(ann?.destructiveHint, `${tool.name} destructiveHint`).toBe(false);
    }
  });
});
