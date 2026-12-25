import test from "node:test";
import assert from "node:assert/strict";
import { DEMO_OFFICER_ID, addEvent, deleteEvent, finishRun, getTodaysRun, listUpcomingEvents, mileageFor, setRunDistance, stamp, startRun, stampsFor, today } from "./store.js";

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
  finishRun(run.id);
  assert.equal(getTodaysRun(), undefined);
  assert.equal(stamp(2, DEMO_OFFICER_ID), "no-run");
});

test("upcoming events are latest first, include today and drop past days", () => {
  const add = (startsAt) => addEvent({ startsAt, title: "Test", place: "Test" }).id;
  const later = add("2999-01-02T09:00");
  const sooner = add("2999-01-01T09:00");
  const earlierToday = add(`${today()}T00:00`);
  const past = add("2020-01-01T09:00");
  const ids = () => listUpcomingEvents().map((event) => event.id);
  assert.equal(ids().at(-1), earlierToday);
  assert.deepEqual(ids().slice(0, 2), [later, sooner]);
  assert.ok(!ids().includes(past));
  deleteEvent(sooner);
  assert.ok(!ids().includes(sooner));
});
