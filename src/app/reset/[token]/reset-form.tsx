"use client";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { authClient } from "@/lib/auth-client";

export function ResetForm({ token }: { token: string }) {
  const [state, setState] = useState<{ pending?: boolean; done?: boolean; error?: string }>({});

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const newPassword = new FormData(event.currentTarget).get("password") as string;
    setState({ pending: true });
    const { error } = await authClient.resetPassword({ newPassword, token }).catch(() => ({ error: {} as { code?: string; message?: string } }));
    if (!error) return setState({ done: true });
    setState({
      error: error.code === "INVALID_TOKEN" ? "This link has expired or was already used. Ask an officer for a new one." : error.message || "Something went wrong. Please try again.",
    });
  }

  if (state.done) {
    return (
      <>
        <p><output>Password changed. Log in with your new password.</output></p>
        <Link className="button" href="/login">Log in</Link>
      </>
    );
  }
  return (
    <form className="stack" onSubmit={submit}>
      {state.error && <p className="panel" role="alert">{state.error}</p>}
      <input name="password" type="password" placeholder="New password (8+ characters)" aria-label="New password, at least 8 characters" autoComplete="new-password" minLength={8} maxLength={128} required />
      <button className="button" disabled={state.pending}>Save password</button>
    </form>
  );
}
