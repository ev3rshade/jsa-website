"use server";
import { revalidatePath } from "next/cache";
import { addEvent, deleteEvent, finishRun, getUser, getUserByToken, setRunDistance, stamp, startRun, updateUser } from "@/lib/store";
import { createResetToken } from "@/lib/auth";
import { requireOfficer } from "@/lib/session";
import { qrDataUrl, siteUrl } from "@/lib/site";

// Actions can be called directly without loading a page, so each one checks for an officer itself.

export async function lookupMember(token) {
  await requireOfficer();
  const user = await getUserByToken(token);
  return user ? { name: user.name, status: user.status } : null;
}

export async function stampMember(token) {
  const officer = await requireOfficer();
  const user = await getUserByToken(token);
  if (!user) return "unknown";
  const result = await stamp(user.id, officer.id);
  revalidatePath("/card");
  return result;
}

export async function startRunAction(formData) {
  await requireOfficer();
  await startRun(formData.get("title").trim() || "Club run");
  revalidatePath("/officer");
}

export async function finishRunAction(formData) {
  await requireOfficer();
  await finishRun(Number(formData.get("runId")));
  revalidatePath("/officer");
}

export async function setDistanceAction(formData) {
  await requireOfficer();
  const miles = Number(formData.get("distanceMi"));
  if (!Number.isFinite(miles) || miles < 0 || miles > 100) throw new Error(`Bad distance: ${formData.get("distanceMi")}`);
  await setRunDistance(Number(formData.get("runId")), miles);
  revalidatePath("/officer");
  revalidatePath("/card");
}

export async function addEventAction(formData) {
  await requireOfficer();
  const startsAt = formData.get("startsAt");
  const title = formData.get("title").trim();
  const place = formData.get("place").trim();
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(startsAt) || Number.isNaN(Date.parse(startsAt)) || !title || !place) throw new Error(`Bad event: ${startsAt}/${title}/${place}`);
  await addEvent({ startsAt, title, place });
  revalidatePath("/officer");
  revalidatePath("/calendar");
}

export async function deleteEventAction(formData) {
  await requireOfficer();
  await deleteEvent(Number(formData.get("eventId")));
  revalidatePath("/officer");
  revalidatePath("/calendar");
}

export async function updateMemberAction(formData) {
  const officer = await requireOfficer();
  const userId = formData.get("userId");
  const role = formData.get("role");
  const status = formData.get("status");
  if (!["member", "officer"].includes(role) || !["active", "alumni"].includes(status)) throw new Error(`Bad role/status: ${role}/${status}`);
  // Keeps at least one officer.
  if (userId === officer.id && role !== "officer") throw new Error("You can't remove your own officer role.");
  await updateUser(userId, { role, status });
  revalidatePath("/officer");
}

export async function createResetLink(userId) {
  await requireOfficer();
  const user = await getUser(userId);
  if (!user) throw new Error(`Unknown member: ${userId}`);
  const url = await siteUrl(`/reset/${await createResetToken(user.id)}`);
  return { url, qr: await qrDataUrl(url) };
}
