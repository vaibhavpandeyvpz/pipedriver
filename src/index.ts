#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./lib.js";

(async function main() {
  const server = createServer("pipedriver", "1.0.0");
  const transport = new StdioServerTransport();
  await server.connect(transport);
})();
