import { pool } from "./db.js";

const rows = async (sql, params) => (await pool.query(sql, params)).rows;

// Purdue's date, not UTC's, which rolls over during evening runs. en-CA formats as YYYY-MM-DD.
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Indiana/Indianapolis" });

// Matches name or email. Empty search lists everyone.
export const listUsers = (search = "") =>
  rows(`select * from "users" where strpos(lower("name" || ' ' || "email"), lower($1)) > 0 order by "name", "id"`, [search]);
export const getUser = async (id) => (await rows(`select * from "users" where "id" = $1`, [id]))[0];
export const getUserByToken = async (token) => (await rows(`select * from "users" where "checkinToken" = $1`, [token]))[0];
export const updateUser = (id, { role, status }) =>
  pool.query(`update "users" set "role" = $2, "status" = $3 where "id" = $1`, [id, role, status]);
export const updateProfile = (id, { displayName, strava, stravaPublic, instagram, instagramPublic }) =>
  pool.query(
    `update "users" set "displayName" = $2, "strava" = $3, "stravaPublic" = $4, "instagram" = $5, "instagramPublic" = $6 where "id" = $1`,
    [id, displayName, strava, stravaPublic, instagram, instagramPublic],
  );
export const setStampSlots = (id, slots) => pool.query(`update "users" set "stampSlots" = $2 where "id" = $1`, [id, slots]);

export const listRuns = () => rows(`select * from "runs" order by "date" desc, "id" desc`);
// A finished run stops taking check-ins; officers can reopen it or start another the same day.
export const getTodaysRun = async () => (await rows(`select * from "runs" where "date" = $1 and not "finished" order by "id" limit 1`, [today()]))[0];

// Reopens today's run of the same title, so starting an event again does not list it twice.
// shortcut: same-titled events on one day share a run, store the event id on runs if the club needs both.
export async function startRun(title) {
  const params = [today(), title];
  const [reopened] = await rows(
    `update "runs" set "finished" = false where "id" = (select "id" from "runs" where "date" = $1 and "title" = $2 order by "id" limit 1) returning *`,
    params,
  );
  return reopened ?? (await rows(`insert into "runs" ("date", "title") values ($1, $2) returning *`, params))[0];
}

export const finishRun = (runId) => pool.query(`update "runs" set "finished" = true where "id" = $1`, [runId]);

export const setRunDistance = (runId, distanceMi) => pool.query(`update "runs" set "distanceMi" = $2 where "id" = $1`, [runId, distanceMi]);

// startsAt is Purdue wall-clock time, "YYYY-MM-DDTHH:MM". Events stay listed through the end of their day.
export const listUpcomingEvents = () => rows(`select * from "events" where "startsAt" >= $1 order by "startsAt" desc`, [today()]);

export const addEvent = async ({ startsAt, title, place }) =>
  (await rows(`insert into "events" ("startsAt", "title", "place") values ($1, $2, $3) returning *`, [startsAt, title, place]))[0];

export const deleteEvent = (id) => pool.query(`delete from "events" where "id" = $1`, [id]);

// Returns "stamped", "already", "no-run" or "no-waiver".
export async function stamp(userId, officerId) {
  const run = await getTodaysRun();
  if (!run) return "no-run";
  // Checked here too, because an old screenshot of a QR still scans.
  if (!(await hasSigned(userId, run.title))) return "no-waiver";
  const { rowCount } = await pool.query(
    `insert into "checkins" ("userId", "runId", "checkedBy") values ($1, $2, $3) on conflict do nothing`,
    [userId, run.id, officerId],
  );
  return rowCount ? "stamped" : "already";
}

// What members sign for today: the open run, or else the next event an officer has not finished yet.
export async function getTodaysActivity() {
  const run = await getTodaysRun();
  if (run) return run.title;
  const [event] = await rows(
    `select "title" from "events" where left("startsAt", 10) = $1
     and not exists (select 1 from "runs" where "date" = $1 and "runs"."title" = "events"."title" and "finished")
     order by "startsAt", "id" limit 1`,
    [today()],
  );
  return event?.title;
}

export const hasSigned = async (userId, activity) =>
  (await rows(`select 1 from "waivers" where "userId" = $1 and "date" = $2 and "activity" = $3`, [userId, today(), activity])).length > 0;

// Signing twice keeps the first signature.
export const signWaiver = (userId, { activity, date, signature, guardian }) =>
  pool.query(
    `insert into "waivers" ("userId", "date", "activity", "signature", "guardian") values ($1, $2, $3, $4, $5) on conflict do nothing`,
    [userId, date, activity, signature, guardian],
  );

export const listWaivers = ({ date, title }) =>
  rows(`select "waivers".*, "name" from "waivers" join "users" on "userId" = "id" where "date" = $1 and "activity" = $2 order by "name", "id"`, [date, title]);

export const stampsFor = (userId) =>
  rows(`select "runs".* from "runs" join "checkins" on "runId" = "id" where "userId" = $1 order by "date" desc, "id" desc`, [userId]);

export const totalMiles = (runs) => runs.reduce((sum, run) => sum + (run.distanceMi ?? 0), 0);
