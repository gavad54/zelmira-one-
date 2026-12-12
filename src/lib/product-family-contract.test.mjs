import test from "node:test";
import assert from "node:assert/strict";
import { ALL_PRODUCTS, INDEPENDENT_PRODUCTS, VAYRO_CAPABILITIES, VAYRO_PRODUCTS } from "./product-directory.mjs";
import { assertProductFamilyContract } from "./product-family-contract.mjs";

test("VAYRO is the only independently operated product and DANA is internal", () => {
  assert.equal(assertProductFamilyContract({ VAYRO_PRODUCTS, INDEPENDENT_PRODUCTS, VAYRO_CAPABILITIES }), true);
  assert.deepEqual(ALL_PRODUCTS.map(({ name }) => name), ["VAYRO"]);
  assert.deepEqual(VAYRO_CAPABILITIES.map(({ name }) => name), ["DANA"]);
  assert.equal(ALL_PRODUCTS.some(({ name }) => name === "DANA"), false);
});

test("the product boundary rejects extra products and product-family leftovers", () => {
  assert.throws(() => assertProductFamilyContract({
    VAYRO_PRODUCTS: [...VAYRO_PRODUCTS, { name: "ARIA" }],
    INDEPENDENT_PRODUCTS,
    VAYRO_CAPABILITIES
  }), /VAYRO_ONLY_PRODUCT_REQUIRED/);
  assert.throws(() => assertProductFamilyContract({
    VAYRO_PRODUCTS,
    INDEPENDENT_PRODUCTS: [{ name: "LEADORA" }],
    VAYRO_CAPABILITIES
  }), /INDEPENDENT_PRODUCTS_NOT_ALLOWED/);
});

test("DANA must remain exactly one internal capability, not a product", () => {
  assert.throws(() => assertProductFamilyContract({
    VAYRO_PRODUCTS,
    INDEPENDENT_PRODUCTS,
    VAYRO_CAPABILITIES: []
  }), /DANA_INTERNAL_CAPABILITY_REQUIRED/);
  assert.throws(() => assertProductFamilyContract({
    VAYRO_PRODUCTS,
    INDEPENDENT_PRODUCTS,
    VAYRO_CAPABILITIES: [...VAYRO_CAPABILITIES, VAYRO_CAPABILITIES[0]]
  }), /DANA_INTERNAL_CAPABILITY_REQUIRED/);
});
