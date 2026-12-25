"use server";
import { revalidatePath } from "next/cache";
import { DEMO_OFFICER_ID, getUserByToken, setRunDistance, stamp, startRun, updateUser } from "@/lib/store";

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

export async function setDistanceAction(formData) {
  const miles = Number(formData.get("distanceMi"));
  if (!Number.isFinite(miles) || miles < 0 || miles > 100) throw new Error(`Bad distance: ${formData.get("distanceMi")}`);
  setRunDistance(Number(formData.get("runId")), miles);
  revalidatePath("/officer");
  revalidatePath("/card");
}

export async function updateMemberAction(formData) {
  const role = formData.get("role");
  const status = formData.get("status");
  if (!["member", "officer"].includes(role) || !["active", "alumni"].includes(status)) throw new Error(`Bad role/status: ${role}/${status}`);
  updateUser(Number(formData.get("userId")), { role, status });
  revalidatePath("/officer");
}
