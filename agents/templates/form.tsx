// Form that shows errors: src/app/notes/note-form.tsx
// Use "use client" only for state, effects or browser features. This form keeps what the person typed when there is an error.

"use client";
import { useState, type SubmitEvent } from "react";
import { addNoteAction } from "@/app/actions";

export function NoteForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError(null);
    const { error } = await addNoteAction(input).catch(() => ({ error: "Something went wrong. Please try again." }));
    if (!error) return window.location.assign("/notes");
    setError(error);
    setPending(false);
  }

  return (
    <form className="stack" onSubmit={submit}>
      <label className="stack">
        Note
        <input name="text" maxLength={200} required />
      </label>
      {error && <p className="panel" role="alert">{error}</p>}
      <button className="button" disabled={pending}>Add note</button>
    </form>
  );
}
