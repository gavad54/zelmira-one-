import test from "node:test";
import assert from "node:assert/strict";
import { ALL_PRODUCTS, VAYRO_PRODUCTS, INDEPENDENT_PRODUCTS, VAYRO_CAPABILITIES } from "../src/lib/product-directory.mjs";

test("the active directory contains only the independent VAYRO platform", () => {
  assert.equal(VAYRO_PRODUCTS.length, 1);
  assert.equal(INDEPENDENT_PRODUCTS.length, 0);
  assert.equal(ALL_PRODUCTS.length, 1);
  assert.deepEqual(ALL_PRODUCTS.map(item => item.name), ["VAYRO"]);
  assert.deepEqual(VAYRO_CAPABILITIES, []);
});

test("the platform is not represented as production-active without release evidence", () => {
  assert.ok(ALL_PRODUCTS.every(item => item.status && item.statusClass));
  assert.equal(ALL_PRODUCTS[0].statusClass, "planned");
  assert.match(ALL_PRODUCTS[0].status, /انتشار عملیاتی تأیید نشده/);
});

test("the active directory exposes no out-of-scope AI workspace route", () => {
  assert.equal(VAYRO_CAPABILITIES.some(item => item.href), false);
});
