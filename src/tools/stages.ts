import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getStagesApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addStageRequestSchema,
  updateStageRequestSchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

export function registerStagesTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_stages_add",
    {
      description: "Add a new stage. Returns the ID upon success.",
      inputSchema: z.object({
        AddStageRequest: addStageRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getStagesApi().addStage({ AddStageRequest: args.AddStageRequest }),
      ),
  );

  server.registerTool(
    "pipedrive_stages_delete",
    {
      description: "Marks a stage as deleted.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) => runTool(() => getStagesApi().deleteStage({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_stages_get",
    {
      description: "Returns data about a specific stage.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) => runTool(() => getStagesApi().getStage({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_stages_list",
    {
      description:
        "Returns data about all stages. Optionally filter by pipeline_id.",
      inputSchema: z.object({
        pipeline_id: optionalNumber,
        sort_by: z
          .enum(["id", "update_time", "add_time", "order_nr"])
          .optional(),
        sort_direction: sortAscDesc,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getStagesApi().getStages({
          pipeline_id: args.pipeline_id,
          sort_by: args.sort_by,
          sort_direction: args.sort_direction,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_stages_update",
    {
      description: "Updates the properties of a stage.",
      inputSchema: z.object({
        id: z.coerce.number(),
        UpdateStageRequest: updateStageRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getStagesApi().updateStage({
          id: args.id,
          UpdateStageRequest: args.UpdateStageRequest,
        }),
      ),
  );
}
