import "./pg-fixture.js";
import test from "node:test";
import assert from "node:assert/strict";
const { pool } = await import("./db.js");
const { addEvent, deleteEvent, finishRun, getTodaysRun, listUpcomingEvents, listUsers, setRunDistance, stamp, startRun, stampsFor, today, totalMiles } = await import("./store.js");

async function addUser(name) {
  const id = name.toLowerCase();
  await pool.query(`insert into "users" ("id", "name", "email", "emailVerified") values ($1, $2, $3, true)`, [id, name, `${id.replaceAll(" ", ".")}@test.com`]);
  return id;
}

test("stamping today's run counts once and adds its logged distance", async () => {
  const id = await addUser("Runner");
  assert.equal(await stamp(id, null), "no-run");
  const run = await startRun("Test run");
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
  assert.equal(await stamp(id, null), "stamped");
  await setRunDistance(second.id, 3.1);
  const stamps = await stampsFor(id);
  assert.deepEqual(stamps.map((run) => run.title), ["Second run", "Test run"]);
  assert.equal(totalMiles(stamps), 5.6);
});

test("upcoming events are latest first, include today and drop past days", async () => {
  const add = async (startsAt) => (await addEvent({ startsAt, title: "Test", place: "Test" })).id;
  const later = await add("2999-01-02T09:00");
  const sooner = await add("2999-01-01T09:00");
  const earlierToday = await add(`${today()}T00:00`);
  await add("2020-01-01T09:00");
  const ids = async () => (await listUpcomingEvents()).map((event) => event.id);
  assert.deepEqual(await ids(), [later, sooner, earlierToday]);
  await deleteEvent(sooner);
  assert.deepEqual(await ids(), [later, earlierToday]);
});

test("member search matches name or email, literally", async () => {
  await addUser("Yuki Tanaka");
  await addUser("100% Sam");
  const names = async (search) => (await listUsers(search)).map((user) => user.name);
  assert.deepEqual(await names("TANAKA"), ["Yuki Tanaka"]);
  assert.deepEqual(await names("yuki.tanaka@"), ["Yuki Tanaka"]);
  assert.deepEqual(await names("0% s"), ["100% Sam"]);
  assert.deepEqual(await names("_"), []);
  assert.ok((await names()).length >= 2);
});
