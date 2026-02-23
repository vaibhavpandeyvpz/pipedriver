import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getOrganizationsApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addOrganizationRequestSchema,
  updateOrganizationRequestSchema,
  addDealFollowerRequestSchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

export function registerOrganizationsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_organizations_add",
    {
      description: "Add a new organization.",
      inputSchema: z.object({
        AddOrganizationRequest: addOrganizationRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().addOrganization({
          AddOrganizationRequest: args.AddOrganizationRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_delete",
    {
      description:
        "Delete an organization. After 30 days, the organization will be permanently deleted.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getOrganizationsApi().deleteOrganization({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_organizations_get",
    {
      description: "Returns the details of a specific organization.",
      inputSchema: z.object({
        id: z.coerce.number(),
        include_fields: optionalString,
        custom_fields: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().getOrganization({
          id: args.id,
          include_fields: args.include_fields as never,
          custom_fields: args.custom_fields,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_list",
    {
      description:
        "Returns data about all organizations. Supports filters, sort, and pagination.",
      inputSchema: z.object({
        filter_id: optionalNumber,
        ids: optionalString,
        owner_id: optionalNumber,
        updated_since: optionalString,
        updated_until: optionalString,
        sort_by: z.enum(["id", "update_time", "add_time"]).optional(),
        sort_direction: sortAscDesc,
        include_fields: optionalString,
        custom_fields: optionalString,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().getOrganizations({
          ...args,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_update",
    {
      description: "Updates the properties of an organization.",
      inputSchema: z.object({
        id: z.coerce.number(),
        UpdateOrganizationRequest: updateOrganizationRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().updateOrganization({
          id: args.id,
          UpdateOrganizationRequest: args.UpdateOrganizationRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_search",
    {
      description:
        "Searches all organizations by name, address, notes and/or custom fields.",
      inputSchema: z.object({
        term: z.string(),
        fields: z
          .enum(["address", "custom_fields", "notes", "name"])
          .optional(),
        exact_match: z.boolean().optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().searchOrganization({
          term: args.term,
          fields: args.fields,
          exact_match: args.exact_match,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_get_followers",
    {
      description: "Lists users who are following the organization.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().getOrganizationFollowers({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_add_follower",
    {
      description: "Adds a user as a follower to the organization.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddDealFollowerRequest: addDealFollowerRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().addOrganizationFollower({
          id: args.id,
          AddDealFollowerRequest: args.AddDealFollowerRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_delete_follower",
    {
      description: "Deletes a user follower from the organization.",
      inputSchema: z.object({
        id: z.coerce.number(),
        follower_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().deleteOrganizationFollower({
          id: args.id,
          follower_id: args.follower_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_organizations_get_followers_changelog",
    {
      description:
        "Lists changelogs about users who have followed the organization.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getOrganizationsApi().getOrganizationFollowersChangelog({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}
