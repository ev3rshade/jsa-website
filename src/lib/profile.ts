import type { Profile, User } from "./store.ts";

// Straight from a form: strings, and unticked boxes are missing.
export type ProfileInput = Partial<Record<keyof Profile, string>>;

const text = (value?: string) => String(value ?? "").trim();

// Checks what a member typed in Edit profile. Returns { error } to show, or { profile }.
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

// The registered name stays on waivers and check-ins; the display name is only for the card.
export const cardName = (user: Pick<User, "name" | "displayName">) => user.displayName ?? user.name;

// Only what the member chose to show, for the card and the shared picture.
export const publicHandles = (user: Omit<Profile, "displayName">) => [
  ...(user.stravaPublic && user.strava ? [`Strava: ${user.strava}`] : []),
  ...(user.instagramPublic && user.instagram ? [`Instagram: @${user.instagram}`] : []),
];

// The run in each of the card's three slots, undefined where empty.
export const slotRuns = <R extends { id: number }>(user: Pick<User, "stampSlots">, stamps: R[]) => user.stampSlots.map((id) => stamps.find((run) => run.id === id));

// Puts a stamp in a slot, or empties it when runId is null. A stamp already in another slot moves.
export const placeStamp = (slots: (number | null)[], slot: number, runId: number | null) => slots.map((id, i) => (i === slot ? runId : id === runId ? null : id));
