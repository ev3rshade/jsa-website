// shortcut: in-memory demo data, lost on restart and not shared between server instances; replace with Neon tables from PLAN.md before launch.
import { randomBytes } from "node:crypto";

function seed() {
  const users = [
    { id: 1, name: "Demo Officer", role: "officer", status: "active", duesPaidSemester: "Spring 2027" },
    { id: 2, name: "Yuki Tanaka", role: "member", status: "active", duesPaidSemester: "Spring 2027" },
    { id: 3, name: "Sam Lee", role: "member", status: "alumni", duesPaidSemester: null },
  ].map((user) => ({ ...user, photoUrl: null, checkinToken: randomBytes(16).toString("hex") }));
  const runs = [
    { id: 1, date: "2026-12-05", title: "Campus loop", distanceMi: 3.1 },
    { id: 2, date: "2026-12-12", title: "State Street out-and-back", distanceMi: 4 },
    { id: 3, date: "2026-12-19", title: "Holiday lights run", distanceMi: null },
  ];
  const checkins = [
    { userId: 2, runId: 1, checkedBy: 1 },
    { userId: 2, runId: 2, checkedBy: 1 },
    { userId: 3, runId: 1, checkedBy: 1 },
  ];
  return { users, runs, checkins, nextRunId: 4 };
}

// globalThis keeps the data across dev hot reloads.
const db = (globalThis.jsaDb ??= seed());

export const DEMO_MEMBER_ID = 2;
export const DEMO_OFFICER_ID = 1;

const today = () => new Date().toISOString().slice(0, 10);

export const listUsers = () => db.users;
export const getUser = (id) => db.users.find((user) => user.id === id);
export const getUserByToken = (token) => db.users.find((user) => user.checkinToken === token);

export function updateUser(id, { role, status }) {
  Object.assign(getUser(id), { role, status });
}

export const listRuns = () => db.runs.toSorted((a, b) => b.date.localeCompare(a.date));
export const getTodaysRun = () => db.runs.find((run) => run.date === today());

export function startRun(title) {
  const run = { id: db.nextRunId++, date: today(), title, distanceMi: null };
  db.runs.push(run);
  return run;
}

export function setRunDistance(runId, distanceMi) {
  db.runs.find((run) => run.id === runId).distanceMi = distanceMi;
}

// Returns "stamped", "already" or "no-run".
export function stamp(userId, officerId) {
  const run = getTodaysRun();
  if (!run) return "no-run";
  if (db.checkins.some((c) => c.userId === userId && c.runId === run.id)) return "already";
  db.checkins.push({ userId, runId: run.id, checkedBy: officerId });
  return "stamped";
}

export function stampsFor(userId) {
  const runIds = new Set(db.checkins.filter((c) => c.userId === userId).map((c) => c.runId));
  return listRuns().filter((run) => runIds.has(run.id));
}

export const mileageFor = (userId) => stampsFor(userId).reduce((sum, run) => sum + (run.distanceMi ?? 0), 0);
