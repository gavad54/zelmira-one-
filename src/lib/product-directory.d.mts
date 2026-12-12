export interface VayroProduct {
  name: "VAYRO";
  fa: string;
  detail: string;
  tag: string;
  status: string;
  statusClass: "planned";
}

export interface IndependentProduct {
  name: string;
  detail: string;
  status: string;
  statusClass: string;
}

export interface VayroCapability {
  name: "DANA";
  fa: string;
  detail: string;
  href: string;
  status: string;
}

export const VAYRO_PRODUCTS: readonly VayroProduct[];
export const INDEPENDENT_PRODUCTS: readonly IndependentProduct[];
export const VAYRO_CAPABILITIES: readonly VayroCapability[];
export const ALL_PRODUCTS: readonly VayroProduct[];
