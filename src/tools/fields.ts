import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
  getDealFieldsApi,
  getOrganizationFieldsApi,
  getPersonFieldsApi,
  getProductFieldsApi,
} from "../client.js";
import { runTool } from "./helpers.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const includeFields = z.string().optional();

export function registerDealFieldsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_deal_fields_get",
    {
      description: "Returns metadata about a specific deal field.",
      inputSchema: z.object({
        field_code: z.string(),
        include_fields: includeFields,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealFieldsApi().getDealField({
          field_code: args.field_code,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deal_fields_list",
    {
      description: "Returns metadata about all deal fields in the company.",
      inputSchema: z.object({
        include_fields: includeFields,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealFieldsApi().getDealFields({
          include_fields: args.include_fields as never,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}

export function registerPersonFieldsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_person_fields_get",
    {
      description: "Returns metadata about a specific person field.",
      inputSchema: z.object({
        field_code: z.string(),
        include_fields: includeFields,
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonFieldsApi().getPersonField({
          field_code: args.field_code,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_person_fields_list",
    {
      description: "Returns metadata about all person fields in the company.",
      inputSchema: z.object({
        include_fields: includeFields,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonFieldsApi().getPersonFields({
          include_fields: args.include_fields as never,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}

export function registerOrganizationFieldsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_organization_fields_get",
    {
      description: "Returns metadata about a specific organization field.",
      inputSchema: z.object({
        field_code: z.string(),
        include_fields: includeFields,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationFieldsApi().getOrganizationField({
          field_code: args.field_code,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organization_fields_list",
    {
      description:
        "Returns metadata about all organization fields in the company.",
      inputSchema: z.object({
        include_fields: includeFields,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationFieldsApi().getOrganizationFields({
          include_fields: args.include_fields as never,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}

export function registerProductFieldsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_product_fields_get",
    {
      description: "Returns metadata about a specific product field.",
      inputSchema: z.object({
        field_code: z.string(),
        include_fields: includeFields,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductFieldsApi().getProductField({
          field_code: args.field_code,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_product_fields_list",
    {
      description: "Returns metadata about all product fields in the company.",
      inputSchema: z.object({
        include_fields: includeFields,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductFieldsApi().getProductFields({
          include_fields: args.include_fields as never,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}
