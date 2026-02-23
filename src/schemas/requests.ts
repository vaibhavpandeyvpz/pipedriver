/**
 * Zod schemas for Pipedrive v2 API request bodies.
 * Shapes match the TypeScript interfaces in pipedrive/v2 models.
 */
import { z } from "zod";

const optionalNumber = z.coerce.number().optional();
const optionalString = z.string().optional();
const optionalBool = z.boolean().optional();

/** Custom fields: key = 40-char hash, value = string | number | boolean | null */
export const customFieldsSchema = z
  .record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()]))
  .optional();

// --- Deal ---
export const addDealRequestSchema = z.object({
  title: z.string(),
  owner_id: optionalNumber,
  person_id: optionalNumber,
  org_id: optionalNumber,
  pipeline_id: optionalNumber,
  stage_id: optionalNumber,
  value: optionalNumber,
  currency: optionalString,
  is_deleted: optionalBool,
  is_archived: optionalBool,
  archive_time: optionalString,
  status: optionalString,
  probability: z.number().nullable().optional(),
  lost_reason: z.string().nullable().optional(),
  visible_to: optionalNumber,
  close_time: z.string().nullable().optional(),
  won_time: optionalString,
  lost_time: optionalString,
  expected_close_date: optionalString,
  label_ids: z.array(z.number()).optional(),
  custom_fields: customFieldsSchema,
});

export const updateDealRequestSchema = addDealRequestSchema.partial();

// --- Activity ---
export const addActivityRequestSchema = z.object({
  subject: optionalString,
  type: optionalString,
  owner_id: optionalNumber,
  deal_id: optionalNumber,
  lead_id: optionalString,
  person_id: optionalNumber,
  org_id: optionalNumber,
  project_id: optionalNumber,
  due_date: optionalString,
  due_time: optionalString,
  duration: optionalString,
  busy: optionalBool,
  done: optionalBool,
  location: z
    .object({
      address: optionalString,
      address_subpremise: optionalString,
      street_number: optionalString,
      route: optionalString,
      sublocality: optionalString,
      locality: optionalString,
      admin_area_level_1: optionalString,
      admin_area_level_2: optionalString,
      country: optionalString,
      postal_code: optionalString,
    })
    .passthrough()
    .optional(),
  participants: z.array(z.record(z.string(), z.unknown())).optional(),
  attendees: z.array(z.record(z.string(), z.unknown())).optional(),
  public_description: optionalString,
  priority: optionalNumber,
  note: optionalString,
});

export const updateActivityRequestSchema = addActivityRequestSchema.partial();

// --- Person ---
const marketingStatusSchema = z
  .enum(["no_consent", "unsubscribed", "subscribed", "archived"])
  .optional();
const emailSchema = z.object({
  value: z.string(),
  primary: z.boolean().optional(),
  label: z.string().optional(),
});
const phoneSchema = z.object({
  value: z.string(),
  primary: z.boolean().optional(),
  label: z.string().optional(),
});

export const addPersonRequestSchema = z.object({
  name: optionalString,
  owner_id: optionalNumber,
  org_id: optionalNumber,
  add_time: optionalString,
  update_time: optionalString,
  emails: z.array(emailSchema).optional(),
  phones: z.array(phoneSchema).optional(),
  visible_to: optionalNumber,
  label_ids: z.array(z.number()).optional(),
  marketing_status: marketingStatusSchema,
});

export const updatePersonRequestSchema = addPersonRequestSchema.partial();

// --- Organization ---
const addressSchema = z
  .object({
    street_number: optionalString,
    route: optionalString,
    locality: optionalString,
    sublocality: optionalString,
    administrative_area_level_1: optionalString,
    country: optionalString,
    postal_code: optionalString,
  })
  .passthrough()
  .optional();

export const addOrganizationRequestSchema = z.object({
  name: optionalString,
  owner_id: optionalNumber,
  add_time: optionalString,
  update_time: optionalString,
  visible_to: optionalNumber,
  label_ids: z.array(z.number()).optional(),
  address: addressSchema,
  custom_fields: customFieldsSchema,
});

export const updateOrganizationRequestSchema =
  addOrganizationRequestSchema.partial();

// --- Follower (deal/person/org/product) ---
export const addDealFollowerRequestSchema = z.object({
  user_id: z.number(),
});

// --- Pipeline ---
export const addPipelineRequestSchema = z.object({
  name: z.string(),
  is_deal_probability_enabled: optionalBool,
});

export const updatePipelineRequestSchema = z.object({
  name: optionalString,
  is_deal_probability_enabled: optionalBool,
});

// --- Stage ---
export const addStageRequestSchema = z.object({
  name: z.string(),
  pipeline_id: z.number(),
  deal_probability: optionalNumber,
  is_deal_rot_enabled: optionalBool,
  days_to_rotten: optionalNumber,
});

export const updateStageRequestSchema = z.object({
  name: optionalString,
  pipeline_id: optionalNumber,
  deal_probability: optionalNumber,
  is_deal_rot_enabled: optionalBool,
  days_to_rotten: optionalNumber,
});

// --- Deal product ---
export const addDealProductRequestSchema = z.object({
  product_id: z.number(),
  item_price: z.number(),
  quantity: z.number(),
  tax: optionalNumber,
  comments: optionalString,
  discount: optionalNumber,
  is_enabled: optionalBool,
  tax_method: z.enum(["exclusive", "inclusive", "none"]).optional(),
  discount_type: z.enum(["percentage", "amount"]).optional(),
  product_variation_id: z.number().nullable().optional(),
});

export const updateDealProductRequestSchema =
  addDealProductRequestSchema.partial();

// --- Product ---
const priceItemSchema = z.object({
  currency: z.string(),
  price: z.number(),
  cost: z.number().optional(),
  direct_cost: z.number().optional(),
});

export const addProductRequestSchema = z.object({
  name: z.string(),
  code: optionalString,
  description: optionalString,
  unit: optionalString,
  tax: optionalNumber,
  category: optionalNumber,
  owner_id: optionalNumber,
  is_linkable: optionalBool,
  visible_to: z
    .union([z.literal(1), z.literal(3), z.literal(5), z.literal(7)])
    .optional(),
  prices: z.array(priceItemSchema).optional(),
});

export const updateProductRequestSchema = addProductRequestSchema.partial();

// --- Lead conversion ---
export const convertLeadToDealRequestSchema = z
  .object({
    deal_id: optionalNumber,
    person_id: optionalNumber,
    org_id: optionalNumber,
    title: optionalString,
    value: optionalNumber,
    currency: optionalString,
    pipeline_id: optionalNumber,
    stage_id: optionalNumber,
  })
  .passthrough();

// --- Discount / Installment (deal) - allow passthrough for full API compatibility ---
export const addAdditionalDiscountRequestBodySchema = z
  .object({
    discount: z.number().optional(),
    discount_type: z.enum(["percentage", "amount"]).optional(),
    description: optionalString,
  })
  .passthrough()
  .optional();

export const updateAdditionalDiscountRequestBodySchema =
  addAdditionalDiscountRequestBodySchema;

export const addInstallmentRequestBodySchema = z
  .object({
    description: z.string(),
    amount: z.number(),
    billing_date: z.string(),
  })
  .passthrough();

export const updateInstallmentRequestBodySchema =
  addInstallmentRequestBodySchema;

// --- Create many deal products ---
export const createManyDealProductRequestSchema = z
  .object({
    data: z.array(addDealProductRequestSchema),
  })
  .optional();

// --- Product variation ---
export const addProductVariationRequestSchema = z
  .object({
    name: optionalString,
    product_id: optionalNumber,
    prices: z.array(priceItemSchema).optional(),
  })
  .passthrough()
  .optional();

export const updateProductVariationRequestSchema = z
  .record(z.string(), z.unknown())
  .optional();
