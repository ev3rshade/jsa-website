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
    // Full load, so no signed-out page is reused from the router cache.
    if (!error) return window.location.assign(isNew ? "/welcome" : "/card");
    setError(error.message || "Something went wrong. Please try again.");
    setPending(false);
  }

  return (
    <form className="stack" onSubmit={submit}>
      {/* Saved as one name, which the database limits to 80 characters. */}
      {isNew && <input name="firstName" placeholder="First name" aria-label="First name" autoComplete="given-name" pattern=".*\S.*" title="Enter your first name" maxLength={39} required />}
      {isNew && <input name="lastName" placeholder="Last name" aria-label="Last name" autoComplete="family-name" pattern=".*\S.*" title="Enter your last name" maxLength={40} required />}
      <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
      <input
        name="password"
        type="password"
        placeholder={isNew ? "Password (8+ characters)" : "Password"}
        aria-label={isNew ? "Password, at least 8 characters" : "Password"}
        autoComplete={isNew ? "new-password" : "current-password"}
        minLength={isNew ? 8 : undefined}
        maxLength={128}
        required
      />
      {isNew && <input name="confirmPassword" type="password" placeholder="Confirm password" aria-label="Confirm password" autoComplete="new-password" maxLength={128} required />}
      {children}
      {error && <p className="panel" role="alert">{error}</p>}
      <button className="button" disabled={pending}>{isNew ? "Register" : "Log in"}</button>
      {!isNew && <p><small>Forgot your password? Ask an officer at a run for a reset link.</small></p>}
    </form>
  );
}
