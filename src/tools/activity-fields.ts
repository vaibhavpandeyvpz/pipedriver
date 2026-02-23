import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getActivityFieldsApi } from "../client.js";
import { runTool } from "./helpers.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();

export function registerActivityFieldsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_activity_fields_get",
    {
      description: "Returns metadata about a specific activity field.",
      inputSchema: z.object({
        field_code: z.string(),
        include_fields: z.enum(["ui_visibility"]).optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getActivityFieldsApi().getActivityField({
          field_code: args.field_code,
          include_fields: args.include_fields,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_activity_fields_list",
    {
      description: "Returns metadata about all activity fields in the company.",
      inputSchema: z.object({
        include_fields: z.enum(["ui_visibility"]).optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getActivityFieldsApi().getActivityFields({
          include_fields: args.include_fields,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}
