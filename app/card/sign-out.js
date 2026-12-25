"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function SignOut() {
  const [failed, setFailed] = useState(false);

  async function signOut() {
    const { error } = await authClient.signOut().catch((error) => ({ error }));
    if (error) setFailed(true);
    else window.location.assign("/");
  }

  return (
    <>
      <button className="button outline" onClick={signOut}>Sign out</button>
      {failed && <p role="alert">Couldn't sign you out. Please try again.</p>}
    </>
  );
}
