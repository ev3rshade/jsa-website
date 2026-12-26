"use client";
import { useState } from "react";

export function CopyLink({ url }: { url: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <>
      <button className="button outline" onClick={copy}>Copy link</button>
      <output style={{ overflowWrap: "anywhere" }}>
        {result === "copied" && "Link copied!"}
        {result === "failed" && `Couldn't copy. Here's the link: ${url}`}
      </output>
    </>
  );
}
