import test from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { buildWaivers } from "./waiver.ts";
import { sameName } from "./waiver-text.ts";

test("makes one page per signed waiver, whatever the alphabet or length", async () => {
  const waivers = ["José Runner", "田中 さくら", "김민준", "A".repeat(80)].map((name) => (
    { activity: "Weekly Run", date: "2026-12-25", name, signature: name, guardian: null as string | null, signedAt: new Date() }
  ));
  waivers[0].guardian = "Parent Runner";
  const pdf = await PDFDocument.load(await buildWaivers(waivers));
  assert.equal(pdf.getPageCount(), waivers.length);
});

test("a signature matches the account name, ignoring case and extra spaces", () => {
  assert.ok(sameName("  josé   runner ", "Jose\u0301 Runner"));
  assert.ok(!sameName("Someone Else", "José Runner"));
  assert.ok(!sameName("", "José Runner"));
});
