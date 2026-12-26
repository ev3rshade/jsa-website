"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";

// Checks the session in the browser, so static pages stay static and load without the database.
export function AuthButton() {
  const menu = useRef(null);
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
  if (!signedIn) return <Link className="button" href="/login">Log in</Link>;
  return (
    <>
      <details ref={menu} className="menu">
        <summary aria-label="Account"><img src="/shiba.svg" alt="" /></summary>
        <div onClick={() => { menu.current.open = false; }}>
          <Link href="/card">Profile</Link>
          <button type="button" onClick={signOut}>Log out</button>
        </div>
      </details>
      {failed && <p className="toast" role="alert">Couldn't log you out. Please try again.</p>}
    </>
  );
}
