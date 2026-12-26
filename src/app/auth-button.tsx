"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { isOfficer } from "./actions";

// Checks the session in the browser, so static pages stay static and load without the database.
export function AuthButton() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [officer, setOfficer] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    authClient.getSession().then(({ data }) => setSignedIn(Boolean(data)), () => setSignedIn(false));
  }, []);

  useEffect(() => {
    if (signedIn) isOfficer().then(setOfficer, () => {});
  }, [signedIn]);

  function closeMenu() {
    menu.current!.open = false;
  }

  async function signOut() {
    closeMenu();
    setFailed(false);
    const { error } = await authClient.signOut().catch((error) => ({ error }));
    if (error) setFailed(true);
    else window.location.assign("/");
  }

  if (signedIn === null) return null;
  if (!signedIn) return <Link className="button" href="/login">Log in</Link>;
  return (
    <>
      {officer && <Link className="button outline small" href="/officer">Officer tools</Link>}
      <details ref={menu} className="menu">
        <summary aria-label="Account"><img src="/shiba.svg" alt="" /></summary>
        <div>
          <Link href="/card" onClick={closeMenu}>Profile</Link>
          <button type="button" onClick={signOut}>Log out</button>
        </div>
      </details>
      {failed && <p className="toast" role="alert">Couldn't log you out. Please try again.</p>}
    </>
  );
}
