"use client";
import { useState } from "react";
import { createResetLinkAction } from "@/app/actions";

export function ResetLink({ userId, name }: { userId: string; name: string }) {
  const [link, setLink] = useState<{ url: string; qr: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);

  async function create() {
    setPending(true);
    setFailed(false);
    await createResetLinkAction(userId).then(setLink, () => setFailed(true));
    setPending(false);
  }

  if (!link) {
    return (
      <>
        <button className="button outline small" style={{ marginTop: "0.75rem" }} disabled={pending} onClick={create} aria-label={`Reset password for ${name}`}>Reset password</button>
        {failed && <p role="alert">Couldn't create a link. Please try again.</p>}
      </>
    );
  }
  return (
    <div>
      <p><output>Have {name} scan this in person. It works once, for 1 hour.</output></p>
      <div className="qr"><img src={link.qr} alt={`QR code for ${name} to set a new password`} /></div>
      <p style={{ overflowWrap: "anywhere" }}><small>{link.url}</small></p>
      <button className="button outline" onClick={() => setLink(null)}>Done</button>
    </div>
  );
}
