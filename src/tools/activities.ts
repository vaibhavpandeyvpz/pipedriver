import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getActivitiesApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addActivityRequestSchema,
  updateActivityRequestSchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const optionalBool = z.boolean().optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

export function registerActivitiesTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_activities_add",
    {
      description: "Add a new activity.",
      inputSchema: z.object({
        AddActivityRequest: addActivityRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getActivitiesApi().addActivity({
          AddActivityRequest: args.AddActivityRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_activities_delete",
    {
      description:
        "Delete an activity. After 30 days, the activity will be permanently deleted.",
      inputSchema: z.object({
        id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() => getActivitiesApi().deleteActivity({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_activities_list",
    {
      description:
        "Returns data about all activities. Supports filtering by filter_id, owner_id, deal_id, lead_id, person_id, org_id, done; sort and pagination.",
      inputSchema: z.object({
        filter_id: optionalNumber,
        ids: optionalString,
        owner_id: optionalNumber,
        deal_id: optionalNumber,
        lead_id: optionalString,
        person_id: optionalNumber,
        org_id: optionalNumber,
        done: optionalBool,
        updated_since: optionalString,
        updated_until: optionalString,
        sort_by: z
          .enum(["id", "update_time", "add_time", "due_date"])
          .optional(),
        sort_direction: sortAscDesc,
        include_fields: z.enum(["attendees"]).optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getActivitiesApi().getActivities({
          filter_id: args.filter_id,
          ids: args.ids,
          owner_id: args.owner_id,
          deal_id: args.deal_id,
          lead_id: args.lead_id,
          person_id: args.person_id,
          org_id: args.org_id,
          done: args.done,
          updated_since: args.updated_since,
          updated_until: args.updated_until,
          sort_by: args.sort_by,
          sort_direction: args.sort_direction,
          include_fields: args.include_fields,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_activities_get",
    {
      description: "Returns the details of a specific activity.",
      inputSchema: z.object({
        id: z.coerce.number(),
        include_fields: z.enum(["attendees"]).optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getActivitiesApi().getActivity({
          id: args.id,
          include_fields: args.include_fields,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_activities_update",
    {
      description: "Updates the properties of an activity.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddActivityRequest: updateActivityRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getActivitiesApi().updateActivity({
          id: args.id,
          AddActivityRequest: args.AddActivityRequest,
        }),
      ),
  );
}
