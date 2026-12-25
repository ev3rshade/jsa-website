"use client";
import { useEffect, useState } from "react";
import { lookupMember, stampMember } from "@/app/actions";

const MESSAGES = {
  stamped: "Stamped!",
  already: "Already stamped for today's run.",
  "no-run": "No run started today. Start one in Officer tools.",
  unknown: "Unknown member QR.",
};

// Shows who the QR belongs to so the officer can match the face before stamping.
export function ConfirmStamp({ token, onDone }) {
  const [member, setMember] = useState(undefined);

  useEffect(() => {
    lookupMember(token).then(setMember);
  }, [token]);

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
        <div className="avatar"><img src={member.photoUrl ?? "/shiba.svg"} alt="" referrerPolicy="no-referrer" style={{ background: "var(--red)" }} /></div>
        <div>
          <h2>{member.name}</h2>
          <div>{member.status === "alumni" ? "Alumni" : "Active member"}</div>
        </div>
      </div>
      <button className="button" style={{ background: "var(--bg)", color: "var(--fg)" }} onClick={async () => onDone(MESSAGES[await stampMember(token)])}>Stamp</button>
      <button className="button" onClick={() => onDone("Skipped.")}>Cancel</button>
    </div>
  );
}
