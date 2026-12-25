"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function JoinForm({ startNew }) {
  const [isNew, setIsNew] = useState(startNew);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const { name, email, password, confirmPassword } = Object.fromEntries(new FormData(event.currentTarget));
    if (isNew && password !== confirmPassword) return setError("Passwords don't match.");
    setPending(true);
    setError(null);
    const request = isNew ? authClient.signUp.email({ name: name.trim(), email, password }) : authClient.signIn.email({ email, password });
    const { error } = await request.catch(() => ({ error: {} }));
    // Full load, so no signed-out page is reused from the router cache.
    if (!error) return window.location.assign("/card");
    setError(error.message || "Something went wrong. Please try again.");
    setPending(false);
  }

  return (
    <>
      <div className="toggle">
        <button aria-pressed={isNew} onClick={() => setIsNew(true)}>New account</button>
        <button aria-pressed={!isNew} onClick={() => setIsNew(false)}>Sign in</button>
      </div>
      {error && <p className="panel" role="alert">{error}</p>}
      <form className="stack" onSubmit={submit}>
        {isNew && <input name="name" placeholder="Name" aria-label="Name" autoComplete="name" pattern=".*\S.*" title="Enter your name" maxLength={80} required />}
        <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
        <input
          name="password"
          type="password"
          placeholder={isNew ? "Password (8+ characters)" : "Password"}
          aria-label={isNew ? "Password, at least 8 characters" : "Password"}
          autoComplete={isNew ? "new-password" : "current-password"}
          minLength={8}
          maxLength={128}
          required
        />
        {isNew && <input name="confirmPassword" type="password" placeholder="Confirm password" aria-label="Confirm password" autoComplete="new-password" maxLength={128} required />}
        <button className="button" disabled={pending}>{isNew ? "Create account" : "Sign in"}</button>
        {!isNew && <p><small>Forgot your password? Ask an officer at a run for a reset link.</small></p>}
      </form>
    </>
  );
}
