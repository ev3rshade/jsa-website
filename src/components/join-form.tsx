"use client";
import { useState, type ReactNode, type SubmitEvent } from "react";
import { authClient } from "@/lib/auth-client";

export function JoinForm({ isNew, children }: { isNew: boolean; children?: ReactNode }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const { firstName, lastName, email, password, confirmPassword } = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    if (isNew && password !== confirmPassword) return setError("Passwords don't match.");
    setPending(true);
    setError(null);
    const request = isNew ? authClient.signUp.email({ name: `${firstName.trim()} ${lastName.trim()}`, email, password }) : authClient.signIn.email({ email, password });
    const { error } = await request.catch(() => ({ error: {} as { message?: string } }));
    if (!error) return window.location.assign(isNew ? "/welcome" : "/card");
    setError(error.message || "Something went wrong. Please try again.");
    setPending(false);
  }

  return (
    <form className="stack" onSubmit={submit}>
      {isNew && (
        <>
          <label className="stack">
            First name
            <input name="firstName" autoComplete="given-name" pattern=".*\S.*" title="Enter your first name" maxLength={39} required />
          </label>
          <label className="stack">
            Last name
            <input name="lastName" autoComplete="family-name" pattern=".*\S.*" title="Enter your last name" maxLength={40} required />
          </label>
        </>
      )}
      <label className="stack">
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="stack">
        {isNew ? "Password (at least 8 characters)" : "Password"}
        <input name="password" type="password" autoComplete={isNew ? "new-password" : "current-password"} minLength={isNew ? 8 : undefined} maxLength={128} required />
      </label>
      {isNew && (
        <label className="stack">
          Confirm password
          <input name="confirmPassword" type="password" autoComplete="new-password" maxLength={128} required />
        </label>
      )}
      {children}
      {error && <p className="panel" role="alert">{error}</p>}
      <button className="button" disabled={pending}>{isNew ? "Register" : "Log in"}</button>
      {!isNew && <p><small>Forgot your password? Ask an officer at a run for a reset link.</small></p>}
    </form>
  );
}
