"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function GoogleButton() {
  const [failed, setFailed] = useState(false);

  async function signIn() {
    const { error } = await authClient.signIn
      .social({ provider: "google", callbackURL: "/card", errorCallbackURL: "/join" })
      .catch((error) => ({ error }));
    setFailed(Boolean(error));
  }

  return (
    <>
      <button className="button" onClick={signIn}>Continue with Google</button>
      {failed && <p role="alert">Couldn't reach Google sign-in. Please try again.</p>}
    </>
  );
}
