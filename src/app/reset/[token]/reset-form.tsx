"use client";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { authClient } from "@/lib/auth-client";

export function ResetForm({ token }: { token: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const newPassword = new FormData(event.currentTarget).get("password") as string;
    setPending(true);
    setError(null);
    const { error } = await authClient.resetPassword({ newPassword, token }).catch(() => ({ error: {} as { code?: string; message?: string } }));
    if (!error) return setDone(true);
    setError(error.code === "INVALID_TOKEN" ? "This link has expired or was already used. Ask an officer for a new one." : error.message || "Something went wrong. Please try again.");
    setPending(false);
  }

  if (done) {
    return (
      <>
        <p><output>Password changed. Log in with your new password.</output></p>
        <Link className="button" href="/login">Log in</Link>
      </>
    );
  }
  return (
    <form className="stack" onSubmit={submit}>
      <label className="stack">
        New password (at least 8 characters)
        <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required />
      </label>
      {error && <p className="panel" role="alert">{error}</p>}
      <button className="button" disabled={pending}>Save password</button>
    </form>
  );
}
