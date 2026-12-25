"use client";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

// Checks the session in the browser, so static pages stay static and load without the database.
export function AuthButton() {
  const [signedIn, setSignedIn] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    authClient.getSession().then(({ data }) => setSignedIn(Boolean(data)), () => setSignedIn(false));
  }, []);

  async function signOut() {
    setFailed(false);
    const { error } = await authClient.signOut().catch((error) => ({ error }));
    if (error) setFailed(true);
    else window.location.assign("/");
  }

  if (signedIn === null) return null;
  // Full load, so the form opens on sign in even from the join page.
  if (!signedIn) return <a className="button" href="/join?signin">Log in</a>;
  return (
    <>
      <button className="button" onClick={signOut}>Log out</button>
      {failed && <p className="toast" role="alert">Couldn't log you out. Please try again.</p>}
    </>
  );
}
