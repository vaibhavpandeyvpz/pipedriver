import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getProductsApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addProductRequestSchema,
  updateProductRequestSchema,
  addDealFollowerRequestSchema,
  addProductVariationRequestSchema,
  updateProductVariationRequestSchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

export function registerProductsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_products_add",
    {
      description: "Add a new product.",
      inputSchema: z.object({
        AddProductRequest: addProductRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().addProduct({
          AddProductRequest: args.AddProductRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_delete",
    {
      description: "Marks a product as deleted.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getProductsApi().deleteProduct({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_products_get",
    {
      description: "Returns the details of a specific product.",
      inputSchema: z.object({
        id: z.coerce.number(),
      }),
    },
    async (args) => runTool(() => getProductsApi().getProduct({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_products_list",
    {
      description:
        "Returns data about all products. Supports filters, sort, and pagination.",
      inputSchema: z.object({
        filter_id: optionalNumber,
        ids: optionalString,
        owner_id: optionalNumber,
        sort_by: z.enum(["id", "name", "add_time", "update_time"]).optional(),
        sort_direction: sortAscDesc,
        custom_fields: optionalString,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().getProducts({
          ...args,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_update",
    {
      description: "Updates the properties of a product.",
      inputSchema: z.object({
        id: z.coerce.number(),
        UpdateProductRequest: updateProductRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().updateProduct({
          id: args.id,
          UpdateProductRequest: args.UpdateProductRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_search",
    {
      description: "Searches all products by name, code and/or custom fields.",
      inputSchema: z.object({
        term: z.string(),
        fields: z.enum(["custom_fields", "code", "name"]).optional(),
        exact_match: z.boolean().optional(),
        include_fields: z.enum(["product.price"]).optional(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().searchProducts({
          term: args.term,
          fields: args.fields,
          exact_match: args.exact_match,
          include_fields: args.include_fields,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_get_followers",
    {
      description: "Lists users who are following the product.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().getProductFollowers({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_add_follower",
    {
      description: "Adds a user as a follower to the product.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddDealFollowerRequest: addDealFollowerRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().addProductFollower({
          id: args.id,
          AddDealFollowerRequest: args.AddDealFollowerRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_delete_follower",
    {
      description: "Deletes a user follower from the product.",
      inputSchema: z.object({
        id: z.coerce.number(),
        follower_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().deleteProductFollower({
          id: args.id,
          follower_id: args.follower_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_get_followers_changelog",
    {
      description:
        "Lists changelogs about users who have followed the product.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().getProductFollowersChangelog({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_duplicate",
    {
      description: "Duplicates a product.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getProductsApi().duplicateProduct({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_products_get_variations",
    {
      description: "Returns product variations for a product.",
      inputSchema: z.object({
        id: z.coerce.number(),
        cursor: optionalString,
        limit: optionalNumber,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().getProductVariations({
          id: args.id,
          cursor: args.cursor,
          limit: args.limit,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_add_variation",
    {
      description: "Adds a new product variation.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddProductVariationRequest: addProductVariationRequestSchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().addProductVariation({
          id: args.id,
          AddProductVariationRequest: args.AddProductVariationRequest as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_delete_variation",
    {
      description: "Deletes a product variation.",
      inputSchema: z.object({
        id: z.coerce.number(),
        product_variation_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().deleteProductVariation({
          id: args.id,
          product_variation_id: args.product_variation_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_update_variation",
    {
      description: "Updates a product variation.",
      inputSchema: z.object({
        id: z.coerce.number(),
        product_variation_id: z.coerce.number(),
        UpdateProductVariationRequest: updateProductVariationRequestSchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getProductsApi().updateProductVariation({
          id: args.id,
          product_variation_id: args.product_variation_id,
          UpdateProductVariationRequest:
            args.UpdateProductVariationRequest as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_products_get_image",
    {
      description: "Returns the image associated with a product.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getProductsApi().getProductImage({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_products_delete_image",
    {
      description: "Deletes the image associated with a product.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getProductsApi().deleteProductImage({ id: args.id })),
  );
}
