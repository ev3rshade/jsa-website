import type { Profile, User } from "./store.ts";

export type ProfileInput = Partial<Record<keyof Profile, string>>;

const text = (value?: string) => String(value ?? "").trim();

export function parseProfile({ displayName, strava, stravaPublic, instagram, instagramPublic }: ProfileInput) {
  const profile: Profile = {
    displayName: text(displayName) || null,
    strava: text(strava) || null,
    stravaPublic: Boolean(stravaPublic),
    instagram: text(instagram).replace(/^@/, "") || null,
    instagramPublic: Boolean(instagramPublic),
  };
  if (profile.displayName && profile.displayName.length > 80) return { error: "Your display name can be up to 80 characters." };
  if (profile.strava && profile.strava.length > 80) return { error: "Your Strava name can be up to 80 characters." };
  if (profile.instagram && !/^[\w.]{1,30}$/.test(profile.instagram)) return { error: "Enter your Instagram handle, not a link. It can have letters, numbers, periods and underscores." };
  return { profile };
}

export const cardName = (user: Pick<User, "name" | "displayName">) => user.displayName ?? user.name;

export const publicHandles = (user: Omit<Profile, "displayName">) => [
  ...(user.stravaPublic && user.strava ? [`Strava: ${user.strava}`] : []),
  ...(user.instagramPublic && user.instagram ? [`Instagram: @${user.instagram}`] : []),
];

export const slotRuns = <R extends { id: number }>(user: Pick<User, "stampSlots">, stamps: R[]) => user.stampSlots.map((id) => stamps.find((run) => run.id === id));

export const placeStamp = (slots: (number | null)[], slot: number, runId: number | null) => slots.map((id, i) => (i === slot ? runId : id === runId ? null : id));
