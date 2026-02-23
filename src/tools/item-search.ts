import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getItemSearchApi } from "../client.js";
import { runTool } from "./helpers.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();

export function registerItemSearchTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_item_search",
    {
      description:
        "Performs a search across multiple item types (deal, person, organization, product, lead, file, mail_attachment, project) and fields.",
      inputSchema: z.object({
        term: z.string(),
        item_types: z
          .enum([
            "deal",
            "person",
            "organization",
            "product",
            "lead",
            "file",
            "mail_attachment",
            "project",
          ])
          .optional(),
        fields: z
          .enum([
            "address",
            "code",
            "custom_fields",
            "email",
            "name",
            "notes",
            "phone",
            "title",
            "description",
          ])
          .optional(),
        search_for_related_items: z.boolean().optional(),
        exact_match: z.boolean().optional(),
        include_fields: z
          .enum(["deal.cc_email", "person.picture", "product.price"])
          .optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getItemSearchApi().searchItem({
          term: args.term,
          item_types: args.item_types,
          fields: args.fields,
          search_for_related_items: args.search_for_related_items,
          exact_match: args.exact_match,
          include_fields: args.include_fields,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_item_search_by_field",
    {
      description:
        "Performs a search using a specific field from an item type. Results can be distinct values or item IDs.",
      inputSchema: z.object({
        term: z.string(),
        entity_type: z.enum([
          "deal",
          "lead",
          "person",
          "organization",
          "product",
          "project",
        ]),
        field: z.string(),
        match: z.enum(["exact", "beginning", "middle"]).optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getItemSearchApi().searchItemByField({
          term: args.term,
          entity_type: args.entity_type,
          field: args.field,
          match: args.match,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}
