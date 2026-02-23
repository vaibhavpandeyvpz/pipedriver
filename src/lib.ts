import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAllTools } from "./tools/index.js";

export function createServer(name: string, version: string): McpServer {
  const server = new McpServer({ name, version });
  registerAllTools(server);
  return server;
}
