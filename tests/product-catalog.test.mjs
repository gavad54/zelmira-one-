import test from "node:test";
import assert from "node:assert/strict";
import {
  PRODUCT_CATALOG,
  VAYRO_CAPABILITIES,
  validateProductConfiguration
} from "../src/lib/product-catalog.mjs";

test("the active VAYRO platform catalog contains only VAYRO", () => {
  assert.deepEqual(PRODUCT_CATALOG.map(product => product.key), ["VAYRO"]);
  assert.equal(PRODUCT_CATALOG.length, 1);
  assert.equal(PRODUCT_CATALOG[0].name, "VAYRO");
  assert.match(PRODUCT_CATALOG[0].description, /پلتفرم مستقل/);
});

test("DANA remains an internal VAYRO capability, not a separately licensed product", () => {
  assert.deepEqual(VAYRO_CAPABILITIES.map(capability => capability.key), ["DANA"]);
});

test("a product cannot be marked active without a secure HTTPS destination", () => {
  assert.deepEqual(
    validateProductConfiguration({ status: "ACTIVE", baseUrl: null }),
    { valid: false, error: "active_product_requires_url" }
  );
  assert.deepEqual(
    validateProductConfiguration({ status: "ACTIVE", baseUrl: "http://example.com" }),
    { valid: false, error: "https_url_required" }
  );
});

test("product destinations reject embedded credentials and accept HTTPS URLs", () => {
  assert.equal(validateProductConfiguration({ status: "PLANNED", baseUrl: "https://user:pass@example.com" }).valid, false);
  assert.deepEqual(
    validateProductConfiguration({ status: "ACTIVE", baseUrl: "https://product.example.com" }),
    { valid: true }
  );
});

test("planned products may remain unconfigured and unknown states are rejected", () => {
  assert.deepEqual(validateProductConfiguration({ status: "PLANNED", baseUrl: null }), { valid: true });
  assert.deepEqual(validateProductConfiguration({ status: "UNKNOWN", baseUrl: null }), { valid: false, error: "invalid_status" });
});
