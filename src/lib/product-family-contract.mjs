export function assertProductFamilyContract({
  VAYRO_PRODUCTS = [],
  INDEPENDENT_PRODUCTS = [],
  VAYRO_CAPABILITIES = []
} = {}) {
  const productNames = VAYRO_PRODUCTS.map(product => product?.name);
  if (productNames.length !== 1 || productNames[0] !== "VAYRO") {
    throw new Error("VAYRO_ONLY_PRODUCT_REQUIRED");
  }
  if (INDEPENDENT_PRODUCTS.length !== 0) {
    throw new Error("INDEPENDENT_PRODUCTS_NOT_ALLOWED");
  }
  const capabilityNames = VAYRO_CAPABILITIES.map(capability => capability?.name);
  if (capabilityNames.length !== 1 || capabilityNames[0] !== "DANA") {
    throw new Error("DANA_INTERNAL_CAPABILITY_REQUIRED");
  }
  if (productNames.includes("DANA")) {
    throw new Error("DANA_MUST_NOT_BE_PRODUCT");
  }
  return true;
}
