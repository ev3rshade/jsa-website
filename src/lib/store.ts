import type { QueryResultRow } from "pg";
import { pool } from "./db.ts";

// Row types match db/schema.sql. Change both together.
export type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
  role: "member" | "officer";
  status: "active" | "alumni";
  duesPaidSemester: string | null;
  displayName: string | null;
  strava: string | null;
  stravaPublic: boolean;
  instagram: string | null;
  instagramPublic: boolean;
  stampSlots: (number | null)[];
  checkinToken: string;
};
export type Profile = Pick<User, "displayName" | "strava" | "stravaPublic" | "instagram" | "instagramPublic">;
export type Run = { id: number; date: string; title: string; distanceMi: number | null; finished: boolean };
type ClubEvent = { id: number; startsAt: string; title: string; place: string };
type Waiver = { userId: string; date: string; activity: string; signature: string; guardian: string | null; signedAt: Date };
export type SignedWaiver = Waiver & Pick<User, "name">;

const rows = async <T extends QueryResultRow>(sql: string, params?: unknown[]) => (await pool.query<T>(sql, params)).rows;

// Purdue's date, not UTC's, which rolls over during evening runs. en-CA formats as YYYY-MM-DD.
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Indiana/Indianapolis" });

// Matches name or email. Empty search lists everyone.
export const listUsers = (search = "") =>
  rows<User>(`select * from "users" where strpos(lower("name" || ' ' || "email"), lower($1)) > 0 order by "name", "id"`, [search]);
export const getUser = async (id: string): Promise<User | undefined> => (await rows<User>(`select * from "users" where "id" = $1`, [id]))[0];
export const getUserByToken = async (token: string): Promise<User | undefined> => (await rows<User>(`select * from "users" where "checkinToken" = $1`, [token]))[0];
export const updateUser = (id: string, { role, status }: Pick<User, "role" | "status">) =>
  pool.query(`update "users" set "role" = $2, "status" = $3 where "id" = $1`, [id, role, status]);
export const updateProfile = (id: string, { displayName, strava, stravaPublic, instagram, instagramPublic }: Profile) =>
  pool.query(
    `update "users" set "displayName" = $2, "strava" = $3, "stravaPublic" = $4, "instagram" = $5, "instagramPublic" = $6 where "id" = $1`,
    [id, displayName, strava, stravaPublic, instagram, instagramPublic],
  );
export const setStampSlots = (id: string, slots: User["stampSlots"]) => pool.query(`update "users" set "stampSlots" = $2 where "id" = $1`, [id, slots]);

export const listRuns = () => rows<Run>(`select * from "runs" order by "date" desc, "id" desc`);
// A finished run stops taking check-ins; officers can reopen it or start another the same day.
export const getTodaysRun = async (): Promise<Run | undefined> => (await rows<Run>(`select * from "runs" where "date" = $1 and not "finished" order by "id" limit 1`, [today()]))[0];

// Reopens today's run of the same title, so starting an event again does not list it twice.
// shortcut: same-titled events on one day share a run, store the event id on runs if the club needs both.
export async function startRun(title: string) {
  const params = [today(), title];
  const [reopened] = await rows<Run>(
    `update "runs" set "finished" = false where "id" = (select "id" from "runs" where "date" = $1 and "title" = $2 order by "id" limit 1) returning *`,
    params,
  );
  return reopened ?? (await rows<Run>(`insert into "runs" ("date", "title") values ($1, $2) returning *`, params))[0];
}

export const finishRun = (runId: number) => pool.query(`update "runs" set "finished" = true where "id" = $1`, [runId]);

export const setRunDistance = (runId: number, distanceMi: number) => pool.query(`update "runs" set "distanceMi" = $2 where "id" = $1`, [runId, distanceMi]);

// startsAt is Purdue wall-clock time, "YYYY-MM-DDTHH:MM". Events stay listed through the end of their day.
export const listUpcomingEvents = () => rows<ClubEvent>(`select * from "events" where "startsAt" >= $1 order by "startsAt" desc`, [today()]);

export const addEvent = async ({ startsAt, title, place }: Omit<ClubEvent, "id">) =>
  (await rows<ClubEvent>(`insert into "events" ("startsAt", "title", "place") values ($1, $2, $3) returning *`, [startsAt, title, place]))[0];

export const deleteEvent = (id: number) => pool.query(`delete from "events" where "id" = $1`, [id]);

// Returns "stamped", "already", "no-run" or "no-waiver".
export async function stamp(userId: string, officerId: string | null) {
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
export async function getTodaysActivity(): Promise<string | undefined> {
  const run = await getTodaysRun();
  if (run) return run.title;
  const [event] = await rows<Pick<ClubEvent, "title">>(
    `select "title" from "events" where left("startsAt", 10) = $1
     and not exists (select 1 from "runs" where "date" = $1 and "runs"."title" = "events"."title" and "finished")
     order by "startsAt", "id" limit 1`,
    [today()],
  );
  return event?.title;
}

export const hasSigned = async (userId: string, activity: string) =>
  (await rows(`select 1 from "waivers" where "userId" = $1 and "date" = $2 and "activity" = $3`, [userId, today(), activity])).length > 0;

// Signing twice keeps the first signature.
export const signWaiver = (userId: string, { activity, date, signature, guardian }: Omit<Waiver, "userId" | "signedAt">) =>
  pool.query(
    `insert into "waivers" ("userId", "date", "activity", "signature", "guardian") values ($1, $2, $3, $4, $5) on conflict do nothing`,
    [userId, date, activity, signature, guardian],
  );

export const listWaivers = ({ date, title }: Pick<Run, "date" | "title">) =>
  rows<SignedWaiver>(`select "waivers".*, "name" from "waivers" join "users" on "userId" = "id" where "date" = $1 and "activity" = $2 order by "name", "id"`, [date, title]);

export const stampsFor = (userId: string) =>
  rows<Run>(`select "runs".* from "runs" join "checkins" on "runId" = "id" where "userId" = $1 order by "date" desc, "id" desc`, [userId]);

export const totalMiles = (runs: Pick<Run, "distanceMi">[]) => runs.reduce((sum, run) => sum + (run.distanceMi ?? 0), 0);
