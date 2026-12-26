"use client";
import { useEffect, useState } from "react";
import { lookupMember, stampMember } from "@/app/actions";

const MESSAGES = {
  stamped: "Stamped!",
  already: "Already stamped for today's run.",
  "no-run": "No run started today. Start one from today's event on the Calendar.",
  "no-waiver": "Waiver not signed. Ask them to open their card and sign it, then scan again.",
  unknown: "Unknown member QR.",
};

// Shows who the QR belongs to so the officer can check the name before stamping.
export function ConfirmStamp({ token, onDone }: { token: string; onDone: (message: string) => void }) {
  const [member, setMember] = useState<Awaited<ReturnType<typeof lookupMember>> | undefined>(undefined);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    lookupMember(token).then(setMember, () => setFailed(true));
  }, [token]);

  async function confirm() {
    onDone(await stampMember(token).then((result) => MESSAGES[result], () => "Couldn't stamp. Please scan again."));
  }

  if (failed) {
    return (
      <div className="panel stack">
        <p role="alert">Couldn't look up this member.</p>
        <button className="button outline" onClick={() => onDone("Please scan again.")}>Back</button>
      </div>
    );
  }
  if (member === undefined) return <p>Looking up member…</p>;
  if (member === null) {
    return (
      <div className="panel stack">
        <p>{MESSAGES.unknown}</p>
        <button className="button outline" onClick={() => onDone(MESSAGES.unknown)}>Back</button>
      </div>
    );
  }

  return (
    <div className="card stack">
      <div className="who">
        <div className="avatar"><img src="/shiba.svg" alt="" style={{ background: "var(--red)" }} /></div>
        <div>
          <h2>{member.name}</h2>
          <div>{member.status === "alumni" ? "Alumni" : "Active member"}</div>
        </div>
      </div>
      <button className="button" style={{ background: "var(--bg)", color: "var(--fg)" }} onClick={confirm}>Stamp</button>
      <button className="button" onClick={() => onDone("Skipped.")}>Cancel</button>
    </div>
  );
}
