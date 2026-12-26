"use client";
import { useState, useSyncExternalStore } from "react";

const neverChanges = () => () => {};

export function ShareLink({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);

  // Only the browser knows, so the server renders no button. Missing on plain http and some desktop browsers.
  const canShare = useSyncExternalStore(neverChanges, () => "share" in navigator, () => false);

  async function share() {
    setFailed(false);
    try {
      await navigator.share({ title: "Join Purdue JSA Run Club", url });
    } catch (error) {
      // AbortError means they closed the share sheet.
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
