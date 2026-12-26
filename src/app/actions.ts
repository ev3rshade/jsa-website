"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addEvent, deleteEvent, finishRun, getTodaysActivity, getTodaysRun, getUser, getUserByToken, listUpcomingEvents, setRunDistance, setStampSlots, signWaiver, stamp, stampsFor, startRun, today, updateProfile, updateUser } from "@/lib/store";
import type { ProfileInput } from "@/lib/profile";
import type { User } from "@/lib/store";
import { createResetToken } from "@/lib/auth";
import { currentUser, requireOfficer, requireUser } from "@/lib/session";
import { qrDataUrl, siteUrl } from "@/lib/site";
import { parseProfile, placeStamp } from "@/lib/profile";
import { sameName } from "@/lib/waiver-text";

// Actions can be called directly without loading a page, so each one checks who is asking itself.

// Only decides whether the top bar shows Officer tools. The officer pages check for themselves.
export async function isOfficer() {
  return (await currentUser())?.role === "officer";
}

// guardian is undefined for adults. Returns { error } to show, or {}.
export async function signWaiverAction({ activity, date, signature, guardian }: { activity: string; date: string; signature: string; guardian?: string }) {
  const user = await requireUser();
  // The run can change, or midnight pass, while the waiver is open. They must sign the one they read.
  if (date !== today() || !activity || activity !== (await getTodaysActivity())) return { error: "Today's run has changed. Reload this page and read the waiver again." };
  if (!sameName(String(signature), user.name)) return { error: `Type the name you registered with: ${user.name}` };
  const guardianName = guardian === undefined ? null : String(guardian).trim();
  if (guardianName === "" || (guardianName && guardianName.length > 80)) return { error: "Enter your parent or guardian's full name." };
  await signWaiver(user.id, { activity, date, signature: signature.trim(), guardian: guardianName });
  revalidatePath("/card");
  return {};
}

// Returns { error } to show, or {}.
export async function updateProfileAction(input: ProfileInput) {
  const user = await requireUser();
  const { error, profile } = parseProfile(input);
  if (!profile) return { error };
  await updateProfile(user.id, profile);
  revalidatePath("/card");
  return {};
}

// runId is null to empty the slot.
export async function setStampSlotAction({ slot, runId }: { slot: number; runId: number | null }) {
  const user = await requireUser();
  if (![0, 1, 2].includes(slot)) throw new Error(`Bad slot: ${slot}`);
  if (runId !== null && !(await stampsFor(user.id)).some(({ id }) => id === runId)) throw new Error(`Not their stamp: ${runId}`);
  await setStampSlots(user.id, placeStamp(user.stampSlots, slot, runId));
  revalidatePath("/card");
}

export async function lookupMember(token: string) {
  await requireOfficer();
  const user = await getUserByToken(token);
  return user ? { name: user.name, status: user.status } : null;
}

export async function stampMember(token: string) {
  const officer = await requireOfficer();
  const user = await getUserByToken(token);
  if (!user) return "unknown";
  const result = await stamp(user.id, officer.id);
  revalidatePath("/card");
  return result;
}

export async function startRunAction(formData: FormData) {
  await requireOfficer();
  const eventId = Number(formData.get("eventId"));
  const event = (await listUpcomingEvents()).find(({ id, startsAt }) => id === eventId && startsAt.startsWith(today()));
  if (!event) throw new Error(`No event today with id ${formData.get("eventId") as string}`);
  // Another officer may have started it since this page loaded; join that run instead of opening a second.
  if (!(await getTodaysRun())) await startRun(event.title);
  revalidatePath("/officer");
  revalidatePath("/calendar");
  redirect("/officer/scan");
}

export async function finishRunAction(formData: FormData) {
  await requireOfficer();
  await finishRun(Number(formData.get("runId")));
  revalidatePath("/calendar");
}

export async function setDistanceAction(formData: FormData) {
  await requireOfficer();
  const miles = Number(formData.get("distanceMi"));
  if (!Number.isFinite(miles) || miles < 0 || miles > 100) throw new Error(`Bad distance: ${formData.get("distanceMi") as string}`);
  await setRunDistance(Number(formData.get("runId")), miles);
  revalidatePath("/officer");
  revalidatePath("/card");
}

export async function addEventAction(formData: FormData) {
  await requireOfficer();
  const startsAt = formData.get("startsAt") as string;
  const title = (formData.get("title") as string).trim();
  const place = (formData.get("place") as string).trim();
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(startsAt) || Number.isNaN(Date.parse(startsAt)) || !title || !place) throw new Error(`Bad event: ${startsAt}/${title}/${place}`);
  await addEvent({ startsAt, title, place });
  revalidatePath("/calendar");
}

export async function deleteEventAction(formData: FormData) {
  await requireOfficer();
  await deleteEvent(Number(formData.get("eventId")));
  revalidatePath("/calendar");
}

export async function updateMemberAction(formData: FormData) {
  const officer = await requireOfficer();
  const userId = formData.get("userId") as string;
  const role = formData.get("role") as User["role"];
  const status = formData.get("status") as User["status"];
  if (!["member", "officer"].includes(role) || !["active", "alumni"].includes(status)) throw new Error(`Bad role/status: ${role}/${status}`);
  // Keeps at least one officer.
  if (userId === officer.id && role !== "officer") throw new Error("You can't remove your own officer role.");
  await updateUser(userId, { role, status });
  revalidatePath("/officer");
}

export async function createResetLink(userId: string) {
  await requireOfficer();
  const user = await getUser(userId);
  if (!user) throw new Error(`Unknown member: ${userId}`);
  const url = await siteUrl(`/reset/${await createResetToken(user.id)}`);
  return { url, qr: await qrDataUrl(url) };
}
