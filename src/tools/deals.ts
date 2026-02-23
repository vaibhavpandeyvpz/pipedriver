import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getDealsApi } from "../client.js";
import { runTool } from "./helpers.js";
import {
  addDealRequestSchema,
  updateDealRequestSchema,
  addDealFollowerRequestSchema,
  addDealProductRequestSchema,
  updateDealProductRequestSchema,
  createManyDealProductRequestSchema,
  addAdditionalDiscountRequestBodySchema,
  updateAdditionalDiscountRequestBodySchema,
  addInstallmentRequestBodySchema,
  updateInstallmentRequestBodySchema,
} from "../schemas/requests.js";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const dealStatus = z.enum(["open", "won", "lost", "deleted"]).optional();
const sortAscDesc = z.enum(["asc", "desc"]).optional();

const commonListParams = {
  filter_id: optionalNumber,
  ids: optionalString,
  owner_id: optionalNumber,
  person_id: optionalNumber,
  org_id: optionalNumber,
  pipeline_id: optionalNumber,
  stage_id: optionalNumber,
  status: dealStatus,
  updated_since: optionalString,
  updated_until: optionalString,
  sort_by: z.enum(["id", "update_time", "add_time"]).optional(),
  sort_direction: sortAscDesc,
  include_fields: optionalString,
  custom_fields: optionalString,
  limit: optionalNumber,
  cursor: optionalString,
};

export function registerDealsTools(server: McpServer): void {
  server.registerTool(
    "pipedrive_deals_add",
    {
      description: "Add a new deal.",
      inputSchema: z.object({
        AddDealRequest: addDealRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().addDeal({ AddDealRequest: args.AddDealRequest }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_delete",
    {
      description:
        "Delete a deal. After 30 days, the deal will be permanently deleted.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) => runTool(() => getDealsApi().deleteDeal({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_deals_get",
    {
      description: "Returns the details of a specific deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        include_fields: optionalString,
        custom_fields: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDeal({
          id: args.id,
          include_fields: args.include_fields as never,
          custom_fields: args.custom_fields,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_list",
    {
      description:
        "Returns data about all not archived deals. Supports filters, sort, and pagination.",
      inputSchema: z.object(commonListParams),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDeals({
          ...args,
          status: args.status as never,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_list_archived",
    {
      description: "Returns data about all archived deals.",
      inputSchema: z.object(commonListParams),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getArchivedDeals({
          ...args,
          status: args.status as never,
          include_fields: args.include_fields as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_update",
    {
      description: "Updates the properties of a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        UpdateDealRequest: updateDealRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().updateDeal({
          id: args.id,
          UpdateDealRequest: args.UpdateDealRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_search",
    {
      description: "Searches all deals by title, notes and/or custom fields.",
      inputSchema: z.object({
        term: z.string(),
        fields: z.enum(["custom_fields", "notes", "title"]).optional(),
        exact_match: z.boolean().optional(),
        person_id: optionalNumber,
        organization_id: optionalNumber,
        include_fields: optionalString,
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().searchDeals({
          term: args.term,
          fields: args.fields,
          exact_match: args.exact_match,
          person_id: args.person_id,
          organization_id: args.organization_id,
          include_fields: args.include_fields as never,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_get_products",
    {
      description: "Lists products attached to a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        cursor: optionalString,
        limit: optionalNumber,
        sort_by: z
          .enum(["id", "add_time", "update_time", "order_nr"])
          .optional(),
        sort_direction: sortAscDesc,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDealProducts({
          id: args.id,
          cursor: args.cursor,
          limit: args.limit,
          sort_by: args.sort_by,
          sort_direction: args.sort_direction,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_add_product",
    {
      description: "Adds a product to a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddDealProductRequest: addDealProductRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().addDealProduct({
          id: args.id,
          AddDealProductRequest: args.AddDealProductRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_delete_product",
    {
      description: "Deletes a product attachment from a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        product_attachment_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().deleteDealProduct({
          id: args.id,
          product_attachment_id: args.product_attachment_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_get_followers",
    {
      description: "Lists users who are following the deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDealFollowers({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_add_follower",
    {
      description: "Adds a user as a follower to the deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddDealFollowerRequest: addDealFollowerRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().addDealFollower({
          id: args.id,
          AddDealFollowerRequest: args.AddDealFollowerRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_delete_follower",
    {
      description: "Deletes a user follower from the deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        follower_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().deleteDealFollower({
          id: args.id,
          follower_id: args.follower_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_convert_to_lead",
    {
      description:
        "Initiates conversion of a deal to a lead. Returns conversion job ID; use get_deal_conversion_status to check result.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getDealsApi().convertDealToLead({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_deals_get_conversion_status",
    {
      description: "Returns the status of a deal-to-lead conversion.",
      inputSchema: z.object({
        id: z.coerce.number(),
        conversion_id: z.string(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDealConversionStatus({
          id: args.id,
          conversion_id: args.conversion_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_get_followers_changelog",
    {
      description: "Lists changelogs about users who have followed the deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        limit: optionalNumber,
        cursor: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDealFollowersChangelog({
          id: args.id,
          limit: args.limit,
          cursor: args.cursor,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_add_many_products",
    {
      description:
        "Adds multiple products to a deal in a single request. Maximum 100 products per request.",
      inputSchema: z.object({
        id: z.coerce.number(),
        CreateManyDealProductRequest: createManyDealProductRequestSchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().addManyDealProducts({
          id: args.id,
          CreateManyDealProductRequest: args.CreateManyDealProductRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_delete_many_products",
    {
      description:
        "Deletes multiple products from a deal. If no ids provided, up to 100 products are removed.",
      inputSchema: z.object({
        id: z.coerce.number(),
        ids: optionalString,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().deleteManyDealProducts({
          id: args.id,
          ids: args.ids,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_update_product",
    {
      description: "Updates the details of a product attached to a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        product_attachment_id: z.coerce.number(),
        UpdateDealProductRequest: updateDealProductRequestSchema.optional(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().updateDealProduct({
          id: args.id,
          product_attachment_id: args.product_attachment_id,
          UpdateDealProductRequest: args.UpdateDealProductRequest,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_get_deals_products",
    {
      description:
        "Returns data about products attached to several deals. Pass deal_ids array (max 100).",
      inputSchema: z.object({
        deal_ids: z.array(z.coerce.number()),
        cursor: optionalString,
        limit: optionalNumber,
        sort_by: z
          .enum(["id", "deal_id", "add_time", "update_time", "order_nr"])
          .optional(),
        sort_direction: sortAscDesc,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getDealsProducts({
          deal_ids: args.deal_ids,
          cursor: args.cursor,
          limit: args.limit,
          sort_by: args.sort_by,
          sort_direction: args.sort_direction,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_get_additional_discounts",
    {
      description: "Lists discounts attached to a deal.",
      inputSchema: z.object({ id: z.coerce.number() }),
    },
    async (args) =>
      runTool(() => getDealsApi().getAdditionalDiscounts({ id: args.id })),
  );

  server.registerTool(
    "pipedrive_deals_post_additional_discount",
    {
      description:
        "Adds a discount to a deal (affects value if deal has one-time products).",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddAdditionalDiscountRequestBody:
          addAdditionalDiscountRequestBodySchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().postAdditionalDiscount({
          id: args.id,
          AddAdditionalDiscountRequestBody:
            args.AddAdditionalDiscountRequestBody as never,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_delete_additional_discount",
    {
      description: "Removes a discount from a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        discount_id: z.string(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().deleteAdditionalDiscount({
          id: args.id,
          discount_id: args.discount_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_update_additional_discount",
    {
      description: "Edits a discount added to a deal.",
      inputSchema: z.object({
        id: z.coerce.number(),
        discount_id: z.string(),
        UpdateAdditionalDiscountRequestBody:
          updateAdditionalDiscountRequestBodySchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().updateAdditionalDiscount({
          id: args.id,
          discount_id: args.discount_id,
          UpdateAdditionalDiscountRequestBody:
            args.UpdateAdditionalDiscountRequestBody,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_get_installments",
    {
      description:
        "Lists installments attached to a list of deals. Growth and above plans.",
      inputSchema: z.object({
        deal_ids: z.array(z.coerce.number()),
        cursor: optionalString,
        limit: optionalNumber,
        sort_by: z.enum(["id", "billing_date", "deal_id"]).optional(),
        sort_direction: sortAscDesc,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().getInstallments({
          deal_ids: args.deal_ids,
          cursor: args.cursor,
          limit: args.limit,
          sort_by: args.sort_by,
          sort_direction: args.sort_direction,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_post_installment",
    {
      description:
        "Adds an installment to a deal. Deal must have at least one one-time product. Growth+.",
      inputSchema: z.object({
        id: z.coerce.number(),
        AddInstallmentRequestBody: addInstallmentRequestBodySchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().postInstallment({
          id: args.id,
          AddInstallmentRequestBody: args.AddInstallmentRequestBody,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_delete_installment",
    {
      description:
        "Removes an installment from a deal. Growth and above plans.",
      inputSchema: z.object({
        id: z.coerce.number(),
        installment_id: z.coerce.number(),
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().deleteInstallment({
          id: args.id,
          installment_id: args.installment_id,
        }),
      ),
  );

  server.registerTool(
    "pipedrive_deals_update_installment",
    {
      description:
        "Edits an installment added to a deal. Growth and above plans.",
      inputSchema: z.object({
        id: z.coerce.number(),
        installment_id: z.coerce.number(),
        UpdateInstallmentRequestBody: updateInstallmentRequestBodySchema,
      }),
    },
    async (args) =>
      runTool(() =>
        getDealsApi().updateInstallment({
          id: args.id,
          installment_id: args.installment_id,
          UpdateInstallmentRequestBody: args.UpdateInstallmentRequestBody,
        }),
      ),
  );
}
