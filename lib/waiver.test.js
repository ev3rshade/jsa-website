import test from "node:test";
import assert from "node:assert/strict";
import { sameName } from "./waiver-text.js";

test("a signature matches the account name, ignoring case and extra spaces", () => {
  assert.ok(sameName("  josé   runner ", "Jose\u0301 Runner"));
  assert.ok(!sameName("Someone Else", "José Runner"));
  assert.ok(!sameName("", "José Runner"));
});
