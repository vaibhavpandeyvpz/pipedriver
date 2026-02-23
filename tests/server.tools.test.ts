import { Client } from "@modelcontextprotocol/sdk/client";
// StdioClientTransport via require so Jest resolves the subpath
const {
  StdioClientTransport,
} = require("@modelcontextprotocol/sdk/client/stdio");

const projectRoot = process.cwd();

describe("MCP server", () => {
  let client: Client;
  let transport: { start(): Promise<void>; close(): Promise<void> };

  beforeAll(async () => {
    transport = new StdioClientTransport({
      command: "npx",
      args: ["tsx", "src/index.ts"],
      cwd: projectRoot,
      env: {
        ...process.env,
        PIPEDRIVE_API_KEY:
          process.env.PIPEDRIVE_API_KEY || "test-key-for-listing-tools",
      },
    });
    client = new Client({ name: "pipedriver-test", version: "1.0.0" });
    await client.connect(transport as Parameters<Client["connect"]>[0]);
  }, 20000);

  afterAll(async () => {
    await transport?.close();
  });

  it("starts and connects", () => {
    const info = client.getServerVersion();
    expect(info).toBeDefined();
    expect(info?.name).toBe("pipedriver");
    expect(info?.version).toBeDefined();
  });

  it("lists all registered Pipedrive tools", async () => {
    const { tools } = await client.listTools();
    expect(Array.isArray(tools)).toBe(true);
    expect(tools.length).toBeGreaterThan(0);

    const names = tools.map((t: { name: string }) => t.name);
    expect(
      names.every(
        (n: string) => typeof n === "string" && n.startsWith("pipedrive_"),
      ),
    ).toBe(true);

    const expected = [
      "pipedrive_activities_list",
      "pipedrive_activities_get",
      "pipedrive_deals_list",
      "pipedrive_deals_get",
      "pipedrive_persons_list",
      "pipedrive_organizations_list",
      "pipedrive_products_list",
      "pipedrive_products_get",
      "pipedrive_pipelines_list",
      "pipedrive_stages_list",
      "pipedrive_users_get_followers",
      "pipedrive_item_search",
      "pipedrive_leads_search",
      "pipedrive_deal_fields_list",
      "pipedrive_person_fields_list",
      "pipedrive_organization_fields_list",
      "pipedrive_product_fields_list",
      "pipedrive_activity_fields_list",
    ];
    for (const name of expected) {
      expect(names).toContain(name);
    }
    expect(names).toContain("pipedrive_activities_add");
    expect(names).toContain("pipedrive_deals_add");
    expect(names).toContain("pipedrive_products_add");
  });
});
