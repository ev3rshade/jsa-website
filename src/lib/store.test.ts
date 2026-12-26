import "./pg-fixture.ts";
import test from "node:test";
import assert from "node:assert/strict";
const { pool } = await import("./db.ts");
const { addEvent, deleteEvent, finishRun, getTodaysActivity, getTodaysRun, getUser, hasSigned, listUpcomingEvents, listUsers, listWaivers, setRunDistance, setStampSlots, signWaiver, stamp, startRun, stampsFor, today, totalMiles, updateProfile } = await import("./store.ts");

async function addUser(name: string) {
  const id = name.toLowerCase();
  await pool.query(`insert into "users" ("id", "name", "email", "emailVerified") values ($1, $2, $3, true)`, [id, name, `${id.replaceAll(" ", ".")}@test.com`]);
  return id;
}

test("stamping today's run counts once and adds its logged distance", async () => {
  const id = await addUser("Runner");
  assert.equal(await stamp(id, null), "no-run");
  const run = await startRun("Test run");
  assert.equal(await stamp(id, null), "no-waiver");
  await signWaiver(id, { activity: "Test run", date: today(), signature: "Runner", guardian: null });
  assert.equal(await stamp(id, null), "stamped");
  assert.equal(await stamp(id, null), "already");
  assert.equal(totalMiles(await stampsFor(id)), 0);
  await setRunDistance(run.id, 2.5);
  await finishRun(run.id);
  assert.equal(await getTodaysRun(), undefined);
  assert.equal(await stamp(id, null), "no-run");
  const reopened = await startRun("Test run");
  assert.deepEqual(reopened, { ...run, distanceMi: 2.5 });
  assert.equal(await stamp(id, null), "already");
  await finishRun(run.id);
  const second = await startRun("Second run");
  assert.equal(await stamp(id, null), "no-waiver");
  await signWaiver(id, { activity: "Second run", date: today(), signature: "Runner", guardian: null });
  assert.equal(await stamp(id, null), "stamped");
  await setRunDistance(second.id, 3.1);
  const stamps = await stampsFor(id);
  assert.deepEqual(stamps.map((run) => run.title), ["Second run", "Test run"]);
  assert.equal(totalMiles(stamps), 5.6);
  await finishRun(second.id);
});

test("the waiver is for the open run, or else today's next unfinished event", async () => {
  const id = await addUser("Signer");
  assert.equal(await getTodaysActivity(), undefined);
  const morning = await addEvent({ startsAt: `${today()}T08:00`, title: "Morning", place: "Test" });
  const evening = await addEvent({ startsAt: `${today()}T18:00`, title: "Evening", place: "Test" });
  assert.equal(await getTodaysActivity(), "Morning");
  await signWaiver(id, { activity: "Morning", date: today(), signature: "Signer", guardian: "Parent" });
  assert.equal(await hasSigned(id, "Morning"), true);
  assert.equal(await hasSigned(id, "Evening"), false);
  const run = await startRun("Morning");
  assert.equal(await stamp(id, null), "stamped");
  assert.deepEqual((await listWaivers(run)).map(({ name, guardian }) => [name, guardian]), [["Signer", "Parent"]]);
  await finishRun(run.id);
  assert.equal(await getTodaysActivity(), "Evening");
  await deleteEvent(morning.id);
  await deleteEvent(evening.id);
});

test("upcoming events are latest first, include today and drop past days", async () => {
  const add = async (startsAt: string) => (await addEvent({ startsAt, title: "Test", place: "Test" })).id;
  const later = await add("2999-01-02T09:00");
  const sooner = await add("2999-01-01T09:00");
  const earlierToday = await add(`${today()}T00:00`);
  await add("2020-01-01T09:00");
  const ids = async () => (await listUpcomingEvents()).map((event) => event.id);
  assert.deepEqual(await ids(), [later, sooner, earlierToday]);
  await deleteEvent(sooner);
  assert.deepEqual(await ids(), [later, earlierToday]);
});

test("a profile edit and stamp slots are saved, and leave the registered name alone", async () => {
  const id = await addUser("Editor");
  assert.deepEqual((await getUser(id))!.stampSlots, [null, null, null]);
  const profile = { displayName: "Ed", strava: "Ed R", stravaPublic: true, instagram: "ed.runs", instagramPublic: false };
  await updateProfile(id, profile);
  await setStampSlots(id, [null, 7, null]);
  const { name, stampSlots, ...user } = (await getUser(id))!;
  assert.equal(name, "Editor");
  assert.deepEqual(stampSlots, [null, 7, null]);
  for (const [key, value] of Object.entries(profile)) assert.equal(user[key as keyof typeof user], value);
});

test("member search matches name or email, literally", async () => {
  await addUser("Yuki Tanaka");
  await addUser("100% Sam");
  const names = async (search?: string) => (await listUsers(search)).map((user) => user.name);
  assert.deepEqual(await names("TANAKA"), ["Yuki Tanaka"]);
  assert.deepEqual(await names("yuki.tanaka@"), ["Yuki Tanaka"]);
  assert.deepEqual(await names("0% s"), ["100% Sam"]);
  assert.deepEqual(await names("_"), []);
  assert.ok((await names()).length >= 2);
});
