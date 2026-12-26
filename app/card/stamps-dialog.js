"use client";
import { useRef } from "react";
import { Modal } from "./modal";

export function StampsDialog({ children }) {
  const dialog = useRef(null);
  return (
    <>
      <button className="button outline on-white" style={{ marginTop: "auto" }} onClick={() => dialog.current.showModal()}>See stamps</button>
      <Modal ref={dialog} title="Stamp collection">{children}</Modal>
    </>
  );
}
