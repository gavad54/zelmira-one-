import test from "node:test";
import assert from "node:assert/strict";
import { sleepAbortable } from "../src/lib/sleep-abortable.mjs";

test("completes a zero-length delay without a signal", async () => {
  await sleepAbortable(0);
});

test("resolves immediately when the shutdown signal is already aborted", async () => {
  const controller = new AbortController();
  controller.abort();
  await sleepAbortable(60_000, controller.signal);
});

test("cancels a pending polling delay when shutdown is requested", async () => {
  const controller = new AbortController();
  const pending = sleepAbortable(60_000, controller.signal);
  controller.abort();
  await pending;
});

test("rejects invalid delay values", () => {
  assert.throws(() => sleepAbortable(-1), /SLEEP_DURATION_INVALID/);
  assert.throws(() => sleepAbortable(1.5), /SLEEP_DURATION_INVALID/);
});
