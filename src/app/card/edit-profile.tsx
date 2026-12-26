"use client";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { updateProfileAction } from "@/app/actions";
import type { Profile, User } from "@/lib/store";

export function EditProfile({ name, displayName, strava, stravaPublic, instagram, instagramPublic }: Profile & Pick<User, "name">) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setPending(true);
    setError(null);
    const { error } = await updateProfileAction(input).catch(() => ({ error: "Something went wrong. Please try again." }));
    if (!error) return window.location.assign("/card");
    setError(error);
    setPending(false);
  }

  return (
    <form className="stack on-white" onSubmit={submit}>
      <h1>Edit profile</h1>
      <label className="stack">
        Display name
        <input name="displayName" defaultValue={displayName ?? ""} placeholder={name} autoComplete="nickname" maxLength={80} />
      </label>
      <p><small>Leave it blank to use {name}. Officers and waivers always use that name.</small></p>
      <label className="stack">
        Strava name
        <input name="strava" defaultValue={strava ?? ""} autoComplete="off" maxLength={80} />
      </label>
      <label className="check"><input name="stravaPublic" type="checkbox" defaultChecked={stravaPublic} /> Show Strava on my card</label>
      <label className="stack">
        Instagram handle
        <input name="instagram" defaultValue={instagram ?? ""} placeholder="@handle" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={31} />
      </label>
      <label className="check"><input name="instagramPublic" type="checkbox" defaultChecked={instagramPublic} /> Show Instagram on my card</label>
      <p><small>What you show is also in the picture you get from Share card.</small></p>
      {error && <p className="panel" role="alert">{error}</p>}
      <button className="button" disabled={pending}>Save</button>
      <Link className="button outline" href="/card">Cancel</Link>
    </form>
  );
}
