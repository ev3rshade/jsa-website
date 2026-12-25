"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function ResetForm({ token }) {
  const [state, setState] = useState({});

  async function submit(event) {
    event.preventDefault();
    const newPassword = new FormData(event.currentTarget).get("password");
    setState({ pending: true });
    const { error } = await authClient.resetPassword({ newPassword, token }).catch(() => ({ error: {} }));
    if (!error) return setState({ done: true });
    setState({
      error: error.code === "INVALID_TOKEN" ? "This link has expired or was already used. Ask an officer for a new one." : error.message || "Something went wrong. Please try again.",
    });
  }

  if (state.done) {
    return (
      <>
        <p role="status">Password changed. Sign in with your new password.</p>
        <a className="button" href="/join">Sign in</a>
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
