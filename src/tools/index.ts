import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerActivitiesTools } from "./activities.js";
import { registerActivityFieldsTools } from "./activity-fields.js";
import {
  registerDealFieldsTools,
  registerOrganizationFieldsTools,
  registerPersonFieldsTools,
  registerProductFieldsTools,
} from "./fields.js";
import { registerDealsTools } from "./deals.js";
import { registerItemSearchTools } from "./item-search.js";
import { registerLeadsTools } from "./leads.js";
import { registerOrganizationsTools } from "./organizations.js";
import { registerPersonsTools } from "./persons.js";
import { registerPipelinesTools } from "./pipelines.js";
import { registerProductsTools } from "./products.js";
import { registerStagesTools } from "./stages.js";
import { registerUsersTools } from "./users.js";

export function registerAllTools(server: McpServer): void {
  registerActivitiesTools(server);
  registerActivityFieldsTools(server);
  registerDealsTools(server);
  registerDealFieldsTools(server);
  registerItemSearchTools(server);
  registerLeadsTools(server);
  registerOrganizationsTools(server);
  registerOrganizationFieldsTools(server);
  registerPersonsTools(server);
  registerPersonFieldsTools(server);
  registerPipelinesTools(server);
  registerProductsTools(server);
  registerProductFieldsTools(server);
  registerStagesTools(server);
  registerUsersTools(server);
}
