// Actions: add to src/app/actions.ts
// Check who is asking first, then check the input. Return { error } for mistakes a person can fix.

import { addNote, deleteNote } from "@/lib/store";

// Returns { error } to show, or {}.
export async function addNoteAction(input: { text?: unknown }) {
  const user = await requireUser();
  const text = String(input.text).trim();
  if (!text || text.length > 200) return { error: "Write a note of 1 to 200 characters." };
  await addNote(user.id, text);
  revalidatePath("/notes");
  return {};
}

export async function deleteNoteAction(formData: FormData) {
  const user = await requireUser();
  await deleteNote(user.id, Number(formData.get("noteId")));
  revalidatePath("/notes");
}
