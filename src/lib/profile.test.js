import test from "node:test";
import assert from "node:assert/strict";
import { cardName, parseProfile, placeStamp, publicHandles, slotRuns } from "./profile.js";

test("profile input is trimmed, blanks are cleared and bad handles are refused", () => {
  const { profile } = parseProfile({ displayName: " Yuki ", strava: "  ", instagram: "@yuki.runs_", instagramPublic: "on" });
  assert.deepEqual(profile, { displayName: "Yuki", strava: null, stravaPublic: false, instagram: "yuki.runs_", instagramPublic: true });
  assert.ok(parseProfile({ instagram: "https://instagram.com/yuki" }).error);
  assert.ok(parseProfile({ displayName: "A".repeat(81) }).error);
  assert.ok(parseProfile({ strava: "A".repeat(81) }).error);
});

test("the card shows only the handles made public, and the registered name without a display name", () => {
  const user = { name: "Yuki Tanaka", displayName: null, strava: "Yuki T", stravaPublic: false, instagram: "yuki", instagramPublic: true };
  assert.deepEqual(publicHandles(user), ["Instagram: @yuki"]);
  assert.deepEqual(publicHandles({ ...user, instagram: null }), []);
  assert.equal(cardName(user), "Yuki Tanaka");
});

test("a stamp fills one slot at a time", () => {
  assert.deepEqual(placeStamp([null, null, null], 1, 7), [null, 7, null]);
  assert.deepEqual(placeStamp([7, 8, null], 2, 7), [null, 8, 7]);
  assert.deepEqual(placeStamp([7, 8, null], 0, null), [null, 8, null]);
  assert.deepEqual(slotRuns({ stampSlots: [null, 8, 9] }, [{ id: 8 }]), [undefined, { id: 8 }, undefined]);
});
