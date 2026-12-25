"use server";
import { revalidatePath } from "next/cache";
import { DEMO_OFFICER_ID, addEvent, deleteEvent, finishRun, getUserByToken, setRunDistance, stamp, startRun, updateUser } from "@/lib/store";

// shortcut: no auth yet, every caller acts as the demo officer; add Auth.js + an officer role check to each action before launch.

export async function lookupMember(token) {
  const user = getUserByToken(token);
  return user ? { name: user.name, status: user.status, photoUrl: user.photoUrl } : null;
}

export async function stampMember(token) {
  const user = getUserByToken(token);
  if (!user) return "unknown";
  const result = stamp(user.id, DEMO_OFFICER_ID);
  revalidatePath("/card");
  return result;
}

export async function startRunAction(formData) {
  startRun(formData.get("title").trim() || "Club run");
  revalidatePath("/officer");
}

export async function finishRunAction(formData) {
  finishRun(Number(formData.get("runId")));
  revalidatePath("/officer");
}

export async function setDistanceAction(formData) {
  const miles = Number(formData.get("distanceMi"));
  if (!Number.isFinite(miles) || miles < 0 || miles > 100) throw new Error(`Bad distance: ${formData.get("distanceMi")}`);
  setRunDistance(Number(formData.get("runId")), miles);
  revalidatePath("/officer");
  revalidatePath("/card");
}

export async function addEventAction(formData) {
  const startsAt = formData.get("startsAt");
  const title = formData.get("title").trim();
  const place = formData.get("place").trim();
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(startsAt) || Number.isNaN(Date.parse(startsAt)) || !title || !place) throw new Error(`Bad event: ${startsAt}/${title}/${place}`);
  addEvent({ startsAt, title, place });
  revalidatePath("/officer");
  revalidatePath("/calendar");
}

export async function deleteEventAction(formData) {
  deleteEvent(Number(formData.get("eventId")));
  revalidatePath("/officer");
  revalidatePath("/calendar");
}

export async function updateMemberAction(formData) {
  const role = formData.get("role");
  const status = formData.get("status");
  if (!["member", "officer"].includes(role) || !["active", "alumni"].includes(status)) throw new Error(`Bad role/status: ${role}/${status}`);
  updateUser(Number(formData.get("userId")), { role, status });
  revalidatePath("/officer");
}
