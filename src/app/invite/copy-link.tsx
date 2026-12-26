"use client";
import { useState } from "react";

export function CopyLink({ url }: { url: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  async function copy() {
    try {
      // The clipboard is missing on plain http, such as a phone opening the dev server.
      await navigator.clipboard.writeText(url);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <>
      <button className="button outline" onClick={copy}>Copy link</button>
      <div role="status" style={{ overflowWrap: "anywhere" }}>
        {result === "copied" && "Link copied!"}
        {result === "failed" && `Couldn't copy. Here's the link: ${url}`}
      </div>
    </>
  );
}
