export type ProductCatalogEntry = Readonly<{
  key: "VAYRO";
  name: "VAYRO";
  description: string;
}>;

export const PRODUCT_CATALOG: readonly ProductCatalogEntry[];

export type VayroCapability = Readonly<{
  key: "DANA";
  name: "DANA";
  description: string;
}>;

export const VAYRO_CAPABILITIES: readonly VayroCapability[];

export type ProductConfigurationResult =
  | { valid: true }
  | { valid: false; error: string };

export function validateProductConfiguration(input: {
  status: string;
  baseUrl?: string | null;
}): ProductConfigurationResult;
