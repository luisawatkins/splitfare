import { test } from "node:test";
import assert from "node:assert/strict";
import { validateExactSplit } from "../lib/splits.ts";

test("exact splits reject negative offsets even when the total matches", () => {
  assert.equal(validateExactSplit(10, [
    { userId: "a", amount: 11 },
    { userId: "b", amount: -1 },
  ]), false);
  assert.equal(validateExactSplit(10, [
    { userId: "a", amount: 10 },
    { userId: "b", amount: 0 },
  ]), true);
});
