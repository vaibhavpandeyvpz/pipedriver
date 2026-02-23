import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getUsersApi } from "../client.js";
import { runTool } from "./helpers.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();

export function registerUsersTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_users_get_followers",
    {
      description: "Lists users who are following the given user.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getUsersApi().getUserFollowers({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}
