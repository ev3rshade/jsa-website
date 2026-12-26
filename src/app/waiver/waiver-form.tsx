"use client";
import { useState, type SubmitEvent } from "react";
import { signWaiverAction } from "@/app/actions";

export function WaiverForm({ activity, date, name }: { activity: string; date: string; name: string }) {
  const [minor, setMinor] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const { signature, guardian } = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    setPending(true);
    setError(null);
    const { error } = await signWaiverAction({ activity, date, signature, guardian }).catch(() => ({ error: "Something went wrong. Please try again." }));
    if (!error) return window.location.assign("/card");
    setError(error);
    setPending(false);
  }

  return (
    <form className="stack" onSubmit={submit}>
      <label><input type="checkbox" checked={minor} onChange={(event) => setMinor(event.target.checked)} style={{ minHeight: 0 }} /> I am under 18</label>
      <label className="stack">
        Type your full name to sign: {name}
        <input name="signature" autoComplete="off" maxLength={80} required />
      </label>
      {minor && (
        <label className="stack">
          Your parent or guardian types their full name to sign
          <input name="guardian" autoComplete="off" pattern=".*\S.*" title="Enter your parent or guardian's name" maxLength={80} required />
        </label>
      )}
      <label><input type="checkbox" required style={{ minHeight: 0 }} /> I have read this waiver, and I agree to sign it electronically. {minor ? "My parent or guardian is signing it with me." : "I am 18 or older."}</label>
      {error && <p className="panel" role="alert">{error}</p>}
      <button className="button" disabled={pending}>Sign waiver</button>
    </form>
  );
}
