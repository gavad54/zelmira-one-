import test from "node:test";
import assert from "node:assert/strict";
import { ALL_PRODUCTS, INDEPENDENT_PRODUCTS, VAYRO_CAPABILITIES, VAYRO_PRODUCTS } from "./product-directory.mjs";
import { assertProductFamilyContract } from "./product-family-contract.mjs";

test("VAYRO is the only active product and has no out-of-scope capabilities", () => {
  assert.equal(assertProductFamilyContract({ VAYRO_PRODUCTS, INDEPENDENT_PRODUCTS, VAYRO_CAPABILITIES }), true);
  assert.deepEqual(ALL_PRODUCTS.map(({ name }) => name), ["VAYRO"]);
  assert.deepEqual(VAYRO_CAPABILITIES, []);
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
    VAYRO_CAPABILITIES: []
  }), /INDEPENDENT_PRODUCTS_NOT_ALLOWED/);
});

test("the active boundary rejects internal capabilities outside the approved VAYRO scope", () => {
  assert.throws(() => assertProductFamilyContract({
    VAYRO_PRODUCTS,
    INDEPENDENT_PRODUCTS,
    VAYRO_CAPABILITIES: [{ name: "UNAPPROVED_CAPABILITY" }]
  }), /VAYRO_CAPABILITIES_NOT_ALLOWED/);
});
