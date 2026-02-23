import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getLeadsApi } from "../client.js";
import { runTool } from "./helpers.js";
import { convertLeadToDealRequestSchema } from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();

export function registerLeadsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_leads_search",
    {
      description:
        "Searches all leads by title, notes and/or custom fields. Can filter by person_id and organization_id.",
      inputSchema: z.object({
        term: z.string(),
        fields: z.enum(["custom_fields", "notes", "title"]).optional(),
        exact_match: z.boolean().optional(),
        person_id: optionalNumber,
        organization_id: optionalNumber,
        include_fields: z.enum(["lead.was_seen"]).optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getLeadsApi().searchLeads({
          term: args.term,
          fields: args.fields,
          exact_match: args.exact_match,
          person_id: args.person_id,
          organization_id: args.organization_id,
          include_fields: args.include_fields,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_leads_convert_to_deal",
    {
      description:
        "Initiates conversion of a lead to a deal. Returns conversion job ID; use get_lead_conversion_status to check result.",
      inputSchema: z.object({
        id: z.string(),
        ConvertLeadToDealRequest: convertLeadToDealRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getLeadsApi().convertLeadToDeal({
          id: args.id,
          ConvertLeadToDealRequest: args.ConvertLeadToDealRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_leads_get_conversion_status",
    {
      description: "Returns the status of a lead-to-deal conversion.",
      inputSchema: z.object({
        id: z.string(),
        conversion_id: z.string(),
      }),
    },
    async (args) =>
      runTool(() =>
        getLeadsApi().getLeadConversionStatus({
          id: args.id,
          conversion_id: args.conversion_id,
        }),
      ),
  );
}
