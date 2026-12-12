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
  if (VAYRO_CAPABILITIES.length !== 0) {
    throw new Error("VAYRO_CAPABILITIES_NOT_ALLOWED");
  }
  return true;
}
