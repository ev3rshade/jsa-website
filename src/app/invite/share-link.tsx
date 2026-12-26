"use client";
import { useState, useSyncExternalStore } from "react";

const neverChanges = () => () => {};

export function ShareLink({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);

  const canShare = useSyncExternalStore(neverChanges, () => "share" in navigator, () => false);

  async function share() {
    setFailed(false);
    try {
      await navigator.share({ title: "Join Purdue JSA Run Club", url });
    } catch (error) {
      if ((error as Error).name !== "AbortError") setFailed(true);
    }
  }

  if (!canShare) return null;
  return (
    <>
      <button className="button outline" onClick={share}>Share</button>
      {failed && <p role="alert">Couldn't open sharing. Copy the link instead.</p>}
    </>
  );
}
