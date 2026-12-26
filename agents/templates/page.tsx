// Page: src/app/notes/page.tsx
// Pages run on the server, so they call store.ts directly. A button that only submits needs no client component. A public page that reads the database but not the user also needs export const dynamic = "force-dynamic";.

import { deleteNoteAction } from "@/app/actions";
import { requireUser } from "@/lib/session";
import { listNotes } from "@/lib/store";
import { NoteForm } from "./note-form";

export default async function Notes() {
  const user = await requireUser();
  const notes = await listNotes(user.id);
  return (
    <div className="stack">
      <h1>Notes</h1>
      <NoteForm />
      {notes.length === 0 && <p className="panel">No notes yet.</p>}
      {notes.map((note) => (
        <form key={note.id} action={deleteNoteAction} className="panel stack">
          <p>{note.text}</p>
          <input type="hidden" name="noteId" value={note.id} />
          <button className="button outline" aria-label={`Delete ${note.text}`}>Delete</button>
        </form>
      ))}
    </div>
  );
}
