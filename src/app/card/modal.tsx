"use client";
import { useEffect, type ReactNode, type RefObject } from "react";

export function Modal({ ref, title, children }: { ref: RefObject<HTMLDialogElement | null>; title: string; children: ReactNode }) {
  // The padding sits on the inner div, so a click on the dialog itself is a click on the backdrop.
  // shortcut: replace with closedby="any" once Safari supports it.
  useEffect(() => {
    const dialog = ref.current!;
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", closeOnBackdrop);
    return () => dialog.removeEventListener("click", closeOnBackdrop);
  }, [ref]);

  return (
    <dialog ref={ref} className="modal" aria-label={title}>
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
