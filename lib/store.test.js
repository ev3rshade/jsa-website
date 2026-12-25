import test from "node:test";
import assert from "node:assert/strict";
import { DEMO_OFFICER_ID, mileageFor, setRunDistance, stamp, startRun, stampsFor } from "./store.js";

test("stamping today's run counts once and adds its logged distance", () => {
  const userId = 3;
  assert.equal(stamp(userId, DEMO_OFFICER_ID), "no-run");
  const run = startRun("Test run");
  assert.equal(stamp(userId, DEMO_OFFICER_ID), "stamped");
  assert.equal(stamp(userId, DEMO_OFFICER_ID), "already");
  assert.equal(mileageFor(userId), 3.1);
  setRunDistance(run.id, 2.5);
  assert.equal(mileageFor(userId), 5.6);
  assert.equal(stampsFor(userId).length, 2);
});
