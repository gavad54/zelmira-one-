// The repository now operates one independent product: VAYRO.
// Historical product records remain in the database for audit/entitlement
// preservation, but are no longer part of the active owner-facing catalog.
export const PRODUCT_CATALOG = Object.freeze([
  {
    key: "VAYRO",
    name: "VAYRO",
    description: "پلتفرم مستقل وایرو؛ مالکیت، زیرساخت، داده و چرخه انتشار مستقل"
  }
]);

// DANA is an internal VAYRO AI/orchestration capability, never a separate
// product, tenant, database, license family, or deployment.
export const VAYRO_CAPABILITIES = Object.freeze([
  { key: "DANA", name: "DANA", description: "مرکز فرماندهی هوش مصنوعی داخلی وایرو" }
]);

const PRODUCT_STATUSES = new Set(["PLANNED", "ACTIVE", "MAINTENANCE", "RETIRED"]);

export function validateProductConfiguration({ status, baseUrl }) {
  if (!PRODUCT_STATUSES.has(status)) return { valid: false, error: "invalid_status" };

  if (baseUrl !== null && baseUrl !== undefined && baseUrl !== "") {
    if (typeof baseUrl !== "string") return { valid: false, error: "invalid_url" };
    try {
      const url = new URL(baseUrl);
      if (url.protocol !== "https:" || !url.hostname || url.username || url.password) {
        return { valid: false, error: "https_url_required" };
      }
    } catch {
      return { valid: false, error: "invalid_url" };
    }
  }

  if (status === "ACTIVE" && !baseUrl) {
    return { valid: false, error: "active_product_requires_url" };
  }

  return { valid: true };
}
