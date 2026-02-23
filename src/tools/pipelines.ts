import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getPipelinesApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addPipelineRequestSchema,
  updatePipelineRequestSchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

export function registerPipelinesTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_pipelines_add",
    {
      description: "Add a new pipeline.",
      inputSchema: z.object({
        AddPipelineRequest: addPipelineRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getPipelinesApi().addPipeline({
          AddPipelineRequest: args.AddPipelineRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_pipelines_delete",
    {
      description: "Marks a pipeline as deleted.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getPipelinesApi().deletePipeline({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_pipelines_get",
    {
      description: "Returns data about a specific pipeline.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getPipelinesApi().getPipeline({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_pipelines_list",
    {
      description: "Returns data about all pipelines.",
      inputSchema: z.object({
        sort_by: z.enum(["id", "update_time", "add_time"]).optional(),
        sort_direction: sortAscDesc,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getPipelinesApi().getPipelines({
          sort_by: args.sort_by,
          sort_direction: args.sort_direction,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_pipelines_update",
    {
      description: "Updates the properties of a pipeline.",
      inputSchema: z.object({
        id: z.coerce.number(),
        UpdatePipelineRequest: updatePipelineRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getPipelinesApi().updatePipeline({
          id: args.id,
          UpdatePipelineRequest: args.UpdatePipelineRequest,
        }),
      ),
  );
}
