"use client";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { setStampSlotAction } from "@/app/actions";
import type { Run } from "@/lib/store";
import { Modal } from "./modal";
import { Stamp } from "./stamp";

export function StampSlots({ slots, stamps }: { slots: (Run | undefined)[]; stamps: Run[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slot, setSlot] = useState(0);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);

  function open(index: number) {
    setSlot(index);
    setFailed(false);
    dialog.current!.showModal();
  }

  async function choose(runId: number | null) {
    setPending(true);
    setFailed(false);
    await setStampSlotAction({ slot, runId }).then(() => dialog.current!.close(), () => setFailed(true));
    setPending(false);
  }

  return (
    <>
      <div className="slots on-white">
        {slots.map((run, index) => (
          <button key={index} type="button" className="stamp" onClick={() => open(index)} aria-label={run ? `Change stamp ${index + 1}: ${run.title}, ${run.date}` : `Add stamp ${index + 1}`}>
            {run ? <Stamp run={run} /> : <Plus size={28} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <Modal ref={dialog} title="Choose a stamp">
        {failed && <p role="alert">Couldn't save your stamp. Please try again.</p>}
        {stamps.length === 0 && <p>No stamps yet. Come to a run and show your QR to an officer.</p>}
        <ul className="stamps">
          {stamps.map((run) => (
            <li key={run.id}>
              <button type="button" className="stamp" disabled={pending} onClick={() => choose(run.id)}><Stamp run={run} /></button>
            </li>
          ))}
        </ul>
        {slots[slot] && <button type="button" className="button outline" disabled={pending} onClick={() => choose(null)}>Remove stamp</button>}
      </Modal>
    </>
  );
}
