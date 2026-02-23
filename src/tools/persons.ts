import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getPersonsApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addPersonRequestSchema,
  updatePersonRequestSchema,
  addDealFollowerRequestSchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

export function registerPersonsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_persons_add",
    {
      description: "Add a new person.",
      inputSchema: z.object({
        AddPersonRequest: addPersonRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().addPerson({ AddPersonRequest: args.AddPersonRequest }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_delete",
    {
      description:
        "Delete a person. After 30 days, the person will be permanently deleted.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getPersonsApi().deletePerson({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_persons_get",
    {
      description: "Returns the details of a specific person.",
      inputSchema: z.object({
        id: z.coerce.number(),
        include_fields: optionalString,
        custom_fields: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().getPerson({
          id: args.id,
          include_fields: args.include_fields as never,
          custom_fields: args.custom_fields,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_list",
    {
      description:
        "Returns data about all persons. Supports filters, sort, and pagination.",
      inputSchema: z.object({
        filter_id: optionalNumber,
        ids: optionalString,
        owner_id: optionalNumber,
        org_id: optionalNumber,
        deal_id: optionalNumber,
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
        getPersonsApi().getPersons({
          ...args,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_update",
    {
      description: "Updates the properties of a person.",
      inputSchema: z.object({
        id: z.coerce.number(),
        UpdatePersonRequest: updatePersonRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().updatePerson({
          id: args.id,
          UpdatePersonRequest: args.UpdatePersonRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_search",
    {
      description:
        "Searches all persons by name, email, phone, notes and/or custom fields.",
      inputSchema: z.object({
        term: z.string(),
        fields: z
          .enum(["custom_fields", "email", "notes", "phone", "name"])
          .optional(),
        exact_match: z.boolean().optional(),
        organization_id: optionalNumber,
        include_fields: z.enum(["person.picture"]).optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().searchPersons({
          term: args.term,
          fields: args.fields,
          exact_match: args.exact_match,
          organization_id: args.organization_id,
          include_fields: args.include_fields,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_get_picture",
    {
      description: "Returns the picture associated with a person.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getPersonsApi().getPersonPicture({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_persons_get_followers",
    {
      description: "Lists users who are following the person.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().getPersonFollowers({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_add_follower",
    {
      description: "Adds a user as a follower to the person.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddDealFollowerRequest: addDealFollowerRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().addPersonFollower({
          id: args.id,
          AddDealFollowerRequest: args.AddDealFollowerRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_delete_follower",
    {
      description: "Deletes a user follower from the person.",
      inputSchema: z.object({
        id: z.coerce.number(),
        follower_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().deletePersonFollower({
          id: args.id,
          follower_id: args.follower_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_persons_get_followers_changelog",
    {
      description: "Lists changelogs about users who have followed the person.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getPersonsApi().getPersonFollowersChangelog({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );
}
