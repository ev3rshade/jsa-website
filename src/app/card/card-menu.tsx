"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Ellipsis } from "lucide-react";
import { Modal } from "./modal";

export function CardMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<{ file: File; url: string; canShare: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function openShare() {
    menu.current!.open = false;
    dialog.current!.showModal();
    if (image) return;
    setError(null);
    try {
      const response = await fetch("/card/image");
      if (!response.ok) throw new Error(`Card image: ${response.status}`);
      const file = new File([await response.blob()], "jsa-run-club-card.png", { type: "image/png" });
      setImage({ file, url: URL.createObjectURL(file), canShare: Boolean(navigator.canShare?.({ files: [file] })) });
    } catch {
      setError("Couldn't make your card. Close this and try again.");
    }
  }

  // The image is already loaded here: iPhones refuse to share if there is a wait after the tap.
  async function share() {
    if (!image) return;
    try {
      await navigator.share({ files: [image.file] });
    } catch (error) {
      // AbortError means they closed the share sheet.
      if ((error as Error).name === "AbortError") return;
      setImage({ ...image, canShare: false });
      setError("Couldn't open sharing. Save the image instead.");
    }
  }

  return (
    <>
      <details ref={menu} className="menu">
        <summary aria-label="Card options"><Ellipsis size={26} aria-hidden="true" /></summary>
        <div>
          <Link href="/card?edit">Edit profile</Link>
          <button type="button" onClick={openShare}>Share card</button>
        </div>
      </details>
      <Modal ref={dialog} title="Share card">
        <div className="stack">
          {image && <img className="share-preview" src={image.url} alt="Preview of your card, without your check-in QR code" />}
          {!image && !error && <p><output>Making your card…</output></p>}
          {error && <p role="alert">{error}</p>}
          {image?.canShare && <button className="button" onClick={share}>Share</button>}
          {image && !image.canShare && <a className="button" href={image.url} download={image.file.name}>Save image</a>}
        </div>
      </Modal>
    </>
  );
}
