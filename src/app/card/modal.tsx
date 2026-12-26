"use client";
import type { ReactNode, RefObject } from "react";

export function Modal({ ref, title, children }: { ref: RefObject<HTMLDialogElement | null>; title: string; children: ReactNode }) {
  return (
    // The padding sits on the inner div, so a click on the dialog itself is a click on the backdrop.
    <dialog ref={ref} className="modal" aria-label={title} onClick={(e) => e.target === ref.current && ref.current!.close()}>
      <div>
        <header>
          <h2>{title}</h2>
          <button className="button" onClick={() => ref.current!.close()}>Close</button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
