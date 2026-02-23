import {
  Configuration,
  ActivitiesApi,
  ActivityFieldsApi,
  DealFieldsApi,
  DealsApi,
  ItemSearchApi,
  LeadsApi,
  OrganizationFieldsApi,
  OrganizationsApi,
  PersonFieldsApi,
  PersonsApi,
  PipelinesApi,
  ProductFieldsApi,
  ProductsApi,
  StagesApi,
  UsersApi,
} from "pipedrive/v2";

function getApiKey(): string {
  const key = process.env.PIPEDRIVE_API_KEY;
  if (!key) {
    throw new Error(
      "PIPEDRIVE_API_KEY environment variable is required. Get your API token from Pipedrive Settings > API.",
    );
  }
  return key;
}

let config: Configuration | null = null;

export function getConfiguration(): Configuration {
  if (!config) {
    config = new Configuration({ apiKey: getApiKey() });
  }
  return config;
}

export function getActivitiesApi(): ActivitiesApi {
  return new ActivitiesApi(getConfiguration());
}

export function getActivityFieldsApi(): ActivityFieldsApi {
  return new ActivityFieldsApi(getConfiguration());
}

export function getDealFieldsApi(): DealFieldsApi {
  return new DealFieldsApi(getConfiguration());
}

export function getDealsApi(): DealsApi {
  return new DealsApi(getConfiguration());
}

export function getItemSearchApi(): ItemSearchApi {
  return new ItemSearchApi(getConfiguration());
}

export function getLeadsApi(): LeadsApi {
  return new LeadsApi(getConfiguration());
}

export function getOrganizationFieldsApi(): OrganizationFieldsApi {
  return new OrganizationFieldsApi(getConfiguration());
}

export function getOrganizationsApi(): OrganizationsApi {
  return new OrganizationsApi(getConfiguration());
}

export function getPersonFieldsApi(): PersonFieldsApi {
  return new PersonFieldsApi(getConfiguration());
}

export function getPersonsApi(): PersonsApi {
  return new PersonsApi(getConfiguration());
}

export function getPipelinesApi(): PipelinesApi {
  return new PipelinesApi(getConfiguration());
}

export function getProductFieldsApi(): ProductFieldsApi {
  return new ProductFieldsApi(getConfiguration());
}

export function getProductsApi(): ProductsApi {
  return new ProductsApi(getConfiguration());
}

export function getStagesApi(): StagesApi {
  return new StagesApi(getConfiguration());
}

export function getUsersApi(): UsersApi {
  return new UsersApi(getConfiguration());
}
